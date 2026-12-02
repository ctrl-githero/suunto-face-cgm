# TREND 趋势窗口数据过期调查报告

- **调查日期**：2026-12-02
- **代码基线**：`~/projects/suunto-face` v0.9.9（只读调查，未修改任何代码）
- **实测现象**：2026-12-02 23:12 真机 Pebble Time 2（手机 Pebble App 全程开启、蓝牙正常）打开 TREND 页，横轴起点仍停留在 `21h`（约 2 小时未更新；此前 19:49 起点为 `19h`）；切走表盘进菜单再切回后，窗口立即刷新为 `23h`。

---

## 一、结论摘要

Muse 的 4 条假设**全部成立**。核心根因是 **「单向锁死门控 + 静态窗口渲染」的叠加效应**：

1. 手机端 `s_pluginWeatherActive` 只要被 `weather/location` 置为 `true` 一次，**全生命周期永不复位**，导致手表端每 30 分钟发出的 `TempRequest` 和手机端每 30 分钟的 `setInterval` 全部被静默拦截。
2. 订阅官方天气插件时既未传 `maxStalenessMs`，也未利用返回的 `unsubscribe()` 做超时重订阅，同时 `weather/location` 与 `weather/hour` 两条订阅并发调用 `Pebble.sendAppMessage` 且无队列/无重试，遇到后台节流或单次发送冲突即可导致小时趋势长期停滞。
3. 手表端仅按收到数据时的固定 `s_trend_hour` 绘图，无过期判定与随时间窗口裁剪，数据不来就永远停在 `21h`。
4. 切走表盘再切回会销毁并重建 PKJS 进程，重新触发 `ready` → `subscribeOfficialWeather()` → `Pebble.subscribeToSource()`，新订阅立即拉回当前最新 `envelope`，因此立刻刷新为 `23h`。

---

## 二、Muse 4 条假设逐条核实

### 假设 1：窗口锚点在数据生成时定死
- **结论：成立**
- **源码证据**：
  - `src/pkjs/index.js:580-585`（官方插件路径）：收到 `weather/hour` 回调时，将 `Trend` 数组与 `'TrendHour': new Date().getHours()` 打包下发。
  - `src/pkjs/index.js:658-664`（Open-Meteo 路径）：从 `data.hourly.time[idx]` 解析整点小时写入 `msg.TrendHour` 与 `msg.Trend` 一同下发。
  - `src/c/main.c:1540-1556`（`inbox_received`）：将收到的 `Trend`、`TrendHour` 写入内存变量 `s_trend[]`/`s_trend_n`/`s_trend_hour`/`s_trend_hour_valid` 并写入持久化存储 `PERSIST_TREND`/`PERSIST_TREND_HOUR`，**未记录数据接收时间戳 `time_t`**。
  - `src/c/main.c:790-796`、`src/c/main.c:885-892`（`draw_page_trend`）：
    - 最高温、最低温、温差固定遍历 `0 .. s_trend_n - 1`；
    - 轴起点固定取 `int h0 = s_trend_hour_valid ? s_trend_hour : t->tm_hour;`（L885），4 个刻度全部基于 `h0` 和 `span_h = s_trend_n - 1` 计算（L886-892）。
    - 只要未收到新的 `Trend`/`TrendHour` 消息，即使时间已推进数小时，横轴起点、曲线和 H/L 均不会随 `t->tm_hour` 移动或裁剪。

### 假设 2：手表端有定时请求、但被手机端门控无视
- **结论：成立**
- **源码证据**：
  - `src/c/main.c:1658`、`src/c/main.c:1359-1364`（`tick_handler`）：订阅了 `MINUTE_UNIT` 分钟滴答，每当 `tick_time->tm_min % 30 == 0`（每逢 `:00`、`:30`）调用 `request_weather()`（L1351-1357）发送 `MESSAGE_KEY_TempRequest = 1`。
  - `src/pkjs/index.js:679-685`（`appmessage` 监听）：
    ```js
    Pebble.addEventListener('appmessage', function(e) {
      if (e.payload && e.payload.TempRequest) {
        if (!s_pluginWeatherActive) {
          fetchWeatherOpenMeteo();
        }
      }
    });
    ```
  - `src/pkjs/index.js:687-691`（手机端 30 分钟定时器）：同样被 `if (!s_pluginWeatherActive)` 门控。
  - 一旦 `s_pluginWeatherActive === true`，手表端在 21:30、22:00、22:30、23:00 发出的全部 `TempRequest` 及手机端 `setInterval` 均直接空转，既不走 Open-Meteo，也不触发插件重订阅。

