var Clay = require('@rebble/clay');

var I18N = {
  zh: {
    heading: '颂拓 Core Like 表盘设置',
    submit: '保存',
    Lang: { label: '语言 / Language' },
    Style: {
      label: '表盘风格',
      options: ['黑底', 'LCD 浅色']
    },
    ColorAccents: {
      label: '彩色点缀',
      description: '开启后为状态图标、进度条、趋势极值与告警添加克制仪器配色，默认纯黑白'
    },
    TimeFmt: {
      label: '时间制式',
      options: ['24 小时制', '12 小时制（AM / PM）']
    },
    Blink: {
      label: '冒号闪烁',
      description: '开启后屏幕每秒刷新一次，耗电明显增加'
    },
    Top1: {
      label: '顶部左格',
      options: ['步数', '心率', '电量', '温度', '日期', '不显示']
    },
    Top2: {
      label: '顶部中格',
      options: ['步数', '心率', '电量', '温度', '日期', '不显示']
    },
    Top3: {
      label: '顶部右格',
      options: ['步数', '心率', '电量', '温度', '日期', '不显示']
    },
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
      label: '默认 / 固定显示哪一页',
      options: ['日期 (DATE)', '天气详情 (WEATHER)', '12小时温度趋势 (TREND)', '运动健康 (FIT)']
    },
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
      label: '天气图标风格 (WEATHER 页)',
      options: ['实心剪影风', '极简几何线条风']
    },
    TrendFill: {
      label: '趋势图填充 (TREND 页)'
    },
    ShowAlarm: {
      label: '显示下一个闹钟 (FIT 页)'
    }
  },
  en: {
    heading: 'Suunto Core Like Settings',
    submit: 'Save',
    Lang: { label: 'Language / 语言' },
    Style: {
      label: 'Theme',
      options: ['Dark (Inverted)', 'Light LCD']
    },
    ColorAccents: {
      label: 'Color Accents',
      description: 'Adds subtle instrument colors to icons, progress bar, trend markers, and alerts; monochrome by default.'
    },
    TimeFmt: {
      label: 'Time Format',
      options: ['24-Hour', '12-Hour (AM / PM)']
    },
    Blink: {
      label: 'Blinking Colon',
      description: 'When on, the screen refreshes every second — battery use increases noticeably.'
    },
    Top1: {
      label: 'Top Left',
      options: ['Steps', 'Heart Rate', 'Battery', 'Temperature', 'Date', 'None']
    },
    Top2: {
      label: 'Top Center',
      options: ['Steps', 'Heart Rate', 'Battery', 'Temperature', 'Date', 'None']
    },
    Top3: {
      label: 'Top Right',
      options: ['Steps', 'Heart Rate', 'Battery', 'Temperature', 'Date', 'None']
    },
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
    TrendFill: {
      label: 'Trend Area Fill (TREND Page)'
    },
    ShowAlarm: {
      label: 'Show Next Alarm (FIT Page)'
    }
  }
};

var topOptions = [
  { label: '步数', value: '0' },
  { label: '心率', value: '1' },
  { label: '电量', value: '2' },
  { label: '温度', value: '3' },
  { label: '日期', value: '4' },
  { label: '不显示', value: '5' }
];

