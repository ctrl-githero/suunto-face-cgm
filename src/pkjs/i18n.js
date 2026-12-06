// Multilingual dictionary for the Suunto Core Like Clay settings menu.
// Only affects the phone settings UI; the watchface display itself is unchanged.
// English ('en') is the canonical fallback for any missing string.

function topLabels(l1, l2, l3, opts) {
  return {
    Top1: { label: l1, options: opts },
    Top2: { label: l2, options: opts },
    Top3: { label: l3, options: opts }
  };
}

function makeLocale(cfg) {
  var tops = topLabels(cfg.top1, cfg.top2, cfg.top3, cfg.topOpts);
  var slotOpts = cfg.BottomPage.options.concat([cfg.pageOff]);
  return {
    heading: cfg.heading,
    submit: cfg.submit,
    raiseSensInfo0: cfg.raiseSensInfo0,
    raiseSensInfo1: cfg.raiseSensInfo1,
    raiseSensInfo2: cfg.raiseSensInfo2,
    sections: cfg.sections,
    Lang: cfg.Lang,
    Style: cfg.Style,
    ColorAccents: cfg.ColorAccents,
    IntroAnim: cfg.IntroAnim,
    TimeFmt: cfg.TimeFmt,
    ShowAmPm: cfg.ShowAmPm,
    SmartRaiseLight: cfg.SmartRaiseLight,
    RaiseSensitivity: cfg.RaiseSensitivity,
    SleepPause: cfg.SleepPause,
    DiagClear: cfg.DiagClear,
    diag: cfg.diag,
    Blink: cfg.Blink,
    Top1: tops.Top1,
    Top2: tops.Top2,
    Top3: tops.Top3,
    Mid: cfg.Mid,
    PageSlot1: { label: cfg.pageSlots[0], options: slotOpts },
    PageSlot2: { label: cfg.pageSlots[1], options: slotOpts },
    PageSlot3: { label: cfg.pageSlots[2], options: slotOpts },
    PageSlot4: { label: cfg.pageSlots[3], options: slotOpts },
    BottomMode: cfg.BottomMode,
    TapMode: cfg.TapMode,
    RotateSec: cfg.RotateSec,
    BottomPage: cfg.BottomPage,
    DateFmt: cfg.DateFmt,
    StepGoal: cfg.StepGoal,
    WxIcon: cfg.WxIcon,
    TempUnit: cfg.TempUnit,
    ShowAlarm: cfg.ShowAlarm,
    NsUrl: cfg.NsUrl,
    NsToken: cfg.NsToken,
    GluUnit: cfg.GluUnit
  };
}

var LANG_OPTIONS = [
  { label: '简体中文', value: 'zh' },
  { label: '繁體中文', value: 'zh-TW' },
  { label: 'English', value: 'en' },
  { label: '日本語', value: 'ja' },
  { label: '한국어', value: 'ko' },
  { label: 'Deutsch', value: 'de' },
  { label: 'Français', value: 'fr' },
  { label: 'Español', value: 'es' },
  { label: 'Italiano', value: 'it' },
  { label: 'Português', value: 'pt' },
  { label: 'Nederlands', value: 'nl' },
  { label: 'Русский', value: 'ru' },
  { label: 'Suomi', value: 'fi' },
  { label: 'Polski', value: 'pl' }
];