### 假设 3：插件通道无刷新节奏保证，`s_pluginWeatherActive` 一旦为 `true` 就长期压制另一条通道
- **结论：成立（且存在更隐蔽的触发缺陷）**
- **源码证据**：
  - `src/pkjs/index.js:520`、`src/pkjs/index.js:540`：`s_pluginWeatherActive` 初始为 `false`，在 `weather/location` 首次收到非空 `temperature` 时被置为 `true`（L540），并清除 4 秒超时兜底定时器（L541-544）。**全文件没有任何路径会将其复位为 `false`。**
  - **独立订阅错配**：`s_pluginWeatherActive` 是由 `weather/location` 置位的（L540），而非 `weather/hour`（L566-591）。这意味着即便 `weather/hour` 长期未推或报错（L588-590 仅打印日志、无任何兜底），只要 `location` 成功过一次，整个 Open-Meteo 兜底通道即被永久锁死。
  - **插件推送无保障**：参考 Pebble SDK 4.44 内置插件声明（`pypkjs/plugins/builtin.py:625-641`），`weather/location` 与 `weather/hour` 声明的建议刷新间隔均为 `suggestedRefreshIntervalSec = 900`（15 分钟），但实际真机受手机后台策略、省电休眠、插件缓存未变更不重复推送等因素制约，推送间隔无硬性保证；且当前代码订阅时未传 `maxStalenessMs`。
  - **并发 `sendAppMessage` 丢包风险**：`s_wxLocationSub`（L556）与 `s_wxHourSub`（L585）为两个同周期（900s）的独立订阅，刷新时极易在同一时间窗口内连续调用两次 `Pebble.sendAppMessage(msg, function() {}, function() {})`，无串行队列、无失败日志、无 NACK 重试。若后发的 `weather/hour` 撞上 `APP_MSG_BUSY` 就会静默丢弃。

### 假设 4：表盘重入即刷新——具体触发路径核实
- **结论：成立；实际主触发路径是「PKJS 重启 → `ready` 事件重订阅 `Pebble.subscribeToSource`」**
- **源码与生命周期证据**：
  1. 切走表盘进菜单：手表端执行 `deinit()`（`src/c/main.c:1676-1691`），手机端该表盘对应的 PKJS 上下文终止，`s_pluginWeatherActive` 和旧订阅一并销毁。
  2. 切回表盘：
     - 手表端重新执行 `init()`（`src/c/main.c:1578-1674`）：先从持久化存储恢复旧的 `s_trend`/`s_trend_hour`（L1635-1646），并在末尾 L1673 发送一次 `request_weather()`（`TempRequest`）。
     - 手机端重新启动 PKJS 实例：`s_pluginWeatherActive` 重置为 `false`（L520），随后触发 `Pebble.addEventListener('ready', ...)`（`src/pkjs/index.js:673-677`）→ 调用 `subscribeOfficialWeather()`（L525-606）→ 重新调用 `Pebble.subscribeToSource` 订阅 `weather/location` 与 `weather/hour`。
  3. **为何是 `ready` 重订阅而非 `TempRequest` 生效**：
     - 根据插件订阅框架实现（参考 `pypkjs/plugins/base.py:37-49` 的 `observe()`），每次新建 `subscribeToSource` 订阅都会**立即执行一次 `read()` 并向订阅者发出首帧 `envelope`**，从而立刻触发 `s_wxHourSub.onData` 下发新 `Trend` 与 `TrendHour = new Date().getHours()`（23）。
     - 手表 `init()` 末尾发出的 `TempRequest`（L1673）在冷启动时往往早于 PKJS `ready` 就绪而被丢弃；即便碰巧送达，也只会在 `s_pluginWeatherActive` 尚未变 `true` 的极短窗口内误触发 Open-Meteo，而不是驱动官方插件。而在表盘常驻不切走时（21:00–23:12），`s_pluginWeatherActive` 始终为 `true`，`TempRequest` 完全无效。

