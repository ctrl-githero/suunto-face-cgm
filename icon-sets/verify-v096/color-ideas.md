# Suunto Core Like 表盘功能性配色想法清单（提案，未实现）

> 原则：守住 Suunto 户外仪器表「黑白为主、克制点缀、纯功能语义」的气质；大号点阵时间与 `DATE` 页坚持 100% 纯黑白，所有色彩均严格落在 emery/gabbro 64 色反射屏 palette 中，兼顾 **Ambit 黑底（`#000000` / 白字）** 与 **Core 浅色 LCD 底（`#AAAAAA` / 黑字）** 的可读性。

---

## 候选配色点（按推荐优先级排序）

### 1. FIT 页步数进度条（推进态 + 达标态）
- **加在哪**：`FIT` 页中间 6px 高圆角步数进度条的填充段（`draw_solid_bar`，槽底与上下文字不动）。
- **用什么颜色**：
  - 未达标（`< 100%`）：双底统一用 `GColorCobaltBlue` (`#0055AA`)，与 `TREND` 曲线填充保持同一仪器数据色。
  - 达标（`>= 100%`）：黑底用 `GColorJaegerGreen` (`#00AA55`)，浅底用 `GColorDarkGreen` (`#005500`)。
- **为什么适合**：进度条是除趋势图外唯一一块纯图形数据条，赋予「进行中 / 已达标」两档状态色，能与趋势图形成统一的数据可视化语言，且达成每日目标时有克制的正向反馈。

### 2. 顶部电量格低电量告警（平时无色，异常亮灯）
- **加在哪**：顶部电量格电池图标内部填充条（`draw_top_cell_at` 中 `is_batt` 的 `fill_w` 矩形；百分比数字维持黑白）。
- **用什么颜色**：
  - `> 20%`：维持原黑白（零干扰）。
  - `<= 20%`：黑底用 `GColorSunsetOrange` (`#FF5555`) 或 `GColorRed` (`#FF0000`)；浅底用 `GColorDarkCandyAppleRed` (`#AA0000`)。
  - （可选）`21% ~ 30%` 预警档：黑底 `GColorChromeYellow` (`#FFAA00`) / 浅底 `GColorWindsorTan` (`#AA5500`)。
- **为什么适合**：最典型的精密仪表「静默常态、异常告警」设计——90% 的时间完全不影响黑白简洁感，电量告急时余光即可察觉。

### 3. WEATHER 页天气图标按气象语义单色化
- **加在哪**：`WEATHER` 页左侧的天气图标（`draw_wx_icon`，温度数字、高低温、HUM/WIND 一律保持黑白）。
- **用什么颜色**：
  - 晴 / 少云（`CLEAR` / `PARTLY`）：黑底 `GColorChromeYellow` (`#FFAA00`)，浅底 `GColorWindsorTan` (`#AA5500`)（沉稳琥珀金，不刺眼）。
  - 雨 / 毛毛雨 / 阵雨（`DRIZZLE` / `RAIN`）：双底 `GColorCobaltBlue` (`#0055AA`)（与 `TREND` 蓝色气象语言一致）。
  - 雷暴（`STORM`）：黑底 `GColorOrange` (`#FF5500`)，浅底 `GColorDarkCandyAppleRed` (`#AA0000`)。
  - 多云 / 雾 / 雪（`CLOUD` / `FOG` / `SNOW`）：保持黑白，或雪天用冷调浅蓝（黑底 `GColorBabyBlueEyes` `#AAAAFF` / 浅底 `GColorLiberty` `#5555AA`）。
- **为什么适合**：天气图标是整块表盘上语义最直接的象形符号，用单色区分晴/雨/雷暴，扫一眼就能判断是否要带伞，信息密度提升明显而毫不花哨。

### 4. 中部页面切换栏（当前页 2px 选中框）
- **加在哪**：`DATE / WEATHER / TREND / FIT` 标签栏中当前激活项的 2px 圆角描边外框（四个标签文字继续保持黑白）。
- **用什么颜色**：
  - 方案 A（同色系沉稳蓝）：黑底 `GColorPictonBlue` (`#55AAFF`) 或 `GColorCobaltBlue` (`#0055AA`)，浅底 `GColorCobaltBlue` (`#0055AA`)。
  - 方案 B（Suunto 户外仪表安全橙）：黑底 `GColorOrange` (`#FF5500`)，浅底 `GColorWindsorTan` (`#AA5500`)。