var clayConfig = [
  {
    type: 'heading',
    id: 'Heading',
    defaultValue: '颂拓 Core Like 表盘设置'
  },
  {
    type: 'radiogroup',
    messageKey: 'Lang',
    defaultValue: 'zh',
    label: '语言 / Language',
    options: [
      { label: '中文', value: 'zh' },
      { label: 'English', value: 'en' }
    ]
  },
  {
    type: 'radiogroup',
    messageKey: 'Style',
    defaultValue: '0',
    label: '表盘风格',
    options: [
      { label: '黑底', value: '0' },
      { label: 'LCD 浅色', value: '1' }
    ]
  },
  {
    type: 'toggle',
    messageKey: 'ColorAccents',
    defaultValue: false,
    label: '彩色点缀',
    description: '开启后为状态图标、进度条、趋势极值与告警添加克制仪器配色，默认纯黑白'
  },
  {
    type: 'radiogroup',
    messageKey: 'TimeFmt',
    defaultValue: '0',
    label: '时间制式',
    options: [
      { label: '24 小时制', value: '0' },
      { label: '12 小时制（AM / PM）', value: '1' }
    ]
  },
  {
    type: 'toggle',
    messageKey: 'Blink',
    defaultValue: false,
    label: '冒号闪烁',
    description: '开启后屏幕每秒刷新一次，耗电明显增加'
  },
  {
    type: 'select',
    messageKey: 'Top1',
    defaultValue: '0',
    label: '顶部左格',
    options: topOptions
  },
  {
    type: 'select',
    messageKey: 'Top2',
    defaultValue: '1',
    label: '顶部中格',
    options: topOptions
  },
  {
    type: 'select',
    messageKey: 'Top3',
    defaultValue: '2',
    label: '顶部右格',
    options: topOptions
  },
  {
    type: 'select',
    messageKey: 'Mid',
    defaultValue: '0',
    label: '中间大数字',
    options: [
      { label: '时间', value: '0' },
      { label: '步数', value: '1' },
      { label: '心率', value: '2' }
    ]
  },
  {
    type: 'radiogroup',
    messageKey: 'BottomMode',
    defaultValue: '0',
    label: '底部功能区模式',
    options: [
      { label: '自动轮询切换', value: '0' },
      { label: '固定显示单页', value: '1' },
      { label: '默认首页（切页后自动返回）', value: '2' }
    ]
  },
  {
    type: 'radiogroup',
    messageKey: 'TapMode',
    defaultValue: '1',
    label: '甩腕 / 轻敲切页',
    options: [
      { label: '关闭', value: '0' },
      { label: '单次甩腕 / 轻敲', value: '1' }
    ]
  },
  {
    type: 'select',
    messageKey: 'RotateSec',
    defaultValue: '8',
    label: '轮询 / 自动返回间隔',
    description: '间隔越短，屏幕刷新越频繁，耗电越高；30 秒及以上影响很小',
    options: [
      { label: '5 秒', value: '5' },
      { label: '8 秒', value: '8' },
      { label: '15 秒', value: '15' },
      { label: '30 秒', value: '30' },
      { label: '60 秒', value: '60' }
    ]
  },
  {
    type: 'select',
    messageKey: 'BottomPage',
    defaultValue: '0',
    label: '默认 / 固定显示哪一页',
    options: [
      { label: '日期 (DATE)', value: '0' },
      { label: '天气详情 (WEATHER)', value: '1' },
      { label: '12小时温度趋势 (TREND)', value: '2' },
      { label: '运动健康 (FIT)', value: '3' }
    ]
  },
  {
    type: 'select',
    messageKey: 'DateFmt',
    defaultValue: '2',
    label: '日期显示格式 (DATE 页)',
    options: [
      { label: 'Sun 29.11.（颂拓原版：周几 日.月.）', value: '2' },
      { label: 'Sun 11.29（周几 月.日）', value: '0' },
      { label: '11.29 Sun（月.日 周几）', value: '1' },
      { label: '29.11. Sun（日.月. 周几）', value: '3' },
      { label: 'Sun 11-29（周几 月-日）', value: '4' },
      { label: 'Sun 11/29（周几 月/日）', value: '5' }
    ]
  },
  {
    type: 'radiogroup',
    messageKey: 'WxIcon',
    defaultValue: '1',
    label: '天气图标风格 (WEATHER 页)',
    options: [
      { label: '实心剪影风', value: '0' },
      { label: '极简几何线条风', value: '1' }
    ]
  },
  {
    type: 'toggle',
    messageKey: 'TrendFill',
    defaultValue: false,
    label: '趋势图填充 (TREND 页)'
  },
  {
    type: 'select',
    messageKey: 'StepGoal',
    defaultValue: '10000',
    label: '每日步数目标 (FIT 页)',
    options: [
      { label: '6,000 步', value: '6000' },
      { label: '8,000 步', value: '8000' },
      { label: '10,000 步', value: '10000' },
      { label: '12,000 步', value: '12000' },
      { label: '15,000 步', value: '15000' }
    ]
  },
  {
    type: 'toggle',
    messageKey: 'ShowAlarm',
    defaultValue: false,
    label: '显示下一个闹钟 (FIT 页)'
  },
  {
    type: 'submit',
    id: 'Submit',
    defaultValue: '保存'
  }
];