var I18N = {
  zh: makeLocale({
    heading: '颂拓 Core Like 表盘设置',
    submit: '保存',
    raiseSensInfo0: '保守：适合站立和坐着时使用；躺着不会亮，几乎不误亮。',
    raiseSensInfo1: '正常：站、坐、躺都能亮，灵敏和误亮之间取平衡。',
    raiseSensInfo2: '激进：最跟手，轻微抬腕就亮；但走路摆臂等动作也更容易误亮。',
    sections: {
      SecDiag: '诊断',
      SecAppearance: '外观',
      SecTopMid: '顶栏与主显示',
      SecBottom: '信息页与轮换',
      SecWeather: '天气',
      SecIntro: '入场动画',
      SecOther: '健康与其他',
      SecNightscout: 'Nightscout 血糖'
    },
    Lang: {
      label: '菜单语言 / Menu Language',
      description: '仅影响手机设置菜单的显示语言，不改变表盘本身'
    },
    Style: {
      label: '表盘风格',
      options: ['黑底', 'LCD 浅色']
    },
    ColorAccents: {
      label: '彩色点缀',
      description: '开启后为趋势图填充、趋势极值、状态图标、进度条与告警添加克制仪器配色，默认纯黑白'
    },
    IntroAnim: {
      label: '动画效果',
      description: '仅在从系统菜单返回表盘时播放一次，不影响表盘内切页与走时',
      options: ['关', '点阵汇聚', '段码点亮', '点阵逐点']
    },
    TimeFmt: {
      label: '时间制式',
      options: ['24 小时制', '12 小时制（AM / PM）']
    },
    ShowAmPm: {
      label: '显示 AM/PM',
      description: '仅 12 小时制下生效；关闭后大时间按无徽章宽度居中'
    },
    SmartRaiseLight: {
      label: '智能抬腕亮屏',
      description: '仅当检测到真正抬腕看表时点亮背光（波形判别区分乱晃）；默认开启'
    },
    RaiseSensitivity: {
      label: '亮屏灵敏度',
      options: ['保守', '正常', '激进'],
      description: '越激进越跟手，误亮越多'
    },
    SleepPause: {
      label: '深睡暂停',
      description: 'Pebble Health 判定深睡时停止抬腕采样，省电且不被翻身误亮；默认开启'
    },
    DiagClear: { label: '清除统计', description: '打开并保存后清零；开关会自动复位' },
    diag: {
      loading: '正在从手表读取…',
      today: '今日亮屏：A 路 {a} 次 · B 路 {b} 次',
      sleep: '最近一次睡眠期间亮屏：{n} 次',
      pause: '深睡暂停：{s} → {e}',
      pauseLive: '进行中',
      pauseNone: '深睡暂停：尚无记录',
      last8: '最近 8 次触发（新→旧）：',
      none: '（暂无记录）',
      updated: '数据更新于 {t}'
    },
    Blink: {
      label: '冒号闪烁',
      description: '开启后屏幕每秒刷新一次，耗电明显增加'
    },
    top1: '顶部左格',
    top2: '顶部中格',
    top3: '顶部右格',
    topOpts: ['步数', '心率', '电量', '温度', '日期', '血糖', '不显示'],
    Mid: {
      label: '中间大数字',
      options: ['时间', '步数', '心率']
    },
    BottomMode: {
      label: '底部功能区模式',
      options: ['自动轮询切换', '固定显示单页', '默认首页（切页后自动返回）']
    },
    TapMode: {
      label: '甩腕 / 轻敲切页',
      options: ['关闭', '单次甩腕 / 轻敲']
    },
    RotateSec: {
      label: '轮询 / 自动返回间隔',
      description: '间隔越短，屏幕刷新越频繁，耗电越高；30 秒及以上影响很小',
      options: ['5 秒', '8 秒', '15 秒', '30 秒', '60 秒']
    },
    BottomPage: {
      label: '默认 / 固定显示页',
      options: ['日期 (DATE)', '天气详情 (WEATHER)', '12小时温度趋势 (TREND)', '运动健康 (FIT)']
    },
    pageSlots: ['第 1 页', '第 2 页', '第 3 页', '第 4 页'],
    pageOff: '关闭',
    DateFmt: {
      label: '日期显示格式 (DATE 页)',
      options: [
        'Sun 29.11.（颂拓原版：周几 日.月.）',
        'Sun 11.29（周几 月.日）',
        '11.29 Sun（月.日 周几）',
        '29.11. Sun（日.月. 周几）',
        'Sun 11-29（周几 月-日）',
        'Sun 11/29（周几 月/日）'
      ]
    },
    StepGoal: {
      label: '每日步数目标 (FIT 页)',
      options: ['6,000 步', '8,000 步', '10,000 步', '12,000 步', '15,000 步']
    },
    WxIcon: {
      label: '天气图标风格',
      options: ['实心剪影风', '极简几何线条风']
    },
    TempUnit: {
      label: '温度单位',
      options: ['摄氏 (°C)', '华氏 (°F)']
    },
    ShowAlarm: {
      label: '显示下一个闹钟 (FIT 页)'
    },
    NsUrl: {
      label: 'Nightscout 地址',
      description: '如 https://ns.example.top，只填域名部分，不要带 /api 路径'
    },
    NsToken: {
      label: '只读 API token',
      description: '在 Nightscout 管理页建只读 subject 的 token 后填这里；只保存在手机上，不会发到手表'
    },
    GluUnit: {
      label: '血糖单位',
      options: ['mmol/L', 'mg/dL']
    }
  }),

  'zh-TW': makeLocale({
    heading: 'Suunto Core Like 錶面設定',
    submit: '儲存',
    raiseSensInfo0: '保守：適合站立與坐著時使用；躺著不會亮，幾乎不誤亮。',
    raiseSensInfo1: '正常：站、坐、躺都能亮，靈敏與誤亮之間取平衡。',
    raiseSensInfo2: '激進：最跟手，輕微抬腕就亮；但走路擺臂等動作也更容易誤亮。',
    sections: {
      SecDiag: '診斷',
      SecAppearance: '外觀',
      SecTopMid: '頂欄與主顯示',
      SecBottom: '資訊頁與輪換',
      SecWeather: '天氣',
      SecIntro: '入場動畫',
      SecOther: '健康與其他'
    },
    Lang: {
      label: '選單語言 / Menu Language',
      description: '僅影響手機設定選單的顯示語言，不改變錶面本身'
    },
    Style: {
      label: '錶面風格',
      options: ['黑底', 'LCD 淺色']
    },
    ColorAccents: {
      label: '彩色點綴',
      description: '開啟後為趨勢圖填滿、極值標記、狀態圖示、進度條與警示增添克制儀器配色，預設純黑白'
    },
    IntroAnim: {
      label: '動畫效果',
      description: '僅在從系統選單返回錶面時播放一次，不影響錶面內切頁與走時',
      options: ['關閉', '點陣匯聚', '段碼點亮', '點陣逐點']
    },
    TimeFmt: {
      label: '時間制式',
      options: ['24 小時制', '12 小時制（AM / PM）']
    },
    ShowAmPm: {
      label: '顯示 AM/PM',
      description: '僅 12 小時制下生效；關閉後大時間依無徽章寬度置中'
    },
    SmartRaiseLight: {
      label: '智慧抬腕亮屏',
      description: '僅在偵測到真正抬腕看錶時點亮背光（波形判別區分亂晃）；預設開啟'
    },
    RaiseSensitivity: {
      label: '亮屏靈敏度',
      options: ['保守', '正常', '激進'],
      description: '越激進越跟手，誤亮越多'
    },
    SleepPause: {
      label: '深睡暫停',
      description: 'Pebble Health 判定深睡時停止抬腕採樣，省電且不被翻身誤亮；預設開啟'
    },
    DiagClear: { label: '清除統計', description: '打開並儲存後清零；開關會自動復位' },
    diag: {
      loading: '正在從手錶讀取…',
      today: '今日亮屏：A 路 {a} 次 · B 路 {b} 次',
      sleep: '最近一次睡眠期間亮屏：{n} 次',
      pause: '深睡暫停：{s} → {e}',
      pauseLive: '進行中',
      pauseNone: '深睡暫停：尚無記錄',
      last8: '最近 8 次觸發（新→舊）：',
      none: '（暫無記錄）',
      updated: '資料更新於 {t}'
    },
    Blink: {
      label: '冒號閃爍',
      description: '開啟後螢幕每秒更新一次，耗電明顯增加'
    },
    top1: '頂部左格',
    top2: '頂部中格',
    top3: '頂部右格',
    topOpts: ['步數', '心率', '電量', '溫度', '日期', '血糖', '不顯示'],
    Mid: {
      label: '中央大數字',
      options: ['時間', '步數', '心率']
    },
    BottomMode: {
      label: '底部功能區模式',
      options: ['自動輪換切換', '固定顯示單頁', '預設首頁（切頁後自動返回）']
    },
    TapMode: {
      label: '甩腕 / 輕敲切頁',
      options: ['關閉', '單次甩腕 / 輕敲']
    },
    RotateSec: {
      label: '輪換 / 自動返回間隔',
      description: '間隔越短，螢幕更新越頻繁，耗電越高；30 秒及以上影響很小',
      options: ['5 秒', '8 秒', '15 秒', '30 秒', '60 秒']
    },
    BottomPage: {
      label: '預設 / 固定顯示頁',
      options: ['日期 (DATE)', '天氣詳情 (WEATHER)', '12小時溫度趨勢 (TREND)', '運動健康 (FIT)']
    },
    pageSlots: ['第 1 頁', '第 2 頁', '第 3 頁', '第 4 頁'],
    pageOff: '關閉',
    DateFmt: {
      label: '日期顯示格式 (DATE 頁)',
      options: [
        'Sun 29.11.（Suunto 原版：週幾 日.月.）',
        'Sun 11.29（週幾 月.日）',
        '11.29 Sun（月.日 週幾）',
        '29.11. Sun（日.月. 週幾）',
        'Sun 11-29（週幾 月-日）',
        'Sun 11/29（週幾 月/日）'
      ]
    },
    StepGoal: {
      label: '每日步數目標 (FIT 頁)',
      options: ['6,000 步', '8,000 步', '10,000 步', '12,000 步', '15,000 步']
    },
    WxIcon: {
      label: '天氣圖示風格',
      options: ['實心剪影風', '極簡幾何線條風']
    },
    TempUnit: {
      label: '溫度單位',
      options: ['攝氏 (°C)', '華氏 (°F)']
    },
    ShowAlarm: {
      label: '顯示下一個鬧鐘 (FIT 頁)'
    }
  }),

  en: makeLocale({
    heading: 'Suunto Core Like Settings',
    submit: 'Save',
    raiseSensInfo0: 'Conservative: best for standing and sitting; will not light when lying down, and almost never false-lights.',
    raiseSensInfo1: 'Normal: works standing, sitting, and lying down — a balance of responsiveness and false-light control.',
    raiseSensInfo2: 'Aggressive: lights on the slightest raise; arm swings and similar motion may also false-light it.',
    sections: {
      SecDiag: 'Diagnostics',
      SecAppearance: 'Appearance',
      SecTopMid: 'Top Bar & Main Display',
      SecBottom: 'Info Pages & Rotation',
      SecWeather: 'Weather',
      SecIntro: 'Intro Animation',
      SecOther: 'Fitness & Other',
      SecNightscout: 'Nightscout Glucose'
    },
    Lang: {
      label: 'Menu Language',
      description: 'Only changes the language of this settings menu; the watchface itself is not affected.'
    },
    Style: {
      label: 'Theme',
      options: ['Dark (Inverted)', 'Light LCD']
    },
    ColorAccents: {
      label: 'Color Accents',
      description: 'Adds subtle instrument colors to trend area fill, trend markers, icons, progress bar, and alerts; monochrome by default.'
    },
    IntroAnim: {
      label: 'Animation Style',
      description: 'Plays once when returning to the watchface from the system menu; does not affect in-face page switches.',
      options: ['Off', 'Dot Converge', 'Segment Light-Up', 'Dot by Dot']
    },
    TimeFmt: {
      label: 'Time Format',
      options: ['24-Hour', '12-Hour (AM / PM)']
    },
    ShowAmPm: {
      label: 'Show AM/PM',
      description: 'Only applies in 12-hour mode; when off, the time is centered without the badge'
    },
    SmartRaiseLight: {
      label: 'Smart Raise Light',
      description: 'Lights the backlight only on a true wrist-raise-to-view (waveform-verified); on by default'
    },
    RaiseSensitivity: {
      label: 'Raise Sensitivity',
      options: ['Conservative', 'Normal', 'Aggressive'],
      description: 'More aggressive = more responsive, more false lights'
    },
    SleepPause: {
      label: 'Pause in deep sleep',
      description: 'Stops raise detection while Pebble Health reports deep sleep — saves battery and prevents roll-over false lights; on by default'
    },
    DiagClear: { label: 'Clear statistics', description: 'Turn on and save to reset; the toggle resets itself' },
    diag: {
      loading: 'Reading from watch…',
      today: 'Lights today: Path A {a} · Path B {b}',
      sleep: 'Lights during last sleep: {n}',
      pause: 'Deep-sleep pause: {s} → {e}',
      pauseLive: 'ongoing',
      pauseNone: 'Deep-sleep pause: no record yet',
      last8: 'Last 8 activations (newest first):',
      none: '(none yet)',
      updated: 'Data updated at {t}'
    },
    Blink: {
      label: 'Blinking Colon',
      description: 'When on, the screen refreshes every second — battery use increases noticeably.'
    },
    top1: 'Top Left',
    top2: 'Top Center',
    top3: 'Top Right',
    topOpts: ['Steps', 'Heart Rate', 'Battery', 'Temperature', 'Date', 'Glucose', 'None'],
    Mid: {
      label: 'Main Display',
      options: ['Time', 'Steps', 'Heart Rate']
    },
    BottomMode: {
      label: 'Bottom Deck Mode',
      options: ['Auto Rotate', 'Fixed Page', 'Home Page (Auto Return)']
    },
    TapMode: {
      label: 'Wrist Flick / Tap',
      options: ['Off', 'Single Flick / Tap']
    },
    RotateSec: {
      label: 'Rotate / Return Interval',
      description: 'Shorter intervals refresh the screen more often and use more battery; 30s or longer has little impact.',
      options: ['5 sec', '8 sec', '15 sec', '30 sec', '60 sec']
    },
    BottomPage: {
      label: 'Default / Fixed Page',
      options: ['Date (DATE)', 'Weather (WEATHER)', '12h Temp Trend (TREND)', 'Fitness (FIT)']
    },
    pageSlots: ['Page 1', 'Page 2', 'Page 3', 'Page 4'],
    pageOff: 'Off',
    DateFmt: {
      label: 'Date Format (DATE Page)',
      options: [
        'Sun 29.11. (Suunto Original)',
        'Sun 11.29 (Wday M.D)',
        '11.29 Sun (M.D Wday)',
        '29.11. Sun (D.M. Wday)',
        'Sun 11-29 (Wday M-D)',
        'Sun 11/29 (Wday M/D)'
      ]
    },
    StepGoal: {
      label: 'Daily Step Goal (FIT Page)',
      options: ['6,000 steps', '8,000 steps', '10,000 steps', '12,000 steps', '15,000 steps']
    },
    WxIcon: {
      label: 'Weather Icon Style',
      options: ['Solid Silhouette', 'Swiss Geometric']
    },
    TempUnit: {
      label: 'Temperature Unit',
      options: ['Celsius (°C)', 'Fahrenheit (°F)']
    },
    ShowAlarm: {
      label: 'Show Next Alarm (FIT Page)'
    },
    NsUrl: {
      label: 'Nightscout URL',
      description: 'e.g. https://ns.example.top — host only, no /api path'
    },
    NsToken: {
      label: 'Read-only API token',
      description: 'Create a read-only subject token in Nightscout admin and paste it here; stored on the phone only, never sent to the watch'
    },
    GluUnit: {
      label: 'Glucose Unit',
      options: ['mmol/L', 'mg/dL']
    }
  }),

  ja: makeLocale({
    heading: 'Suunto Core Like 設定',
    submit: '保存',
    raiseSensInfo0: '控えめ：立ち・座り姿勢向け。寝た姿勢では点灯せず、誤点灯もほぼありません。',
    raiseSensInfo1: '標準：立ち・座り・寝た姿勢すべてで点灯。反応と誤点灯抑制のバランス型。',
    raiseSensInfo2: '積極：わずかな腕上げでも点灯。腕の振りなどでも誤点灯しやすくなります。',
    sections: {
      SecDiag: '診断',
      SecAppearance: '外観',
      SecTopMid: '上部バー・メイン表示',
      SecBottom: '情報ページ・切替',
      SecWeather: '天気',
      SecIntro: '開始アニメーション',
      SecOther: 'フィットネス・その他'
    },
    Lang: {
      label: 'メニュー言語 / Menu Language',
      description: 'この設定メニューの表示言語のみを変更します。ウォッチフェイス本体の表示は変わりません。'
    },
    Style: {
      label: 'テーマ',
      options: ['ダーク（反転）', 'ライト LCD']
    },
    ColorAccents: {
      label: 'カラーアクセント',
      description: 'トレンド塗りつぶし、極値マーカー、アイコン、進捗バー、警告に控えめな計器カラーを追加します（標準はモノクロ）。'
    },
    IntroAnim: {
      label: 'アニメーション効果',
      description: 'システムメニューからウォッチフェイスに戻る際に一度だけ再生されます。通常の時刻更新やページ切替には影響しません。',
      options: ['オフ', 'ドット収束', 'セグメント点灯', 'ドット逐次点灯']
    },
    TimeFmt: {
      label: '時刻形式',
      options: ['24時間表示', '12時間表示（AM / PM）']
    },
    ShowAmPm: {
      label: 'AM/PM を表示',
      description: '12時間制の場合のみ有効。オフ時はバッジなしの幅で中央配置'
    },
    SmartRaiseLight: {
      label: 'スマート手首上げライト',
      description: '本当に腕を上げて見た時だけバックライトを点灯（波形判別で誤動作を防止）；初期値はオン'
    },
    RaiseSensitivity: {
      label: 'ライト感度',
      options: ['控えめ', '標準', '積極'],
      description: '積極ほど反応が速いが誤点灯も増えます'
    },
    SleepPause: {
      label: '深睡眠で一時停止',
      description: 'Pebble Health が深睡眠を検出している間は検知を停止。節電し、寝返りの誤点灯を防ぎます；初期値はオン'
    },
    DiagClear: { label: '統計をクリア', description: 'オンにして保存するとリセット。トグルは自動でオフに戻ります' },
    diag: {
      loading: '時計から読み取り中…',
      today: '今日の点灯：A経路 {a} 回 · B経路 {b} 回',
      sleep: '前回の睡眠中の点灯：{n} 回',
      pause: '深睡眠停止：{s} → {e}',
      pauseLive: '継続中',
      pauseNone: '深睡眠停止：記録なし',
      last8: '最近8回のトリガー（新しい順）：',
      none: '（記録なし）',
      updated: 'データ更新 {t}'
    },
    Blink: {
      label: 'コロンの点滅',
      description: 'オンにすると毎秒画面を更新するため、バッテリー消費が大幅に増えます。'
    },
    top1: '上部（左）',
    top2: '上部（中央）',
    top3: '上部（右）',
    topOpts: ['歩数', '心拍数', 'バッテリー', '気温', '日付', '血糖値', '表示しない'],
    Mid: {
      label: '中央の大きな数字',
      options: ['時刻', '歩数', '心拍数']
    },
    BottomMode: {
      label: '下部パネルモード',
      options: ['自動切替', '単一ページ固定', 'ホーム固定（切替後に自動復帰）']
    },
    TapMode: {
      label: '手首フリック / タップ切替',
      options: ['オフ', '1回フリック / タップ']
    },
    RotateSec: {
      label: '自動切替 / 復帰間隔',
      description: '間隔が短いほど更新回数が増え消費電力が上がります。30秒以上なら影響はわずかです。',
      options: ['5秒', '8秒', '15秒', '30秒', '60秒']
    },
    BottomPage: {
      label: '標準 / 固定表示ページ',
      options: ['日付 (DATE)', '天気 (WEATHER)', '12時間気温推移 (TREND)', 'フィットネス (FIT)']
    },
    pageSlots: ['1 ページ目', '2 ページ目', '3 ページ目', '4 ページ目'],
    pageOff: 'オフ',
    DateFmt: {
      label: '日付形式 (DATE ページ)',
      options: [
        'Sun 29.11.（Suunto 標準）',
        'Sun 11.29（曜 月.日）',
        '11.29 Sun（月.日 曜）',
        '29.11. Sun（日.月. 曜）',
        'Sun 11-29（曜 月-日）',
        'Sun 11/29（曜 月/日）'
      ]
    },
    StepGoal: {
      label: '1日の歩数目標 (FIT ページ)',
      options: ['6,000 歩', '8,000 歩', '10,000 歩', '12,000 歩', '15,000 歩']
    },
    WxIcon: {
      label: '天気アイコンスタイル',
      options: ['シルエット（塗りつぶし）', 'スイス幾何学ライン']
    },
    TempUnit: {
      label: '温度単位',
      options: ['摂氏 (°C)', '華氏 (°F)']
    },
    ShowAlarm: {
      label: '次のアラームを表示 (FIT ページ)'
    }
  }),

  ko: makeLocale({
    heading: 'Suunto Core Like 설정',
    submit: '저장',
    raiseSensInfo0: '보수적: 서 있거나 앉아 있을 때 적합. 누운 자세에서는 켜지지 않고 오작동도 거의 없음.',
    raiseSensInfo1: '보통: 서서/앉아서/누워서 모두 작동. 반응성과 오점등 억제의 균형.',
    raiseSensInfo2: '적극적: 살짝만 들어도 켜짐. 걸을 때 팔 흔들림 등에서도 켜질 수 있음.',
    sections: {
      SecDiag: '진단',
      SecAppearance: '외관',
      SecTopMid: '상단 바 및 메인 표시',
      SecBottom: '정보 페이지 및 전환',
      SecWeather: '날씨',
      SecIntro: '진입 애니메이션',
      SecOther: '피트니스 및 기타'
    },
    Lang: {
      label: '메뉴 언어 / Menu Language',
      description: '이 설정 메뉴의 표시 언어만 변경되며 워치페이스 자체에는 영향을 주지 않습니다.'
    },
    Style: {
      label: '테마',
      options: ['다크 (반전)', '라이트 LCD']
    },
    ColorAccents: {
      label: '컬러 포인트',
      description: '트렌드 영역 채우기, 극값 표시, 아이콘, 진행률 바 및 경고에 절제된 계기판 색상을 추가합니다(기본은 흑백).'
    },
    IntroAnim: {
      label: '애니메이션 효과',
      description: '시스템 메뉴에서 워치페이스로 돌아올 때 한 번만 재생되며 일반 화면 전환에는 영향을 주지 않습니다.',
      options: ['끄기', '도트 수렴', '세그먼트 점등', '도트 순차 점등']
    },
    TimeFmt: {
      label: '시간 형식',
      options: ['24시간제', '12시간제 (AM / PM)']
    },
    ShowAmPm: {
      label: 'AM/PM 표시',
      description: '12시간제에서만 적용. 끄면 배지 없는 너비로 가운데 정렬'
    },
    SmartRaiseLight: {
      label: '스마트 손목 들기 라이트',
      description: '진짜로 손목을 들어 볼 때만 백라이트를 켭니다(파형 판별로 오작동 방지); 기본값 켜짐'
    },
    RaiseSensitivity: {
      label: '라이트 민감도',
      options: ['보수적', '보통', '적극적'],
      description: '적극적일수록 반응이 빠르지만 오점등도 늘어납니다'
    },
    SleepPause: {
      label: '깊은 수면 시 일시중지',
      description: 'Pebble Health가 깊은 수면으로 판단하는 동안 감지를 중지합니다. 배터리 절약 및 뒤척임 오작동 방지; 기본값 켜짐'
    },
    DiagClear: { label: '통계 지우기', description: '켜고 저장하면 초기화됩니다. 토글은 자동으로 꺼집니다' },
    diag: {
      loading: '시계에서 읽는 중…',
      today: '오늘 점등: 경로 A {a}회 · 경로 B {b}회',
      sleep: '최근 수면 중 점등: {n}회',
      pause: '깊은 수면 일시중지: {s} → {e}',
      pauseLive: '진행 중',
      pauseNone: '깊은 수면 일시중지: 기록 없음',
      last8: '최근 8회 트리거(최신순):',
      none: '(기록 없음)',
      updated: '데이터 업데이트 {t}'
    },
    Blink: {
      label: '콜론 깜박임',
      description: '켜면 매초 화면을 새로 고치므로 배터리 소모가 눈에 띄게 증가합니다.'
    },
    top1: '상단 왼쪽',
    top2: '상단 가운데',
    top3: '상단 오른쪽',
    topOpts: ['걸음 수', '심박수', '배터리', '기온', '날짜', '혈당', '표시 안 함'],
    Mid: {
      label: '중앙 큰 숫자',
      options: ['시간', '걸음 수', '심박수']
    },
    BottomMode: {
      label: '하단 패널 모드',
      options: ['자동 순환', '단일 페이지 고정', '홈 페이지 (전환 후 자동 복귀)']
    },
    TapMode: {
      label: '손목 흔들기 / 탭 전환',
      options: ['끄기', '1회 흔들기 / 탭']
    },
    RotateSec: {
      label: '순환 / 자동 복귀 간격',
      description: '간격이 짧을수록 화면 갱신이 잦아 배터리 소모가 늘어납니다. 30초 이상은 영향이 거의 없습니다.',
      options: ['5초', '8초', '15초', '30초', '60초']
    },
    BottomPage: {
      label: '기본 / 고정 표시 페이지',
      options: ['날짜 (DATE)', '날씨 (WEATHER)', '12시간 기온 추세 (TREND)', '피트니스 (FIT)']
    },
    pageSlots: ['1번째 페이지', '2번째 페이지', '3번째 페이지', '4번째 페이지'],
    pageOff: '끄기',
    DateFmt: {
      label: '날짜 형식 (DATE 페이지)',
      options: [
        'Sun 29.11. (Suunto 오리지널)',
        'Sun 11.29 (요일 월.일)',
        '11.29 Sun (월.일 요일)',
        '29.11. Sun (일.월. 요일)',
        'Sun 11-29 (요일 월-일)',
        'Sun 11/29 (요일 월/일)'
      ]
    },
    StepGoal: {
      label: '일일 걸음 목표 (FIT 페이지)',
      options: ['6,000보', '8,000보', '10,000보', '12,000보', '15,000보']
    },
    WxIcon: {
      label: '날씨 아이콘 스타일',
      options: ['솔리드 실루엣', '스위스 기하학 라인']
    },
    TempUnit: {
      label: '온도 단위',
      options: ['섭씨 (°C)', '화씨 (°F)']
    },
    ShowAlarm: {
      label: '다음 알람 표시 (FIT 페이지)'
    }
  }),

  de: makeLocale({
    heading: 'Suunto Core Like Einstellungen',
    submit: 'Speichern',
    raiseSensInfo0: 'Konservativ: ideal im Stehen und Sitzen; leuchtet im Liegen nicht, kaum Fehlauslösungen.',
    raiseSensInfo1: 'Normal: funktioniert im Stehen, Sitzen und Liegen — ausgewogen zwischen Reaktion und Fehlauslösungen.',
    raiseSensInfo2: 'Aggressiv: leuchtet bei kleinster Handhebung; Armbewegungen können es ebenfalls auslösen.',
    sections: {
      SecDiag: 'Diagnose',
      SecAppearance: 'Darstellung',
      SecTopMid: 'Obere Leiste & Hauptanzeige',
      SecBottom: 'Infoseiten & Wechsel',
      SecWeather: 'Wetter',
      SecIntro: 'Eingangsanimation',
      SecOther: 'Fitness & Weiteres'
    },
    Lang: {
      label: 'Menüsprache / Menu Language',
      description: 'Ändert nur die Sprache dieses Einstellungsmenüs; das Zifferblatt selbst bleibt unverändert.'
    },
    Style: {
      label: 'Design',
      options: ['Dunkel (Invertiert)', 'Helles LCD']
    },
    ColorAccents: {
      label: 'Farbakzente',
      description: 'Fügt dezente Instrumentenfarben für Trendfläche, Extrempunkte, Symbole, Fortschrittsbalken und Warnungen hinzu; standardmäßig monochrom.'
    },
    IntroAnim: {
      label: 'Animationseffekt',
      description: 'Wird nur einmal beim Zurückkehren aus dem Systemmenü abgespielt; beeinflusst keine Seitenwechsel im Zifferblatt.',
      options: ['Aus', 'Punkt-Sweep', 'Segment-Aufbau', 'Punkt für Punkt']
    },
    TimeFmt: {
      label: 'Zeitformat',
      options: ['24 Stunden', '12 Stunden (AM / PM)']
    },
    ShowAmPm: {
      label: 'AM/PM anzeigen',
      description: 'Nur im 12-Stunden-Format wirksam; bei Aus wird ohne Abzeichen zentriert'
    },
    SmartRaiseLight: {
      label: 'Smart Raise Light',
      description: 'Aktiviert die Hintergrundbeleuchtung nur bei echter Handgelenkhebung (wellenformgeprüft); standardmäßig an'
    },
    RaiseSensitivity: {
      label: 'Licht-Empfindlichkeit',
      options: ['Konservativ', 'Normal', 'Aggressiv'],
      description: 'Aggressiver = reaktionsschneller, aber mehr Fehlauslösungen'
    },
    SleepPause: {
      label: 'Pause im Tiefschlaf',
      description: 'Stoppt die Erkennung, solange Pebble Health Tiefschlaf meldet — spart Akku und verhindert Fehlauslösungen durch Umdrehen; standardmäßig an'
    },
    DiagClear: { label: 'Statistik löschen', description: 'Einschalten und speichern zum Zurücksetzen; der Schalter stellt sich zurück' },
    diag: {
      loading: 'Von der Uhr lesen…',
      today: 'Lichter heute: Pfad A {a} · Pfad B {b}',
      sleep: 'Lichter im letzten Schlaf: {n}',
      pause: 'Tiefschlaf-Pause: {s} → {e}',
      pauseLive: 'läuft',
      pauseNone: 'Tiefschlaf-Pause: noch kein Eintrag',
      last8: 'Letzte 8 Auslösungen (neueste zuerst):',
      none: '(noch keine)',
      updated: 'Datenstand {t}'
    },
    Blink: {
      label: 'Blinkender Doppelpunkt',
      description: 'Aktualisiert das Display jede Sekunde — erhöht den Akkuverbrauch spürbar.'
    },
    top1: 'Oben links',
    top2: 'Oben Mitte',
    top3: 'Oben rechts',
    topOpts: ['Schritte', 'Herzfrequenz', 'Akku', 'Temperatur', 'Datum', 'Glukose', 'Ausblenden'],
    Mid: {
      label: 'Hauptanzeige',
      options: ['Uhrzeit', 'Schritte', 'Herzfrequenz']
    },
    BottomMode: {
      label: 'Modus der unteren Anzeige',
      options: ['Automatischer Wechsel', 'Feste Seite', 'Startseite (automatisch zurück)']
    },
    TapMode: {
      label: 'Handgelenksdreh / Tippen',
      options: ['Aus', 'Einfach drehen / tippen']
    },
    RotateSec: {
      label: 'Wechsel- / Rückkehrintervall',
      description: 'Kürzere Intervalle aktualisieren häufiger und brauchen mehr Akku; ab 30 Sek. kaum Auswirkung.',
      options: ['5 Sek.', '8 Sek.', '15 Sek.', '30 Sek.', '60 Sek.']
    },
    BottomPage: {
      label: 'Standard- / Feste Seite',
      options: ['Datum (DATE)', 'Wetter (WEATHER)', '12h-Temperaturtrend (TREND)', 'Fitness (FIT)']
    },
    pageSlots: ['Seite 1', 'Seite 2', 'Seite 3', 'Seite 4'],
    pageOff: 'Aus',
    DateFmt: {
      label: 'Datumsformat (DATE-Seite)',
      options: [
        'Sun 29.11. (Suunto Original)',
        'Sun 11.29 (Tag M.T)',
        '11.29 Sun (M.T Tag)',
        '29.11. Sun (T.M. Tag)',
        'Sun 11-29 (Tag M-T)',
        'Sun 11/29 (Tag M/T)'
      ]
    },
    StepGoal: {
      label: 'Tägliches Schrittziel (FIT-Seite)',
      options: ['6.000 Schritte', '8.000 Schritte', '10.000 Schritte', '12.000 Schritte', '15.000 Schritte']
    },
    WxIcon: {
      label: 'Wettersymbol-Stil',
      options: ['Gefüllte Silhouette', 'Geometrische Linien']
    },
    TempUnit: {
      label: 'Temperatureinheit',
      options: ['Celsius (°C)', 'Fahrenheit (°F)']
    },
    ShowAlarm: {
      label: 'Nächsten Wecker anzeigen (FIT-Seite)'
    }
  }),

  fr: makeLocale({
    heading: 'Paramètres Suunto Core Like',
    submit: 'Enregistrer',
    raiseSensInfo0: 'Prudente : idéale debout et assis ; ne s\'allume pas allongé, quasi aucun déclenchement intempestif.',
    raiseSensInfo1: 'Normale : fonctionne debout, assis et allongé — équilibre entre réactivité et faux déclenchements.',
    raiseSensInfo2: 'Agressive : s\'allume au moindre lever de poignet ; les mouvements de bras peuvent aussi la déclencher.',
    sections: {
      SecDiag: 'Diagnostic',
      SecAppearance: 'Apparence',
      SecTopMid: 'Barre supérieure & Affichage principal',
      SecBottom: 'Pages d’info & Rotation',
      SecWeather: 'Météo',
      SecIntro: 'Animation d’entrée',
      SecOther: 'Forme & Autres'
    },
    Lang: {
      label: 'Langue du menu / Menu Language',
      description: 'Modifie uniquement la langue de ce menu de réglages ; le cadran lui-même n’est pas affecté.'
    },
    Style: {
      label: 'Thème',
      options: ['Sombre (Inversé)', 'LCD clair']
    },
    ColorAccents: {
      label: 'Touches de couleur',
      description: 'Ajoute des couleurs d’instrument sobres au graphique de tendance, marqueurs, icônes, barre de progression et alertes ; monochrome par défaut.'
    },
    IntroAnim: {
      label: 'Style d’animation',
      description: 'Joue une seule fois en revenant du menu système ; sans effet sur les changements de page internes.',
      options: ['Désactivée', 'Balayage de points', 'Segments progressifs', 'Point par point']
    },
    TimeFmt: {
      label: 'Format de l’heure',
      options: ['24 heures', '12 heures (AM / PM)']
    },
    ShowAmPm: {
      label: 'Afficher AM/PM',
      description: 'Actif uniquement au format 12 h ; sinon l’heure est centrée sans badge'
    },
    SmartRaiseLight: {
      label: 'Éclairage intelligent au poignet',
      description: 'N\'allume le rétroéclairage que lors d\'un vrai geste de consultation (vérifié par forme d\'onde) ; activé par défaut'
    },
    RaiseSensitivity: {
      label: 'Sensibilité d\'éclairage',
      options: ['Prudente', 'Normale', 'Agressive'],
      description: 'Plus agressif = plus réactif, mais plus d\'allumages intempestifs'
    },
    SleepPause: {
      label: 'Pause en sommeil profond',
      description: 'Suspend la détection pendant le sommeil profond signalé par Pebble Health — économise la batterie et évite les allumages dus aux mouvements nocturnes ; activé par défaut'
    },
    DiagClear: { label: 'Effacer les statistiques', description: 'Activez puis enregistrez pour remettre à zéro ; l\'interrupteur se réinitialise' },
    diag: {
      loading: 'Lecture depuis la montre…',
      today: 'Éclairages aujourd\'hui : voie A {a} · voie B {b}',
      sleep: 'Éclairages pendant le dernier sommeil : {n}',
      pause: 'Pause sommeil profond : {s} → {e}',
      pauseLive: 'en cours',
      pauseNone: 'Pause sommeil profond : aucun enregistrement',
      last8: '8 dernières activations (plus récentes) :',
      none: '(aucune)',
      updated: 'Données mises à jour à {t}'
    },
    Blink: {
      label: 'Deux-points clignotants',
      description: 'Rafraîchit l’écran chaque seconde — augmente sensiblement la consommation de batterie.'
    },
    top1: 'Haut gauche',
    top2: 'Haut centre',
    top3: 'Haut droite',
    topOpts: ['Pas', 'Fréquence cardiaque', 'Batterie', 'Température', 'Date', 'Glycémie', 'Aucun'],
    Mid: {
      label: 'Affichage principal',
      options: ['Heure', 'Pas', 'Fréquence cardiaque']
    },
    BottomMode: {
      label: 'Mode de la zone inférieure',
      options: ['Rotation automatique', 'Page fixe', 'Page d’accueil (retour auto)']
    },
    TapMode: {
      label: 'Poignet / Tapotement',
      options: ['Désactivé', 'Un geste / tapotement']
    },
    RotateSec: {
      label: 'Intervalle de rotation / retour',
      description: 'Des intervalles courts rafraîchissent plus souvent et consomment davantage ; 30 s ou plus ont peu d’impact.',
      options: ['5 s', '8 s', '15 s', '30 s', '60 s']
    },
    BottomPage: {
      label: 'Page par défaut / fixe',
      options: ['Date (DATE)', 'Météo (WEATHER)', 'Tendance 12h (TREND)', 'Forme (FIT)']
    },
    pageSlots: ['Page 1', 'Page 2', 'Page 3', 'Page 4'],
    pageOff: 'Désactivée',
    DateFmt: {
      label: 'Format de date (page DATE)',
      options: [
        'Sun 29.11. (Suunto original)',
        'Sun 11.29 (Jour M.J)',
        '11.29 Sun (M.J Jour)',
        '29.11. Sun (J.M. Jour)',
        'Sun 11-29 (Jour M-J)',
        'Sun 11/29 (Jour M/J)'
      ]
    },
    StepGoal: {
      label: 'Objectif de pas quotidien (page FIT)',
      options: ['6 000 pas', '8 000 pas', '10 000 pas', '12 000 pas', '15 000 pas']
    },
    WxIcon: {
      label: 'Style d’icônes météo',
      options: ['Silhouette pleine', 'Lignes géométriques']
    },
    TempUnit: {
      label: 'Unité de température',
      options: ['Celsius (°C)', 'Fahrenheit (°F)']
    },
    ShowAlarm: {
      label: 'Afficher la prochaine alarme (page FIT)'
    }
  }),

  es: makeLocale({
    heading: 'Ajustes de Suunto Core Like',
    submit: 'Guardar',
    raiseSensInfo0: 'Conservador: ideal de pie y sentado; no se enciende tumbado y casi nunca por error.',
    raiseSensInfo1: 'Normal: funciona de pie, sentado y tumbado — equilibrio entre respuesta y falsos encendidos.',
    raiseSensInfo2: 'Agresivo: se enciende con el menor gesto; movimientos como caminar también pueden activarlo.',
    sections: {
      SecDiag: 'Diagnóstico',
      SecAppearance: 'Apariencia',
      SecTopMid: 'Barra superior y pantalla principal',
      SecBottom: 'Páginas de info y rotación',
      SecWeather: 'Clima',
      SecIntro: 'Animación de entrada',
      SecOther: 'Actividad y otros'
    },
    Lang: {
      label: 'Idioma del menú / Menu Language',
      description: 'Solo cambia el idioma de este menú de ajustes; la esfera del reloj no se modifica.'
    },
    Style: {
      label: 'Tema',
      options: ['Oscuro (Invertido)', 'LCD claro']
    },
    ColorAccents: {
      label: 'Acentos de color',
      description: 'Añade colores sobrios de instrumento al relleno de tendencia, extremos, iconos, barra de progreso y alertas; monocromo por defecto.'
    },
    IntroAnim: {
      label: 'Estilo de animación',
      description: 'Se reproduce una sola vez al volver desde el menú del sistema; no afecta al cambio de páginas.',
      options: ['Desactivada', 'Barrido de puntos', 'Encendido por segmentos', 'Punto por punto']
    },
    TimeFmt: {
      label: 'Formato de hora',
      options: ['24 horas', '12 horas (AM / PM)']
    },
    ShowAmPm: {
      label: 'Mostrar AM/PM',
      description: 'Solo en formato de 12 horas; al desactivar, la hora se centra sin insignia'
    },
    SmartRaiseLight: {
      label: 'Luz inteligente al girar la muñeca',
      description: 'Enciende la luz solo al levantar la muñeca de verdad (verificado por forma de onda); activado por defecto'
    },
    RaiseSensitivity: {
      label: 'Sensibilidad de la luz',
      options: ['Conservador', 'Normal', 'Agresivo'],
      description: 'Más agresivo = más rápido, pero más encendidos falsos'
    },
    SleepPause: {
      label: 'Pausa en sueño profundo',
      description: 'Detiene la detección mientras Pebble Health indica sueño profundo: ahorra batería y evita encendidos por vueltas en la cama; activado por defecto'
    },
    DiagClear: { label: 'Borrar estadísticas', description: 'Actívalo y guarda para reiniciar; el interruptor se restablece solo' },
    diag: {
      loading: 'Leyendo del reloj…',
      today: 'Luces hoy: vía A {a} · vía B {b}',
      sleep: 'Luces durante el último sueño: {n}',
      pause: 'Pausa por sueño profundo: {s} → {e}',
      pauseLive: 'en curso',
      pauseNone: 'Pausa por sueño profundo: sin registros',
      last8: 'Últimas 8 activaciones (más recientes):',
      none: '(ninguna)',
      updated: 'Datos actualizados a las {t}'
    },
    Blink: {
      label: 'Dos puntos parpadeantes',
      description: 'Actualiza la pantalla cada segundo; aumenta notablemente el consumo de batería.'
    },
    top1: 'Superior izquierda',
    top2: 'Superior centro',
    top3: 'Superior derecha',
    topOpts: ['Pasos', 'Frecuencia cardíaca', 'Batería', 'Temperatura', 'Fecha', 'Glucosa', 'Ninguno'],
    Mid: {
      label: 'Pantalla principal',
      options: ['Hora', 'Pasos', 'Frecuencia cardíaca']
    },
    BottomMode: {
      label: 'Modo del panel inferior',
      options: ['Rotación automática', 'Página fija', 'Página inicial (retorno auto)']
    },
    TapMode: {
      label: 'Giro de muñeca / Toque',
      options: ['Desactivado', 'Un giro / toque']
    },
    RotateSec: {
      label: 'Intervalo de rotación / retorno',
      description: 'Intervalos más cortos actualizan más y gastan más batería; 30 s o más apenas influyen.',
      options: ['5 s', '8 s', '15 s', '30 s', '60 s']
    },
    BottomPage: {
      label: 'Página predeterminada / fija',
      options: ['Fecha (DATE)', 'Clima (WEATHER)', 'Tendencia 12h (TREND)', 'Actividad (FIT)']
    },
    pageSlots: ['Página 1', 'Página 2', 'Página 3', 'Página 4'],
    pageOff: 'Desactivada',
    DateFmt: {
      label: 'Formato de fecha (página DATE)',
      options: [
        'Sun 29.11. (Suunto original)',
        'Sun 11.29 (Día M.D)',
        '11.29 Sun (M.D Día)',
        '29.11. Sun (D.M. Día)',
        'Sun 11-29 (Día M-D)',
        'Sun 11/29 (Día M/D)'
      ]
    },
    StepGoal: {
      label: 'Objetivo diario de pasos (página FIT)',
      options: ['6.000 pasos', '8.000 pasos', '10.000 pasos', '12.000 pasos', '15.000 pasos']
    },
    WxIcon: {
      label: 'Estilo de iconos del clima',
      options: ['Silueta sólida', 'Líneas geométricas']
    },
    TempUnit: {
      label: 'Unidad de temperatura',
      options: ['Celsius (°C)', 'Fahrenheit (°F)']
    },
    ShowAlarm: {
      label: 'Mostrar próxima alarma (página FIT)'
    }
  }),

  it: makeLocale({
    heading: 'Impostazioni Suunto Core Like',
    submit: 'Salva',
    raiseSensInfo0: 'Prudente: ideale in piedi e da seduti; non si accende da sdraiati, quasi mai per errore.',
    raiseSensInfo1: 'Normale: funziona in piedi, seduti e sdraiati — equilibrio tra reattività e accensioni involontarie.',
    raiseSensInfo2: 'Aggressiva: si accende al minimo sollevamento; i movimenti del braccio possono attivarla.',
    sections: {
      SecDiag: 'Diagnostica',
      SecAppearance: 'Aspetto',
      SecTopMid: 'Barra superiore e display principale',
      SecBottom: 'Pagine info e rotazione',
      SecWeather: 'Meteo',
      SecIntro: 'Animazione di ingresso',
      SecOther: 'Fitness e altro'
    },
    Lang: {
      label: 'Lingua del menu / Menu Language',
      description: 'Cambia solo la lingua di questo menu impostazioni; il quadrante non viene modificato.'
    },
    Style: {
      label: 'Tema',
      options: ['Scuro (Invertito)', 'LCD chiaro']
    },
    ColorAccents: {
      label: 'Accenti colore',
      description: 'Aggiunge colori strumento discreti a grafico trend, estremi, icone, barra di avanzamento e avvisi; monocromatico di default.'
    },
    IntroAnim: {
      label: 'Stile animazione',
      description: 'Riproduce una volta rientrando dal menu di sistema; non influisce sui cambi pagina.',
      options: ['Disattiva', 'Convergenza punti', 'Accensione segmenti', 'Punto per punto']
    },
    TimeFmt: {
      label: 'Formato ora',
      options: ['24 ore', '12 ore (AM / PM)']
    },
    ShowAmPm: {
      label: 'Mostra AM/PM',
      description: 'Solo nel formato 12 ore; se disattivato, l’ora è centrata senza badge'
    },
    SmartRaiseLight: {
      label: 'Luce intelligente al polso',
      description: 'Accende la retroilluminazione solo quando alzi davvero il polso per guardare (verifica a forma d\'onda); attivata di default'
    },
    RaiseSensitivity: {
      label: 'Sensibilità della luce',
      options: ['Prudente', 'Normale', 'Aggressiva'],
      description: 'Più aggressiva = più reattiva, ma più accensioni involontarie'
    },
    SleepPause: {
      label: 'Pausa nel sonno profondo',
      description: 'Sospende il rilevamento mentre Pebble Health segnala sonno profondo — risparmia batteria ed evita accensioni involontarie nel sonno; attivata di default'
    },
    DiagClear: { label: 'Cancella statistiche', description: 'Attiva e salva per azzerare; l\'interruttore si reimposta da solo' },
    diag: {
      loading: 'Lettura dall\'orologio…',
      today: 'Accensioni oggi: percorso A {a} · percorso B {b}',
      sleep: 'Accensioni durante l\'ultimo sonno: {n}',
      pause: 'Pausa sonno profondo: {s} → {e}',
      pauseLive: 'in corso',
      pauseNone: 'Pausa sonno profondo: nessuna registrazione',
      last8: 'Ultime 8 attivazioni (dalla più recente):',
      none: '(nessuna)',
      updated: 'Dati aggiornati alle {t}'
    },
    Blink: {
      label: 'Due punti lampeggianti',
      description: 'Aggiorna lo schermo ogni secondo — aumenta sensibilmente il consumo della batteria.'
    },
    top1: 'In alto a sinistra',
    top2: 'In alto al centro',
    top3: 'In alto a destra',
    topOpts: ['Passi', 'Battito cardiaco', 'Batteria', 'Temperatura', 'Data', 'Glicemia', 'Nessuno'],
    Mid: {
      label: 'Display principale',
      options: ['Ora', 'Passi', 'Battito cardiaco']
    },
    BottomMode: {
      label: 'Modalità pannello inferiore',
      options: ['Rotazione automatica', 'Pagina fissa', 'Pagina home (ritorno auto)']
    },
    TapMode: {
      label: 'Rotazione polso / Tocco',
      options: ['Disattivo', 'Singolo gesto / tocco']
    },
    RotateSec: {
      label: 'Intervallo rotazione / ritorno',
      description: 'Intervalli più brevi aggiornano più spesso e consumano di più; da 30 s in su l’impatto è minimo.',
      options: ['5 sec', '8 sec', '15 sec', '30 sec', '60 sec']
    },
    BottomPage: {
      label: 'Pagina predefinita / fissa',
      options: ['Data (DATE)', 'Meteo (WEATHER)', 'Trend 12h (TREND)', 'Fitness (FIT)']
    },
    pageSlots: ['Pagina 1', 'Pagina 2', 'Pagina 3', 'Pagina 4'],
    pageOff: 'Disattiva',
    DateFmt: {
      label: 'Formato data (pagina DATE)',
      options: [
        'Sun 29.11. (Suunto originale)',
        'Sun 11.29 (Giorno M.G)',
        '11.29 Sun (M.G Giorno)',
        '29.11. Sun (G.M. Giorno)',
        'Sun 11-29 (Giorno M-G)',
        'Sun 11/29 (Giorno M/G)'
      ]
    },
    StepGoal: {
      label: 'Obiettivo passi giornaliero (pagina FIT)',
      options: ['6.000 passi', '8.000 passi', '10.000 passi', '12.000 passi', '15.000 passi']
    },
    WxIcon: {
      label: 'Stile icone meteo',
      options: ['Silhouette piena', 'Linee geometriche']
    },
    TempUnit: {
      label: 'Unità di temperatura',
      options: ['Celsius (°C)', 'Fahrenheit (°F)']
    },
    ShowAlarm: {
      label: 'Mostra prossima sveglia (pagina FIT)'
    }
  }),

  pt: makeLocale({
    heading: 'Configurações Suunto Core Like',
    submit: 'Salvar',
    raiseSensInfo0: 'Conservador: ideal em pé e sentado; não acende deitado, quase nunca por engano.',
    raiseSensInfo1: 'Normal: funciona em pé, sentado e deitado — equilíbrio entre resposta e ativações falsas.',
    raiseSensInfo2: 'Agressivo: acende ao menor levantar do pulso; balançar o braço também pode ativá-lo.',
    sections: {
      SecDiag: 'Diagnóstico',
      SecAppearance: 'Aparência',
      SecTopMid: 'Barra superior e tela principal',
      SecBottom: 'Páginas de info e rotação',
      SecWeather: 'Clima',
      SecIntro: 'Animação de entrada',
      SecOther: 'Atividade e outros'
    },
    Lang: {
      label: 'Idioma do menu / Menu Language',
      description: 'Altera apenas o idioma deste menu de configurações; o mostrador do relógio não é alterado.'
    },
    Style: {
      label: 'Tema',
      options: ['Escuro (Invertido)', 'LCD claro']
    },
    ColorAccents: {
      label: 'Detalhes em cor',
      description: 'Adiciona cores sutis de instrumento ao gráfico de tendência, marcadores, ícones, barra de progresso e alertas; monocromático por padrão.'
    },
    IntroAnim: {
      label: 'Estilo da animação',
      description: 'Executa uma vez ao retornar do menu do sistema; não afeta a troca interna de páginas.',
      options: ['Desativada', 'Varredura de pontos', 'Acendimento por segmentos', 'Ponto a ponto']
    },
    TimeFmt: {
      label: 'Formato de hora',
      options: ['24 horas', '12 horas (AM / PM)']
    },
    ShowAmPm: {
      label: 'Mostrar AM/PM',
      description: 'Apenas no formato de 12 horas; ao desativar, a hora é centrada sem o distintivo'
    },
    SmartRaiseLight: {
      label: 'Luz inteligente ao levantar o pulso',
      description: 'Acende a luz de fundo apenas num verdadeiro gesto de olhar (verificado por forma de onda); ativado por defeito'
    },
    RaiseSensitivity: {
      label: 'Sensibilidade da luz',
      options: ['Conservador', 'Normal', 'Agressivo'],
      description: 'Mais agressivo = mais reativo, mas mais ativações falsas'
    },
    SleepPause: {
      label: 'Pausa em sono profundo',
      description: 'Suspende a deteção enquanto o Pebble Health indica sono profundo — poupa bateria e evita ativações ao virar-se na cama; ativado por defeito'
    },
    DiagClear: { label: 'Limpar estatísticas', description: 'Ative e guarde para repor; o interruptor repõe-se automaticamente' },
    diag: {
      loading: 'A ler do relógio…',
      today: 'Luzes hoje: via A {a} · via B {b}',
      sleep: 'Luzes durante o último sono: {n}',
      pause: 'Pausa em sono profundo: {s} → {e}',
      pauseLive: 'em curso',
      pauseNone: 'Pausa em sono profundo: sem registos',
      last8: 'Últimas 8 ativações (mais recentes):',
      none: '(nenhuma)',
      updated: 'Dados atualizados às {t}'
    },
    Blink: {
      label: 'Dois-pontos piscando',
      description: 'Atualiza a tela a cada segundo — aumenta visivelmente o consumo de bateria.'
    },
    top1: 'Topo esquerda',
    top2: 'Topo centro',
    top3: 'Topo direita',
    topOpts: ['Passos', 'Batimentos', 'Bateria', 'Temperatura', 'Data', 'Glicose', 'Nenhum'],
    Mid: {
      label: 'Exibição principal',
      options: ['Hora', 'Passos', 'Batimentos']
    },
    BottomMode: {
      label: 'Modo do painel inferior',
      options: ['Rotação automática', 'Página fixa', 'Página inicial (retorno auto)']
    },
    TapMode: {
      label: 'Giro de pulso / Toque',
      options: ['Desativado', 'Um giro / toque']
    },
    RotateSec: {
      label: 'Intervalo de rotação / retorno',
      description: 'Intervalos menores atualizam mais e gastam mais bateria; 30 s ou mais têm pouco impacto.',
      options: ['5 seg', '8 seg', '15 seg', '30 seg', '60 seg']
    },
    BottomPage: {
      label: 'Página padrão / fixa',
      options: ['Data (DATE)', 'Clima (WEATHER)', 'Tendência 12h (TREND)', 'Atividade (FIT)']
    },
    pageSlots: ['Página 1', 'Página 2', 'Página 3', 'Página 4'],
    pageOff: 'Desativada',
    DateFmt: {
      label: 'Formato de data (página DATE)',
      options: [
        'Sun 29.11. (Suunto original)',
        'Sun 11.29 (Dia M.D)',
        '11.29 Sun (M.D Dia)',
        '29.11. Sun (D.M. Dia)',
        'Sun 11-29 (Dia M-D)',
        'Sun 11/29 (Dia M/D)'
      ]
    },
    StepGoal: {
      label: 'Meta diária de passos (página FIT)',
      options: ['6.000 passos', '8.000 passos', '10.000 passos', '12.000 passos', '15.000 passos']
    },
    WxIcon: {
      label: 'Estilo dos ícones do clima',
      options: ['Silhueta sólida', 'Linhas geométricas']
    },
    TempUnit: {
      label: 'Unidade de temperatura',
      options: ['Celsius (°C)', 'Fahrenheit (°F)']
    },
    ShowAlarm: {
      label: 'Mostrar próximo alarme (página FIT)'
    }
  }),

  nl: makeLocale({
    heading: 'Suunto Core Like Instellingen',
    submit: 'Opslaan',
    raiseSensInfo0: 'Conservatief: ideaal staand en zittend; licht niet op liggend, vrijwel nooit vals.',
    raiseSensInfo1: 'Normaal: werkt staand, zittend en liggend — balans tussen reactie en valse activering.',
    raiseSensInfo2: 'Aggressief: licht op bij de kleinste polsbeweging; armzwaaien kan het ook activeren.',
    sections: {
      SecDiag: 'Diagnostiek',
      SecAppearance: 'Weergave',
      SecTopMid: 'Bovenbalk & Hoofddisplay',
      SecBottom: 'Infopagina’s & Rotatie',
      SecWeather: 'Weer',
      SecIntro: 'Intro-animatie',
      SecOther: 'Fitness & Overig'
    },
    Lang: {
      label: 'Menutaal / Menu Language',
      description: 'Wijzigt alleen de taal van dit instellingenmenu; de wijzerplaat zelf verandert niet.'
    },
    Style: {
      label: 'Thema',
      options: ['Donker (Geïnverteerd)', 'Licht LCD']
    },
    ColorAccents: {
      label: 'Kleuraccenten',
      description: 'Voegt subtiele instrumentkleuren toe aan trendvlak, uitersten, pictogrammen, voortgangsbalk en meldingen; standaard zwart-wit.'
    },
    IntroAnim: {
      label: 'Animatiestijl',
      description: 'Speelt eenmaal af bij terugkeer uit het systeemmenu; heeft geen invloed op paginawissels.',
      options: ['Uit', 'Punt-veeg', 'Segment-opbouw', 'Punt voor punt']
    },
    TimeFmt: {
      label: 'Tijdnotatie',
      options: ['24-uurs', '12-uurs (AM / PM)']
    },
    ShowAmPm: {
      label: 'AM/PM weergeven',
      description: 'Alleen bij 12-uursweergave; bij uit wordt de tijd zonder badge gecentreerd'
    },
    SmartRaiseLight: {
      label: 'Slimme polslicht',
      description: 'Schakelt de achtergrondverlichting alleen in bij een echte polsbeweging om te kijken (golfvorm-geverifieerd); standaard aan'
    },
    RaiseSensitivity: {
      label: 'Lichtgevoeligheid',
      options: ['Conservatief', 'Normaal', 'Aggressief'],
      description: 'Aggressiever = sneller, maar meer valse activeringen'
    },
    SleepPause: {
      label: 'Pauze bij diepe slaap',
      description: 'Stopt de detectie zolang Pebble Health diepe slaap meldt — bespaart batterij en voorkomt vals licht bij omdraaien; standaard aan'
    },
    DiagClear: { label: 'Statistieken wissen', description: 'Zet aan en sla op om te wissen; de schakelaar reset zichzelf' },
    diag: {
      loading: 'Van horloge lezen…',
      today: 'Lichten vandaag: pad A {a} · pad B {b}',
      sleep: 'Lichten tijdens laatste slaap: {n}',
      pause: 'Diepe-slaap-pauze: {s} → {e}',
      pauseLive: 'lopend',
      pauseNone: 'Diepe-slaap-pauze: nog geen registratie',
      last8: 'Laatste 8 activeringen (nieuwste eerst):',
      none: '(nog geen)',
      updated: 'Gegevens bijgewerkt om {t}'
    },
    Blink: {
      label: 'Knipperende dubbele punt',
      description: 'Ververst het scherm elke seconde — verhoogt het batterijverbruik merkbaar.'
    },
    top1: 'Linksboven',
    top2: 'Middenboven',
    top3: 'Rechtsboven',
    topOpts: ['Stappen', 'Hartslag', 'Batterij', 'Temperatuur', 'Datum', 'Glucose', 'Geen'],
    Mid: {
      label: 'Hoofddisplay',
      options: ['Tijd', 'Stappen', 'Hartslag']
    },
    BottomMode: {
      label: 'Onderste paneelmodus',
      options: ['Automatisch wisselen', 'Vaste pagina', 'Startpagina (auto terug)']
    },
    TapMode: {
      label: 'Polsbeweging / Tikken',
      options: ['Uit', 'Eenmaal draaien / tikken']
    },
    RotateSec: {
      label: 'Wissel- / terugkeerinterval',
      description: 'Kortere intervallen verversen vaker en gebruiken meer batterij; 30 sec of langer heeft weinig invloed.',
      options: ['5 sec', '8 sec', '15 sec', '30 sec', '60 sec']
    },
    BottomPage: {
      label: 'Standaard / vaste pagina',
      options: ['Datum (DATE)', 'Weer (WEATHER)', '12u-temperatuurtrend (TREND)', 'Fitness (FIT)']
    },
    pageSlots: ['Pagina 1', 'Pagina 2', 'Pagina 3', 'Pagina 4'],
    pageOff: 'Uit',
    DateFmt: {
      label: 'Datumnotatie (DATE-pagina)',
      options: [
        'Sun 29.11. (Suunto origineel)',
        'Sun 11.29 (Dag M.D)',
        '11.29 Sun (M.D Dag)',
        '29.11. Sun (D.M. Dag)',
        'Sun 11-29 (Dag M-D)',
        'Sun 11/29 (Dag M/D)'
      ]
    },
    StepGoal: {
      label: 'Dagelijks stappendoel (FIT-pagina)',
      options: ['6.000 stappen', '8.000 stappen', '10.000 stappen', '12.000 stappen', '15.000 stappen']
    },
    WxIcon: {
      label: 'Stijl weerpictogrammen',
      options: ['Gevuld silhouet', 'Geometrische lijnen']
    },
    TempUnit: {
      label: 'Temperatuureenheid',
      options: ['Celsius (°C)', 'Fahrenheit (°F)']
    },
    ShowAlarm: {
      label: 'Volgende wekker tonen (FIT-pagina)'
    }
  }),

  ru: makeLocale({
    heading: 'Настройки Suunto Core Like',
    submit: 'Сохранить',
    raiseSensInfo0: 'Консервативная: для положений стоя и сидя; лёжа не включается, ложных срабатываний почти нет.',
    raiseSensInfo1: 'Обычная: работает стоя, сидя и лёжа — баланс отзывчивости и ложных включений.',
    raiseSensInfo2: 'Агрессивная: включается при малейшем подъёме руки; взмахи при ходьбе тоже могут её включать.',
    sections: {
      SecDiag: 'Диагностика',
      SecAppearance: 'Внешний вид',
      SecTopMid: 'Верхняя строка и главный экран',
      SecBottom: 'Инфо-страницы и смена',
      SecWeather: 'Погода',
      SecIntro: 'Анимация входа',
      SecOther: 'Фитнес и прочее'
    },
    Lang: {
      label: 'Язык меню / Menu Language',
      description: 'Меняет только язык этого меню настроек; сам циферблат не изменяется.'
    },
    Style: {
      label: 'Тема',
      options: ['Тёмная (инверсная)', 'Светлый LCD']
    },
    ColorAccents: {
      label: 'Цветовые акценты',
      description: 'Добавляет сдержанные приборные цвета для заливки тренда, экстремумов, значков, шкалы прогресса и предупреждений; по умолчанию монохром.'
    },
    IntroAnim: {
      label: 'Эффект анимации',
      description: 'Проигрывается один раз при возврате из системного меню; не влияет на переключение страниц.',
      options: ['Выкл', 'Сборка точками', 'Зажигание сегментов', 'Точка за точкой']
    },
    TimeFmt: {
      label: 'Формат времени',
      options: ['24 часа', '12 часов (AM / PM)']
    },
    ShowAmPm: {
      label: 'Показывать AM/PM',
      description: 'Действует только в 12-часовом формате; при отключении время центрируется без значка'
    },
    SmartRaiseLight: {
      label: 'Умная подсветка при взгляде',
      description: 'Включает подсветку только при настоящем взгляде на часы (проверка по форме сигнала); по умолчанию включено'
    },
    RaiseSensitivity: {
      label: 'Чувствительность подсветки',
      options: ['Консервативная', 'Обычная', 'Агрессивная'],
      description: 'Агрессивнее = быстрее срабатывает, но больше ложных включений'
    },
    SleepPause: {
      label: 'Пауза в глубоком сне',
      description: 'Приостанавливает распознавание, пока Pebble Health сообщает о глубоком сне — экономит заряд и исключает ложные включения при ворочании; по умолчанию включено'
    },
    DiagClear: { label: 'Очистить статистику', description: 'Включите и сохраните для сброса; переключатель вернётся сам' },
    diag: {
      loading: 'Чтение с часов…',
      today: 'Срабатываний сегодня: путь A {a} · путь B {b}',
      sleep: 'Срабатываний за последний сон: {n}',
      pause: 'Пауза в глубоком сне: {s} → {e}',
      pauseLive: 'идёт',
      pauseNone: 'Пауза в глубоком сне: записей нет',
      last8: 'Последние 8 срабатываний (сначала новые):',
      none: '(пока нет)',
      updated: 'Данные обновлены в {t}'
    },
    Blink: {
      label: 'Мигающее двоеточие',
      description: 'Обновляет экран каждую секунду — заметно увеличивает расход батареи.'
    },
    top1: 'Верх слева',
    top2: 'Верх по центру',
    top3: 'Верх справа',
    topOpts: ['Шаги', 'Пульс', 'Батарея', 'Температура', 'Дата', 'Глюкоза', 'Скрыть'],
    Mid: {
      label: 'Крупные цифры',
      options: ['Время', 'Шаги', 'Пульс']
    },
    BottomMode: {
      label: 'Режим нижней панели',
      options: ['Автопереключение', 'Фиксированная страница', 'Главная (автовозврат)']
    },
    TapMode: {
      label: 'Взмах / постукивание',
      options: ['Выкл', 'Одиночный взмах / касание']
    },
    RotateSec: {
      label: 'Интервал смены / возврата',
      description: 'Чем короче интервал, тем чаще обновление экрана и выше расход заряда; от 30 сек влияние минимально.',
      options: ['5 сек', '8 сек', '15 сек', '30 сек', '60 сек']
    },
    BottomPage: {
      label: 'Основная / фиксированная страница',
      options: ['Дата (DATE)', 'Погода (WEATHER)', 'Тренд темп. 12ч (TREND)', 'Фитнес (FIT)']
    },
    pageSlots: ['Страница 1', 'Страница 2', 'Страница 3', 'Страница 4'],
    pageOff: 'Выкл',
    DateFmt: {
      label: 'Формат даты (страница DATE)',
      options: [
        'Sun 29.11. (оригинал Suunto)',
        'Sun 11.29 (День М.Д)',
        '11.29 Sun (М.Д День)',
        '29.11. Sun (Д.М. День)',
        'Sun 11-29 (День М-Д)',
        'Sun 11/29 (День М/Д)'
      ]
    },
    StepGoal: {
      label: 'Дневная цель шагов (страница FIT)',
      options: ['6 000 шагов', '8 000 шагов', '10 000 шагов', '12 000 шагов', '15 000 шагов']
    },
    WxIcon: {
      label: 'Стиль значков погоды',
      options: ['Сплошной силуэт', 'Геометрические линии']
    },
    TempUnit: {
      label: 'Единица температуры',
      options: ['Цельсий (°C)', 'Фаренгейт (°F)']
    },
    ShowAlarm: {
      label: 'Показать ближайший будильник (FIT)'
    }
  }),

  fi: makeLocale({
    heading: 'Suunto Core Like -asetukset',
    submit: 'Tallenna',
    raiseSensInfo0: 'Rauhallinen: sopii seisomiseen ja istumiseen; ei syty makuulla, harvemmin vääriä syttymisiä.',
    raiseSensInfo1: 'Normaali: toimii seisten, istuen ja makuulla — tasapaino herkkyyden ja väärien syttymisten välillä.',
    raiseSensInfo2: 'Aggressiivinen: syttyy pienimmästäkin ranteen noston; käden heilautukset voivat myös sytyttää sen.',
    sections: {
      SecDiag: 'Diagnostiikka',
      SecAppearance: 'Ulkoasu',
      SecTopMid: 'Ylärivi ja päänäyttö',
      SecBottom: 'Tietosivut ja vaihto',
      SecWeather: 'Sää',
      SecIntro: 'Aloitusanimaatio',
      SecOther: 'Aktiivisuus ja muut'
    },
    Lang: {
      label: 'Valikon kieli / Menu Language',
      description: 'Muuttaa vain tämän asetusvalikon kielen; itse kellotaulu ei muutu.'
    },
    Style: {
      label: 'Teema',
      options: ['Tumma (Käänteinen)', 'Vaalea LCD']
    },
    ColorAccents: {
      label: 'Värikorostukset',
      description: 'Lisää hillityt mittarivärit trenditäyttöön, ääripisteisiin, kuvakkeisiin, edistymispalkkiin ja hälytyksiin; oletuksena mustavalkoinen.'
    },
    IntroAnim: {
      label: 'Animaatiotyyli',
      description: 'Toistetaan kerran palattaessa järjestelmävalikosta; ei vaikuta kellotaulun sivunvaihtoihin.',
      options: ['Pois', 'Pistepyyhkäisy', 'Segmenttisytytys', 'Piste pisteeltä']
    },
    TimeFmt: {
      label: 'Ajan muoto',
      options: ['24 tuntia', '12 tuntia (AM / PM)']
    },
    ShowAmPm: {
      label: 'Näytä AM/PM',
      description: 'Vain 12 tunnin muodossa; pois päältä kello keskitetään ilman merkkiä'
    },
    SmartRaiseLight: {
      label: 'Älykäs ranteen kääntövalo',
      description: 'Sytyttää taustavalon vain kun todella käännät rannetta katsomaan (aaltomuototarkistus); oletuksena päällä'
    },
    RaiseSensitivity: {
      label: 'Valon herkkyys',
      options: ['Rauhallinen', 'Normaali', 'Aggressiivinen'],
      description: 'Aggressiivisempi = herkempi, mutta enemmän vääriä syttymisiä'
    },
    SleepPause: {
      label: 'Tauko syvässä unessa',
      description: 'Pysäyttää tunnistuksen, kun Pebble Health ilmoittaa syvää unta — säästää akkua ja estää vääriä syttymisiä kääntyillessä; oletuksena päällä'
    },
    DiagClear: { label: 'Tyhjennä tilastot', description: 'Laita päälle ja tallenna nollataksesi; kytkin palautuu itsestään' },
    diag: {
      loading: 'Luetaan kellosta…',
      today: 'Sytytykset tänään: polku A {a} · polku B {b}',
      sleep: 'Sytytykset viime unen aikana: {n}',
      pause: 'Syvän unen tauko: {s} → {e}',
      pauseLive: 'käynnissä',
      pauseNone: 'Syvän unen tauko: ei merkintöjä',
      last8: 'Viimeisimmät 8 laukaisua (uusin ensin):',
      none: '(ei vielä)',
      updated: 'Tiedot päivitetty {t}'
    },
    Blink: {
      label: 'Vilkkuva kaksoispiste',
      description: 'Päivittää näytön joka sekunti — lisää akun kulutusta huomattavasti.'
    },
    top1: 'Ylhäällä vasen',
    top2: 'Ylhäällä keski',
    top3: 'Ylhäällä oikea',
    topOpts: ['Askeleet', 'Syke', 'Akku', 'Lämpötila', 'Päivämäärä', 'Glukoosi', 'Ei mitään'],
    Mid: {
      label: 'Päänäyttö',
      options: ['Aika', 'Askeleet', 'Syke']
    },
    BottomMode: {
      label: 'Alapaneelin tila',
      options: ['Automaattinen kierto', 'Kiinteä sivu', 'Kotisivu (automaattinen paluu)']
    },
    TapMode: {
      label: 'Ranneliike / Napautus',
      options: ['Pois', 'Yksi heilautus / napautus']
    },
    RotateSec: {
      label: 'Vaihto- / paluuväli',
      description: 'Lyhyempi väli päivittää näyttöä tiheämmin ja kuluttaa enemmän akkua; vähintään 30 s vaikuttaa vain vähän.',
      options: ['5 s', '8 s', '15 s', '30 s', '60 s']
    },
    BottomPage: {
      label: 'Oletus- / kiinteä sivu',
      options: ['Päivämäärä (DATE)', 'Sää (WEATHER)', '12 h lämpötilatrendi (TREND)', 'Aktiivisuus (FIT)']
    },
    pageSlots: ['Sivu 1', 'Sivu 2', 'Sivu 3', 'Sivu 4'],
    pageOff: 'Pois',
    DateFmt: {
      label: 'Päivämäärän muoto (DATE-sivu)',
      options: [
        'Sun 29.11. (Suunto alkuperäinen)',
        'Sun 11.29 (Pv KK.PP)',
        '11.29 Sun (KK.PP Pv)',
        '29.11. Sun (PP.KK. Pv)',
        'Sun 11-29 (Pv KK-PP)',
        'Sun 11/29 (Pv KK/PP)'
      ]
    },
    StepGoal: {
      label: 'Päivittäinen askeltavoite (FIT-sivu)',
      options: ['6 000 askelta', '8 000 askelta', '10 000 askelta', '12 000 askelta', '15 000 askelta']
    },
    WxIcon: {
      label: 'Sääkuvakkeiden tyyli',
      options: ['Täytetty siluetti', 'Geometrinen viiva']
    },
    TempUnit: {
      label: 'Lämpötilayksikkö',
      options: ['Celsius (°C)', 'Fahrenheit (°F)']
    },
    ShowAlarm: {
      label: 'Näytä seuraava herätys (FIT-sivu)'
    }
  }),

  pl: makeLocale({
    heading: 'Ustawienia Suunto Core Like',
    submit: 'Zapisz',
    raiseSensInfo0: 'Konserwatywna: najlepsza na stojąco i siedząco; na leżąco nie zapala się, prawie bez fałszywych włączeń.',
    raiseSensInfo1: 'Normalna: działa na stojąco, siedząco i leżąco — balans między czułością a fałszywymi włączeniami.',
    raiseSensInfo2: 'Agresywna: zapala się przy najlżejszym uniesieniu; machanie ręką też może ją włączyć.',
    sections: {
      SecDiag: 'Diagnostyka',
      SecAppearance: 'Wygląd',
      SecTopMid: 'Górny pasek i główny ekran',
      SecBottom: 'Strony informacji i przełączanie',
      SecWeather: 'Pogoda',
      SecIntro: 'Animacja wejścia',
      SecOther: 'Aktywność i inne'
    },
    Lang: {
      label: 'Język menu / Menu Language',
      description: 'Zmienia wyłącznie język tego menu ustawień; sama tarcza zegarka pozostaje bez zmian.'
    },
    Style: {
      label: 'Motyw',
      options: ['Ciemny (Odwrócony)', 'Jasny LCD']
    },
    ColorAccents: {
      label: 'Akcenty kolorystyczne',
      description: 'Dodaje stonowane kolory instrumentów do wykresu trendu, ekstremów, ikon, paska postępu i alertów; domyślnie monochromatyczny.'
    },
    IntroAnim: {
      label: 'Styl animacji',
      description: 'Odtwarzana raz po powrocie z menu systemowego; nie wpływa na przełączanie stron na tarczy.',
      options: ['Wył.', 'Zamiatanie punktów', 'Zapalanie segmentów', 'Punkt po punkcie']
    },
    TimeFmt: {
      label: 'Format czasu',
      options: ['24-godzinny', '12-godzinny (AM / PM)']
    },
    ShowAmPm: {
      label: 'Pokaż AM/PM',
      description: 'Tylko w formacie 12-godzinnym; po wyłączeniu godzina jest wyśrodkowana bez oznaczenia'
    },
    SmartRaiseLight: {
      label: 'Inteligentne podświetlenie nadgarstka',
      description: 'Włącza podświetlenie tylko przy prawdziwym uniesieniu nadgarstka (weryfikacja przebiegu); domyślnie włączone'
    },
    RaiseSensitivity: {
      label: 'Czułość podświetlenia',
      options: ['Konserwatywna', 'Normalna', 'Agresywna'],
      description: 'Agresywniejsza = szybsza reakcja, ale więcej przypadkowych włączeń'
    },
    SleepPause: {
      label: 'Pauza w głębokim śnie',
      description: 'Wstrzymuje wykrywanie, gdy Pebble Health zgłasza głęboki sen — oszczędza baterię i zapobiega przypadkowym włączeniom przy obracaniu się; domyślnie włączone'
    },
    DiagClear: { label: 'Wyczyść statystyki', description: 'Włącz i zapisz, aby wyzerować; przełącznik sam się zresetuje' },
    diag: {
      loading: 'Odczyt z zegarka…',
      today: 'Włączenia dziś: ścieżka A {a} · ścieżka B {b}',
      sleep: 'Włączenia podczas ostatniego snu: {n}',
      pause: 'Pauza w głębokim śnie: {s} → {e}',
      pauseLive: 'trwa',
      pauseNone: 'Pauza w głębokim śnie: brak zapisów',
      last8: 'Ostatnie 8 aktywacji (od najnowszej):',
      none: '(brak)',
      updated: 'Dane zaktualizowano o {t}'
    },
    Blink: {
      label: 'Migający dwukropek',
      description: 'Odświeża ekran co sekundę — wyraźnie zwiększa zużycie baterii.'
    },
    top1: 'Góra lewa',
    top2: 'Góra środek',
    top3: 'Góra prawa',
    topOpts: ['Kroki', 'Tętno', 'Bateria', 'Temperatura', 'Data', 'Glukoza', 'Brak'],
    Mid: {
      label: 'Główny wyświetlacz',
      options: ['Czas', 'Kroki', 'Tętno']
    },
    BottomMode: {
      label: 'Tryb dolnego panelu',
      options: ['Automatyczna zmiana', 'Stała strona', 'Strona główna (auto powrót)']
    },
    TapMode: {
      label: 'Ruch nadgarstka / Stuknięcie',
      options: ['Wył.', 'Pojedynczy ruch / stuknięcie']
    },
    RotateSec: {
      label: 'Interwał zmiany / powrotu',
      description: 'Krótsze interwały częściej odświeżają ekran i zużywają więcej baterii; 30 s i więcej ma znikomy wpływ.',
      options: ['5 s', '8 s', '15 s', '30 s', '60 s']
    },
    BottomPage: {
      label: 'Domyślna / stała strona',
      options: ['Data (DATE)', 'Pogoda (WEATHER)', 'Trend temp. 12h (TREND)', 'Aktywność (FIT)']
    },
    pageSlots: ['Strona 1', 'Strona 2', 'Strona 3', 'Strona 4'],
    pageOff: 'Wył.',
    DateFmt: {
      label: 'Format daty (strona DATE)',
      options: [
        'Sun 29.11. (oryginał Suunto)',
        'Sun 11.29 (Dzień M.D)',
        '11.29 Sun (M.D Dzień)',
        '29.11. Sun (D.M. Dzień)',
        'Sun 11-29 (Dzień M-D)',
        'Sun 11/29 (Dzień M/D)'
      ]
    },
    StepGoal: {
      label: 'Dzienny cel kroków (strona FIT)',
      options: ['6 000 kroków', '8 000 kroków', '10 000 kroków', '12 000 kroków', '15 000 kroków']
    },
    WxIcon: {
      label: 'Styl ikon pogody',
      options: ['Pełna sylwetka', 'Linie geometryczne']
    },
    TempUnit: {
      label: 'Jednostka temperatury',
      options: ['Celsjusz (°C)', 'Fahrenheit (°F)']
    },
    ShowAlarm: {
      label: 'Pokaż następny alarm (strona FIT)'
    }
  })
};

module.exports = {
  LANG_OPTIONS: LANG_OPTIONS,
  I18N: I18N
};