---

## 三、延伸问题逐条回答

### 1. `subscribeToSource` 是否有主动重新请求 / 刷新的手段未被用上？
**有两处可用能力目前未被使用**（源码依据：`pypkjs/javascript/plugins.py:61-99`、`pypkjs/plugins/builtin.py:625-641`）：
1. **`config.maxStalenessMs` 参数（`plugins.py:79`）**：
   `subscribeToSource` 的请求对象支持传入 `maxStalenessMs`，用于向宿主插件表达可接受的最大缓存陈旧时间。当前 `src/pkjs/index.js:531-591` 未传该字段，完全依赖插件默认策略。
2. **订阅句柄的 `unsubscribe()` 方法（`plugins.py:88-98`）**：
   `subscribeToSource` 返回 `{ unsubscribe() }`。当前代码虽然保存了 `s_wxLocationSub` 和 `s_wxHourSub`（L522-523），但全程未曾调用 `.unsubscribe()`。由于内置 Weather 插件声明的 `actions` 为空列表（`builtin.py:641`），**不存在**可通过 `Pebble.invokeAction` 触发的 `refresh` 动作；因此要在 JS 层主动要求插件重新吐出最新数据，**唯一受 API 支持的主动刷新手段就是先 `unsubscribe()` 再重新 `subscribeToSource({ ..., maxStalenessMs })`**（程序化复现「切走表盘再切回」的刷新效果）。

### 2. `s_pluginWeatherActive` 有没有可能卡死在 `true`？
**会，且是确定存在的缺陷**：
- 全文件只有 `src/pkjs/index.js:540` 一处将 `s_pluginWeatherActive` 置为 `true`，**无任何复位为 `false` 的逻辑**。
- 只要表盘启动后 `weather/location` 成功推过一次数据：
  - 后续插件即便彻底停止推送（后台冻结、缓存停滞、定位失效），`appmessage`（L681）和 `setInterval`（L688）均永久跳过 Open-Meteo；
  - 后续插件即便触发 `onError`（L560 `if (!s_pluginWeatherActive)`），同样被锁死无法触发兜底；
  - 若仅 `location` 成功而 `hour` 一直失败/停推（L588-590 无兜底），TREND 页也会被永久压制。
  - 唯一能解锁的只有重建整个 PKJS 进程（切表盘 / 重启手机 App）。

### 3. 插件路径与 Open-Meteo 路径的 `TrendHour` 语义是否一致？混用是否会造成锚点跳变？
**不完全一致，直接混用会造成锚点跳变及副作用**：

| 维度 | 官方 Weather 插件路径（`index.js:566-586`） | Open-Meteo 路径（`index.js:645-664`） |
|---|---|---|
| 数据自身是否含时间戳 | **无**（`builtin.py:123-128, 637-640` 仅含 `temperature`/`condition`/`condition_code`） | **有**（`data.hourly.time[]` 显式 ISO 整点时间） |
| `TrendHour` 来源 | 收到回调时刻的手机本地小时 `new Date().getHours()`（L582） | 数据中与 `current.time` 对齐的预报整点小时 `times[idx]`（L649-663） |
| 数组长度 | `Math.min(12, instances.length)`（可能不足 12 点，如 6 点） | 固定截取 12 点（跨度 11 小时） |