function customClayFn() {
  var clayConfig = this;

  function applyLang(lang) {
    var all = clayConfig.meta && clayConfig.meta.userData && clayConfig.meta.userData.i18n;
    if (!all) { return; }
    var dict = all[lang] || all.zh;
    var heading = clayConfig.getItemById('Heading');
    if (heading && dict.heading) { heading.set(dict.heading); }
    var submit = clayConfig.getItemById('Submit');
    if (submit && dict.submit) { submit.set(dict.submit); }

    var keys = Object.keys(dict);
    for (var k = 0; k < keys.length; k++) {
      var key = keys[k];
      if (key === 'heading' || key === 'submit') { continue; }
      var item = clayConfig.getItemByMessageKey(key);
      if (!item || !item.$element || !item.$element[0]) { continue; }
      var el = item.$element[0];
      var entry = dict[key];
      var type = item.config && item.config.type;

      if (type === 'radiogroup') {
        if (entry.label && el.firstElementChild) {
          el.firstElementChild.textContent = entry.label;
        }
        if (entry.options) {
          var rLabels = el.querySelectorAll('.radio-group .label');
          for (var i = 0; i < rLabels.length && i < entry.options.length; i++) {
            rLabels[i].textContent = entry.options[i];
          }
        }
      } else if (type === 'select') {
        var sLabel = el.querySelector('.label');
        if (sLabel && entry.label) { sLabel.textContent = entry.label; }
        if (entry.options) {
          var opts = el.querySelectorAll('option');
          for (var j = 0; j < opts.length && j < entry.options.length; j++) {
            opts[j].textContent = entry.options[j];
          }
          var sel = el.querySelector('select');
          var valSpan = el.querySelector('.value');
          if (sel && valSpan && opts[sel.selectedIndex]) {
            valSpan.textContent = opts[sel.selectedIndex].textContent;
          }
        }
      } else if (type === 'toggle') {
        var tLabel = el.querySelector('.label');
        if (tLabel && entry.label) { tLabel.textContent = entry.label; }
      }
      if (entry.description) {
        var desc = el.querySelector('.description');
        if (desc) { desc.textContent = entry.description; }
      }
    }
  }

  clayConfig.on(clayConfig.EVENTS.AFTER_BUILD, function() {
    if (clayConfig.meta && clayConfig.meta.userData && clayConfig.meta.userData.isNewRound) {
      var t1 = clayConfig.getItemByMessageKey('Top1');
      var t2 = clayConfig.getItemByMessageKey('Top2');
      var t3 = clayConfig.getItemByMessageKey('Top3');
      if (t1) { t1.set('5'); }
      if (t2) { t2.set('2'); }
      if (t3) { t3.set('5'); }
    }
    var langItem = clayConfig.getItemByMessageKey('Lang');
    if (!langItem) { return; }
    applyLang(langItem.get() || 'zh');
    langItem.on('change', function() {
      applyLang(langItem.get() || 'zh');
    });
  });
}

var clay = new Clay(clayConfig, customClayFn, {
  autoHandleEvents: false,
  userData: { i18n: I18N }
});

Pebble.addEventListener('showConfiguration', function() {
  var info = Pebble.getActiveWatchInfo && Pebble.getActiveWatchInfo();
  var isRound = info && (info.platform === 'gabbro' || info.platform === 'chalk');
  var saved = {};
  try { saved = JSON.parse(localStorage.getItem('clay-settings')) || {}; } catch (e) {}
  clay.meta = {
    activeWatchInfo: info,
    accountToken: Pebble.getAccountToken ? Pebble.getAccountToken() : '',
    watchToken: Pebble.getWatchToken ? Pebble.getWatchToken() : '',
    userData: {
      i18n: I18N,
      isNewRound: Boolean(isRound && typeof saved.Top1 === 'undefined' && typeof saved.Top2 === 'undefined' && typeof saved.Top3 === 'undefined')
    }
  };
  Pebble.openURL(clay.generateUrl());
});

Pebble.addEventListener('webviewclosed', function(e) {
  if (!e || !e.response) { return; }
  var raw = clay.getSettings(e.response, false);
  delete raw.Lang;
  var dict = Clay.prepareSettingsForAppMessage(raw);
  Pebble.sendAppMessage(dict, function() {}, function() {});
});