- **为什么适合**：选中框相当于实体户外表圈上的「模式指示刻点」，面积极小（仅 2px 边框），却能把所有页面串联成一个统一的仪器视觉系统。

### 5. TREND 页峰/谷极值圆点微着色
- **加在哪**：`TREND` 页曲线上半径 3px 的最高点（`max_i`）与最低点（`min_i`）圆点（曲线本身保持 3px 纯黑/白以维持最高锐度）。
- **用什么颜色**：
  - 峰值点（`max_i`）：黑底 `GColorOrange` (`#FF5500`)，浅底 `GColorDarkCandyAppleRed` (`#AA0000`)。
  - 谷值点（`min_i`）：黑底 `GColorVividCerulean` (`#00AAFF`)，浅底 `GColorCobaltBlue` (`#0055AA`)（若在浅底与 `#0055AA` 填充同色，可改保持黑色实心点，仅峰值点标暖色）。
- **为什么适合**：极小面积点缀，把用户最关心的「未来 12 小时最热/最冷出现在几点」一秒锚定。

### 6. 顶部心率图标红点缀（常驻或仅高心率区）
- **加在哪**：顶部心率格的 15×12 像素心形图标（`HEART_MAP`，心率数字维持黑白）。
- **用什么颜色**：黑底 `GColorSunsetOrange` (`#FF5555`) 或 `GColorRed` (`#FF0000`)；浅底 `GColorDarkCandyAppleRed` (`#AA0000`)。若想更克制，可仅在心率高于阈值（例如 `>= 100 bpm`）时变红，静息保持黑白。
- **为什么适合**：在顶部三格（步数 / 心率 / 电量）中用极小面积建立生理指标锚点，且不喧宾夺主。

### 7. 异常状态文字告警（`BT DISCONNECTED`）与闹钟指示
- **加在哪**：
  - `draw_bottom_waiting` 中的 `BT DISCONNECTED` 文字（仅断连时变色，`BT CONNECTED` 维持黑白）。
  - `FIT` 页开启 `ShowAlarm` 且存在有效闹钟时，在 `NEXT ALM` 左侧加一个小圆点指示灯（或仅标签微着色，时间数字仍黑白）。
- **用什么颜色**：
  - `BT DISCONNECTED`：黑底 `GColorSunsetOrange` (`#FF5555`)，浅底 `GColorDarkCandyAppleRed` (`#AA0000`)。
  - 闹钟指示灯：黑底 `GColorChromeYellow` (`#FFAA00`)，浅底 `GColorWindsorTan` (`#AA5500`)。
- **为什么适合**：纯功能态反馈，平常不可见或仅占数像素，符合军表/户外表指示灯逻辑。

---

## 明确建议「不要加色」的区域
- **中间大号点阵时间数字（含冒号）**：表盘的绝对视觉主角和 Suunto Core 基因所在，保持 100% 纯黑白最高对比度。
- **`DATE` 页大号点阵日期**：最还原实体 Suunto Core 下屏的经典视图，保留纯黑白作为「回归本味」的基准页。
- **所有正文数值（温度、湿度、风速、步数、距离、卡路里、睡眠、HRV、时间轴刻度）**：数字坚持黑白，色彩只承载「图形区块、小图标、状态边界与异常告警」。

---

## 收敛后的全表 3 色体系建议
若后续挑中 2~3 项落地，建议整块表盘严格收敛在以下 3 个仪器语义色，避免多色杂乱：
1. **数据/气象蓝**：`GColorCobaltBlue` (`#0055AA`)（双底通用；黑底细线高亮可选 `GColorPictonBlue` `#55AAFF`）
2. **达标/安全绿**：黑底 `GColorJaegerGreen` (`#00AA55`) / 浅底 `GColorDarkGreen` (`#005500`)
3. **告警/暖态橙红**：黑底 `GColorOrange` (`#FF5500`) & `GColorSunsetOrange` (`#FF5555`) / 浅底 `GColorWindsorTan` (`#AA5500`) & `GColorDarkCandyAppleRed` (`#AA0000`)