**混用风险**：
1. **轴起点错位 / 假新鲜**：若插件缓存本身是旧的（或 `instances[0]` 语义为「下一整点」而非「当前整点」），`new Date().getHours()` 会把当前小时贴到偏移或陈旧的温度序列上；与 Open-Meteo 显式对齐整点交替出现时，整点前后可能出现 ±1h 锚点跳变。
2. **窗口跨度跳变**：若插件返回点数与 12 不同（如 6 点 vs 12 点），混用会导致横轴跨度在 `5h` 与 `11h` 间跳变。
3. **`WEATHER` 页湿度/风速反复闪烁的隐藏副作用**：Open-Meteo 会下发 `Temp` + `Hum` + `Wind`，而官方插件 `weather/location` 只下发 `Temp`/`WCode`/`THigh`/`TLow`/`Feels` 不含 `Hum`/`Wind`；手表端 `src/c/main.c:1480-1492` 在收到 `Temp` 且不含 `Hum`/`Wind` 时会主动清除 `s_hum_valid`/`s_wind_valid` 并删除持久化。若两条路径交替下发完整天气包，会导致 `HUM`/`WIND` 反复在有值与 `--` 间闪烁。

### 4. 按现有代码，真机趋势数据的典型更新间隔是多少？哪些条件会拉长到 2 小时以上？
- **若走 Open-Meteo 路径（无官方插件或 4s 超时兜底）**：
  - 典型间隔为 **30 分钟**（手表 `tick_handler` `:00/:30` 的 `TempRequest` + 手机端 30 分钟 `setInterval` 双驱动）。
  - 拉长到 2 小时以上的原因：断网、定位失败/超时（L670 定位错误回调为空且无重试）、蓝牙断连或系统冻结 JS 定时器。
- **若走官方 Weather 插件路径（真机 Pebble Time 2 实际默认路径）**：
  - 插件源声明的建议刷新间隔为 **15 分钟（900s）**，但表盘自身对更新频率**零控制权**，完全依赖手机 Pebble App 天气服务推送。
  - 拉长到 **2 小时以上** 的典型条件（与 21h → 23:12 实测完全吻合）：
    1. 手机后台节能/休眠、天气服务夜间缓存未变不重复触发 `onData`，而订阅未设 `maxStalenessMs`；
    2. `s_pluginWeatherActive` 锁死为 `true`，手表 21:30/22:00/22:30/23:00 的 4 次 `TempRequest` 全部被门控丢弃；
    3. `weather/location` 与 `weather/hour` 并发调用 `Pebble.sendAppMessage` 无串行队列与失败重试，单次 `APP_MSG_BUSY` 即可令整轮小时趋势静默丢包；
    4. 手表端不做时间窗口裁剪，旧锚点持续显示直至表盘重入。

---

## 四、修复方向评估与推荐方案（只评估，未动手）

### 方向 A（手机端：基于数据新鲜度的超时刷新与兜底）
- **改动点**：仅限 `src/pkjs/index.js`（手表 C 端每 30 分钟发 `TempRequest` 已就绪，无需改动）：
  - 在 `s_wxHourSub.onData` 与 `fetchWeatherOpenMeteo` 成功发送时分别记录时间戳 `s_lastTrendAt = Date.now()`（按实际 `sendAppMessage` 成功回调记账更稳妥），解除对只升不降的布尔值 `s_pluginWeatherActive` 的单一依赖。
  - 订阅 `subscribeToSource` 时补充 `maxStalenessMs`（例如 `30 * 60 * 1000`）。
  - 为 `Pebble.sendAppMessage` 加轻量级串行队列与 1 次退避重试，消除 `location` 与 `hour` 并发撞包。
  - 当收到手表 `TempRequest`（或 `setInterval` 到点）且 `Date.now() - s_lastTrendAt > 45 * 60 * 1000` 时触发刷新，建议分两级（**A1 渐进策略**）：
    1. **优先尝试同源重订阅**：若当前处于插件模式，先对 `s_wxHourSub` 执行 `unsubscribe()` 并重新 `subscribeToSource`（带上 `maxStalenessMs`），复现「切菜单即刷新」且保持单一数据源。
    2. **二级 Open-Meteo 趋势兜底**：若重订阅后 4–5 秒内仍未收到新数据（或插件报错），再调用 Open-Meteo 拉取，且**当插件 `location` 仍正常时仅下发 `Trend` + `TrendHour`**（不覆写 `Temp`/`Hum`/`Wind`），避免两套数据源混用导致 `WEATHER` 页湿度/风速反复闪烁和当前温度跳变。