function parseIsoMinutes(isoStr) {
  if (!isoStr || typeof isoStr !== 'string') return -1;
  var tIdx = isoStr.indexOf('T');
  if (tIdx < 0 || isoStr.length < tIdx + 6) return -1;
  var h = parseInt(isoStr.substring(tIdx + 1, tIdx + 3), 10);
  var m = parseInt(isoStr.substring(tIdx + 4, tIdx + 6), 10);
  if (isNaN(h) || isNaN(m)) return -1;
  return h * 60 + m;
}

// Map Pebble Weather plugin condition_code strings to WMO weather codes
// expected by the watchface's wx_code_to_icon().
function pluginConditionToWmo(code) {
  switch (String(code || '').toLowerCase()) {
    case 'sun':
    case 'clear':
    case 'clear_day':
    case 'clear_night':
      return 0;
    case 'partly_cloudy':
    case 'partly_cloudy_day':
    case 'partly_cloudy_night':
      return 2;
    case 'cloudy':
    case 'overcast':
      return 3;
    case 'fog':
    case 'mist':
    case 'haze':
      return 45;
    case 'drizzle':
    case 'light_rain':
      return 51;
    case 'rain':
    case 'heavy_rain':
    case 'showers':
      return 63;
    case 'light_snow':
    case 'snow':
    case 'heavy_snow':
    case 'rain_and_snow':
    case 'sleet':
      return 73;
    case 'thunderstorm':
    case 'storm':
      return 95;
    default:
      return 3;
  }
}

function readNumProp(props, key) {
  var p = props && props[key];
  if (!p) return null;
  if (p.numericValue && typeof p.numericValue.value === 'number' && !isNaN(p.numericValue.value)) {
    return p.numericValue.value;
  }
  return null;
}

function readTextProp(props, key) {
  var p = props && props[key];
  if (!p) return '';
  if (p.longText && typeof p.longText.text === 'string') return p.longText.text;
  if (p.shortText && typeof p.shortText.text === 'string') return p.shortText.text;
  return '';
}

var s_pluginWeatherActive = false;
var s_pluginFallbackTimer = null;
var s_wxLocationSub = null;
var s_wxHourSub = null;

function subscribeOfficialWeather() {
  if (typeof Pebble === 'undefined' || typeof Pebble.subscribeToSource !== 'function') {
    console.log('[Suunto] Pebble.subscribeToSource unavailable; using Open-Meteo.');
    return false;
  }
  try {
    s_wxLocationSub = Pebble.subscribeToSource({
      category: 'weather',
      item: 'location',
      onData: function(envelope) {
        var instances = envelope && envelope.instances;
        if (!instances || !instances.length) return;
        var props = instances[0].properties || {};
        var temp = readNumProp(props, 'temperature');
        if (temp === null) return;
        s_pluginWeatherActive = true;
        if (s_pluginFallbackTimer) {
          clearTimeout(s_pluginFallbackTimer);
          s_pluginFallbackTimer = null;
        }
        var msg = {
          'Temp': Math.round(temp),
          'WCode': pluginConditionToWmo(readTextProp(props, 'condition_code'))
        };
        var hi = readNumProp(props, 'high');
        var lo = readNumProp(props, 'low');
        var feels = readNumProp(props, 'feels_like');
        if (hi !== null) msg.THigh = Math.round(hi);
        if (lo !== null) msg.TLow = Math.round(lo);
        if (feels !== null) msg.Feels = Math.round(feels);
        console.log('[Suunto] Official Weather plugin location: ' + JSON.stringify(msg));
        Pebble.sendAppMessage(msg, function() {}, function() {});
      },
      onError: function(err) {
        console.log('[Suunto] Official Weather plugin error: ' + JSON.stringify(err));
        if (!s_pluginWeatherActive) {
          fetchWeatherOpenMeteo();
        }
      }
    });

    s_wxHourSub = Pebble.subscribeToSource({
      category: 'weather',
      item: 'hour',
      onData: function(envelope) {
        var instances = envelope && envelope.instances;
        if (!instances || instances.length < 2) return;
        var trend = [];
        for (var i = 0; i < Math.min(12, instances.length); i++) {
          var t = readNumProp(instances[i].properties, 'temperature');
          if (t !== null) {
            trend.push(Math.max(0, Math.min(255, Math.round(t) + 50)));
          }
        }
        if (trend.length >= 2) {
          var msg = {
            'Trend': trend,
            'TrendHour': new Date().getHours()
          };
          console.log('[Suunto] Official Weather plugin hourly trend: ' + trend.length + ' pts');
          Pebble.sendAppMessage(msg, function() {}, function() {});
        }
      },
      onError: function(err) {
        console.log('[Suunto] Official Weather hourly error: ' + JSON.stringify(err));
      }
    });

    // If plugin yields no data within 4 s, fall back cleanly to Open-Meteo.
    s_pluginFallbackTimer = setTimeout(function() {
      s_pluginFallbackTimer = null;
      if (!s_pluginWeatherActive) {
        console.log('[Suunto] Official Weather plugin timeout; falling back to Open-Meteo.');
        fetchWeatherOpenMeteo();
      }
    }, 4000);
    return true;
  } catch (e) {
    console.log('[Suunto] Official Weather subscribe exception: ' + e);
    return false;
  }
}

