# Suunto v0.9.29-rtw（RTW 移植侧载测试版）交付说明

> **侧载测试版，不上架**（上架另行拍板）。分支 `rtw-port`，版本 `0.9.29`，PBW 命名 `suunto-face-v0.9.29-rtw.pbw`。

## 0. 基线确认（接手单第 2 条）

- `rtw-port` HEAD = `6f87022` = **v0.9.28**（SleepPause + 诊断页）commit，与 `main` 尖端一致；工作树干净（仅未跟踪的 `icon-sets/demo-*`、`store-assets/`）。**基线正确，未换基线**。

## 1. 实现对照（规格 → 落地）

### 1.1 Path R（RTW rev 15 忠实移植）

- `src/c/rtw_path.h` / `src/c/rtw_path.c` 从 `~/projects/solunar-face-rtw`（rtw-exp, v0.1.35/36-rtw）**逐字拷入**（含 Lucaboox MIT 版权头原文与 rev 15 全量常量）——Suunto 侧零改动编译通过，保证与 Solunar 已验证核心逐比特一致。
- **采样换算**：Suunto 管线 50 Hz / batch 5，Path R 用 2:1 抽样（`s_rtw_decim ^= 1`）得到 25 Hz / 40 ms 拍，**RTW 全部阈值原值保留、无需折算**；单调样本时钟 `s_rtw_clock_ms += 40` 供归属窗口与交互护栏计时。
- **仲裁**：三路统一走 `try_fire_smart_light(path)`——共享冷却（两模式均 3 s）+ 勿扰检查 + 归属锁存 + 统一 `VIEWING` 锁存 + `diag_record_light(path)`（诊断环 path 增 R=2）。
- 夜间 `LYING_VIEW`（20:00–08:00 本地时钟，分钟 tick 刷新）**仅「站坐+躺姿」模式开启**；「站坐」模式 R 只跑常开 `UPRIGHT_VIEW` 盒、Path B 关（躺姿不亮是该模式的定义）。
- 震动钩子：`did_vibrate` 样本接 `rtw_detector_on_vibrate()`（200 ms 屏蔽）。

### 1.2 统一 VIEWING 锁存 + RETAIN 滞回 + 受控 lower-off

- A/B 任一路点亮 → `rtw_detector_enter_viewing()` 锁存 R；R 点亮自然锁存。
- A/B 归属期间的 `ext_in_retain`：当前姿势仍在绝对观看锥（`z ≤ -580 mg`）即视为仍在观看，防止 R 的 RETAIN 盒误退（Suunto A/B 的观看落点均覆盖该锥，含躺姿屏幕朝上 `z≈-1000`）。
- **受控 lower-off**（`light_enable(false)`）四重护栏，仅在 `RTW_EVENT_LOWERED && lowered_fully` 且全部成立时执行：
  1. 「放下熄灯」≠ 关（0）；2. 灯归本表盘所有且点亮 ≤ 10 s（`RTW_INTERACTION_RELEASE_MS`，超时 `release_view` 释放归属）；3. 最近 2 s 无交互（敲表切页 `mark_user_interaction()`）；4. 顶层窗口为主表盘（Suunto 无表内详情页——诊断在 Clay 手机侧，等价护栏：主窗口恒成立，2 s 交互护栏覆盖敲表切页场景）。
- 延迟档（`lower_off_delay_ms`）：立即 / 3 s / 5 s / 8 s；延迟内回到观看姿势（`rtw_detector_in_view`）→ 取消熄灯、灯保持、重新锁存。

### 1.3 场景模式替换三档（含存量迁移）

- **存储零改动**：沿用 `RaiseSensitivity`（messageKey 10038）/ persist 42。存量值映射：保守(0)→站坐(0)；正常(1)/激进(2)→站坐+躺姿(1)。载入与 inbox 双侧归一化（>1→1）；Clay `AFTER_BUILD` 把存量 `'2'` 显示为 `'1'`。**老用户行为不突变**：保守档 = A 路 + R 常开盒（R 比 v0.9.26 保守档多一条快轨，A 路参数不变）；正常/激进档 = 全开。
- **新装默认**：智能抬腕开 + 站坐+躺姿（覆盖 v0.9.26 的「默认保守」拍板，以 RTW 规格为准）。
- 档位参数表收敛为两模式：A 停稳 120 ms / B 30° + 0.44 s 手抖 / 共享冷却 3 s（两模式相同；模式差异只在 B 与 R 躺姿盒的开关）。
- Path R 内部参数映射 RTW Normal（rotation 420 mg / 3 拍确认）。