- **优点**：真正获取**新的未来 12 小时预报**，从根因解决问题；不占用手表端额外内存/闪存。
- **风险与局限**：
  - 无法解决手机真正离线、蓝牙断开或无定位权限时的窗口陈旧显示；
  - 若简单粗暴地用完整 Open-Meteo 包覆盖插件包（未做「仅补趋势」隔离），会引入 `WEATHER` 页 `HUM`/`WIND` 闪烁与跨源温标跳变；
  - 需注意重订阅插件若拿到的是未更新的旧缓存，虽然 `s_lastTrendAt` 被更新，实际温度数组仍旧，可附加简单内容/整点校验或依赖 `maxStalenessMs`。

### 方向 B（手表端：按当前时间裁剪已过去的小时并重算指标）
- **改动点**：仅限 `src/c/main.c`：
  - 新增 `s_trend_ts`（`time_t`）及持久化键 `PERSIST_TREND_TS`（例如 key 33），在 `inbox_received` 收到 `MESSAGE_KEY_Trend` 时记录当时时间（向下对齐至 `s_trend_hour` 对应整点时间戳，或直接记录 `time(NULL)` 结合 `s_trend_hour` 计算基准整点），**防止超过 24 小时后仅凭 `tm_hour` 相减产生模 24 回绕误判**。
  - 在 `draw_page_trend()`（L785–911）中计算已流逝整点数 `shift`：
    - `shift < 0`（时钟回拨/跨时区）钳制为 `0`；
    - 剩余点数 `rem = s_trend_n - shift`：若 `rem >= 2`，对 `s_trend[shift .. s_trend_n - 1]` 切片重算 `tmin`/`tmax`/`min_i`/`max_i`/`delta`，起点 `h0 = (s_trend_hour + shift) % 24`，跨度 `span_h = rem - 1`；
    - 左上角标题同步由硬编码 `"12H ..."` 改为动态跨度（如 `%dH ...`，满 12 点时仍显示 `12H` 或 `11H` 视口径统一）；
    - 当 `rem < 2`（彻底过期）时，回退显示等待/过期提示（如 `TREND STALE`），不展示早已过时的昨日曲线。
- **优点**：**纯离线兜底**——即便蓝牙断开、进地铁/飞行模式或手机被杀后台，手表也绝不会把几小时前的过去时间画在最左侧，`H`/`L` 与温差始终针对「从现在起的剩余未来」。
- **风险与局限**：
  - 属于展示层优雅降级，**不产生新预报数据**；若上游一直不刷新，窗口会逐小时缩短直至无点可画（尤其插件只给 6 点时衰减更快）；
  - 当剩余跨度 `span_h < 3` 时，现有的固定 4 刻度公式 `(h0 + (span_h + 1) / 3)` 会算出重复小时标签，需要做刻度数降级保护（如 `rem == 2` 只画首尾 2 个刻度）。

### 组合评估与推荐
- **推荐：方向 A + 方向 B 组合实施（A 治本为主，B 离线兜底为辅）**。
- 两者作用于完全正交的环节（手机端拉新 vs 手表端过期裁剪），无冲突且高度互补：
  1. **P0（先做方向 A1）**：在 `src/pkjs/index.js` 引入 `s_lastTrendAt`、45 分钟陈旧阈值、`maxStalenessMs`、`sendAppMessage` 串行队列 + 重试、以及「先 `unsubscribe` 重订阅插件 → 超时再 Open-Meteo 仅补 `Trend`/`TrendHour`」二级兜底。这一步单独即可根治本次「手机开着但 2 小时不更新」的真机问题。
  2. **P1（再补方向 B）**：在 `src/c/main.c` 持久化 `s_trend_ts`，在 `draw_page_trend()` 中按当前整点裁剪过期小时、重算 `H`/`L`/温差与动态跨度标签（含 `rem < 4` 刻度去重与 `rem < 2` 过期提示）。确保任何离线/断连极端场景下表盘都不会展示过期窗口。