// Fallback weather from Open-Meteo when the official Pebble Weather plugin
// is unavailable on older phone apps or returns no data.
function fetchWeatherOpenMeteo() {
  navigator.geolocation.getCurrentPosition(function(pos) {
    var url = 'https://api.open-meteo.com/v1/forecast?latitude=' +
      pos.coords.latitude.toFixed(3) + '&longitude=' +
      pos.coords.longitude.toFixed(3) +
      '&current=temperature_2m,weather_code,relative_humidity_2m,' +
      'apparent_temperature,wind_speed_10m,surface_pressure' +
      '&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset' +
      '&hourly=temperature_2m&forecast_days=2&timezone=auto';
    var xhr = new XMLHttpRequest();
    xhr.timeout = 15000;
    xhr.onload = function() {
      if (xhr.status < 200 || xhr.status >= 300) return;
      try {
        var data = JSON.parse(this.responseText);
        var msg = {
          'Temp': Math.round(data.current.temperature_2m),
          'WCode': data.current.weather_code,
          'THigh': Math.round(data.daily.temperature_2m_max[0]),
          'TLow': Math.round(data.daily.temperature_2m_min[0]),
          'Feels': Math.round(data.current.apparent_temperature),
          'Hum': Math.round(data.current.relative_humidity_2m),
          'Wind': Math.round(data.current.wind_speed_10m)
        };
        if (typeof data.current.surface_pressure === 'number') {
          msg.Press = Math.round(data.current.surface_pressure);
        }
        if (data.daily.sunrise && data.daily.sunrise[0]) {
          var sr = parseIsoMinutes(data.daily.sunrise[0]);
          if (sr >= 0) msg.Sunrise = sr;
        }
        if (data.daily.sunset && data.daily.sunset[0]) {
          var ss = parseIsoMinutes(data.daily.sunset[0]);
          if (ss >= 0) msg.Sunset = ss;
        }
        var times = data.hourly.time;
        var temps = data.hourly.temperature_2m;
        // Open-Meteo current.time is 15-min aligned (e.g. 2026-11-28T23:30),
        // while hourly.time is on the hour (:00); match by hour prefix.
        var curHourKey = (data.current.time || '').substring(0, 13) + ':00';
        var idx = times.indexOf(curHourKey);
        if (idx < 0) idx = times.indexOf(data.current.time);
        if (idx < 0) idx = 0;
        var trend = [];
        for (var i = idx; i < Math.min(idx + 12, temps.length); i++) {
          var v = Math.round(temps[i]) + 50;
          trend.push(Math.max(0, Math.min(255, v)));
        }
        if (trend.length >= 2) {
          msg.Trend = trend;
          var hStart = parseInt((times[idx] || '').substring(11, 13), 10);
          if (!isNaN(hStart) && hStart >= 0 && hStart <= 23) {
            msg.TrendHour = hStart;
          }
        }
        Pebble.sendAppMessage(msg, function() {}, function() {});
      } catch (e) {}
    };
    xhr.open('GET', url);
    xhr.send();
  }, function(err) {}, { timeout: 15000, maximumAge: 300000 });
}

Pebble.addEventListener('ready', function() {
  if (!subscribeOfficialWeather()) {
    fetchWeatherOpenMeteo();
  }
});

Pebble.addEventListener('appmessage', function(e) {
  if (e.payload && e.payload.TempRequest) {
    if (!s_pluginWeatherActive) {
      fetchWeatherOpenMeteo();
    }
  }
});

setInterval(function() {
  if (!s_pluginWeatherActive) {
    fetchWeatherOpenMeteo();
  }
}, 30 * 60 * 1000);