### 1.4 三设置 + 设置区整理

- 新 messageKeys（顺延）：`ViewAngle` 10048 / persist 45（标准 −530 / 偏低 −380 / 平放 −230，RTW 原值，默认标准）；`LowerOff` 10049 / persist 46（关/立即/3/5/8 s，默认立即）；`RespectQuietTime` 10050 / persist 47（默认关；开则 `quiet_time_is_active()` 时三路不点亮、熄灯照常）。
- 新「抬腕亮屏」区块，顺序：总开关 → 抬腕模式 → 观看角度 → 放下熄灯 → 勿扰时段不亮 → 深睡暂停；**标签短、无解释文案**（三档说明文字 RaiseSensInfo0-2 与各 description 已删，14 语种同步）；其余区块（显示/顶栏/底栏/健康/诊断）一律原样。
- 诊断页最近 8 次环：path 显示新增 **R**；档位名映射归并（存量 2 → 站坐+躺姿）。

## 2. 验证结果

- **宿主机回放**（`rtw_path.c` 原样 gcc 编译，`-Wall -Wextra -Werror` 零警告）：
  - Solunar 仰躺 4 矢量（17:08:08 / 17:08:14 / 17:31:18 / 17:35:00 起→终对）：**Path R 4/4 捕获**；站姿抬腕、夜间 LYING_VIEW（z≥+600）均捕获。
  - 床上负样本：胸口平看 y=+244、落床 y=+234、胸口抬腕 y=+181、侧躺 |x|=746：**0/4 误亮**（夜间盒开也拦）。
  - 60 秒真静止（1500 样本）：**0 触发**；站坐模式（LYING 关）白天同姿态：0 触发。
  - 抬→放链路：RAISE → `EVENT_LOWERED(lowered_fully)` ✓；`view_to_raise_ms = 160 ms ≤ 250 ms` 红线达标。
- **构建**：emery + gabbro 双平台 0 error；警告仅存量两类（zero-length-bounds、format-truncation，与 v0.9.28 相同行源），**零新增警告**；PBW 含 `pebble-js-app.js`（411,670 B）+ 双平台 bin（解包核对 ✓）。
- **模拟器**：emery 全新 wipe 安装成功（注：此前一次「Failed」系并发 qemu 写坏共享 flash 所致，wipe 后正常，与应用无关）；设置全键注入（含 10048/10049/10050、DiagClear 10047）无崩溃；敲击切页 DATE→WEATHER 回归正常；模式切换（全开→站坐）、熄灯 8 s、勿扰开均稳定；gabbro 安装 + 敲击冒烟正常。
- **无法模拟器验证项（留真机）**：抬腕点亮体感与 ≤250 ms、放下即灭手感、勿扰联动、深睡暂停与 R 的共处、LYING_VIEW 夜间窗口。
- **Suunto 无既有自动化测试套件**（Solunar 的 13 套为该项目私有），回归以宿主机回放 + 模拟器冒烟构成；迁移用例以注入存量值（10038=2→归一）逻辑走查 + Clay AFTER_BUILD 复位实现，真机侧载复核。

## 3. 真表复测协议（与 Solunar 版同口径）

1. **床上平躺举表 ×5**：仰躺从床面/胸口举到眼前——应由 Path R 快速点亮（体感 ~0.15–0.25 s），诊断页最近 8 次出现 **R** 路径记录。
2. **放下即灭 ×5 + 护栏 ×2**：亮后 1–3 s 放下腕 → 立即灭灯；亮后敲表切页（=交互）2 s 内放下 → 不灭；「放下熄灯」改 3/5/8 s 各验一次（延迟内回看取消熄灯）。
3. **坐姿/站姿各 ×3**：A 或 R 点亮均可、无双亮；放下后 A 点亮的灯也能被 lower-off 熄灭。
4. **模式切换**：「站坐」下仰躺举表应**不亮**（定义行为），切回「站坐+躺姿」立即恢复；存量用户（旧三档任一值）升级后模式映射正确、其余设置不丢。
5. **勿扰**：系统勿扰开启 + 「勿扰时段不亮」开 → 抬腕不亮、放下熄灯照常；关勿扰即恢复。
6. **观看角度**：标准→偏低→平放逐档，浅倾看表（方向盘/桌面）入盒范围应逐档放宽。

## 4. 许可

Path R 移植自 [lucaboox/pebble-raise-to-wake](https://github.com/lucaboox/pebble-raise-to-wake)（rev 15, d0f1ccf, MIT）；版权头原文保留于 `src/c/rtw_path.h` / `src/c/rtw_path.c` 文件头。
