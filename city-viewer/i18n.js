/* 中英双语支持：中文是源语言（写在各页面里），本文件只提供英文翻译与切换机制。
   默认中文；选择保存在 localStorage，切换语言后整页重新加载。
   注意：页面内联脚本在 VM 回归测试中单独执行（本文件不会被加载），
   因此内联脚本里的 t() 在本文件缺失时必须原样返回中文兜底文案。 */
(function () {
  'use strict';
  var STORAGE_KEY = 'tencent-panorama-workbench:lang:v1';

  function storedLang() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      if (value === 'zh' || value === 'en') return value;
    } catch (e) {}
    try {
      var param = new URLSearchParams(window.location.search).get('lang');
      if (param === 'zh' || param === 'en') return param;
    } catch (e) {}
    return 'zh';
  }
  var currentLang = storedLang();

  function lang() { return currentLang; }

  function fill(template, params) {
    if (!params) return template;
    return String(template).replace(/\{(\w+)\}/g, function (match, key) {
      return Object.prototype.hasOwnProperty.call(params, key) ? params[key] : match;
    });
  }

  /* 英文界面文案。键缺失时回退到调用点给出的中文原文。 */
  var EN = {
    /* ---------- index.html 静态文案 ---------- */
    'page.title': 'Tencent Street View · Metadata Viewer',
    'header.title': 'Tencent Street View',
    'header.verNote': ' · loads after you pick a view',
    'select.provinceTitle': 'Province-level region',
    'select.cityTitle': 'Prefecture-level city',
    'select.countyTitle': 'County-level district',
    'search.placeholder': 'Search: panoid / road (e.g. G219) / date (2013-07) / coordinates / position @16-20:SCENE',
    'select.basemapTitle': 'Basemap',
    'select.dispModeTitle': 'Display mode',
    'support.open': 'Support',
    'support.openTitle': 'View support and donation options',
    'report.link': 'Data Report',
    'report.linkTitle': 'Street view and hidden street view counts by province/city',
    'loading.title': 'Loading data…',
    'loading.detail': 'Preparing…',
    'loading.elapsedZero': 'Waited 0 s',
    'loading.cancel': 'Cancel loading',
    'gate.nationTitle': 'Large data view',
    'gate.load': 'Load',
    'gate.startTitle': 'Choose a view first',
    'gate.startSub': 'No street view is loaded when the page opens. Pick nationwide, a province or a city at the top first, then click “Load selected view”.',
    'gate.startLoad': 'Load selected view',
    'gate.startPick': 'Pick a province or city',
    'hint.idle': 'Choose a view first (nationwide, province or city); street view shows after loading',
    'support.dialogTitle': 'Thanks for using Tencent Street View Workbench',
    'support.closeLabel': 'Close support dialog',
    'support.text': 'The curation, viewer and publication pipeline of nationwide Tencent street view metadata is maintained by a small team and kept completely free. If it saves you time, feel free to star the repo on GitHub, or scan the QR code to support future maintenance.',
    'support.star': 'Star on GitHub',
    'support.qrTitle': 'View full-size donation QR code',
    'support.qrCaption': 'WeChat QR tip · cn171g11 · entirely voluntary',
    'support.later': 'Later',
    'support.extra': 'Donating does not affect any feature; a star or a share is the most direct way to help more people find this project.',
    'lang.toggleTitle': 'Switch to English',

    /* ---------- index.html 动态文案 ---------- */
    'loading.elapsed': 'Waited {s} s',
    'loading.speed': ' · avg {r} MB/s',
    'loading.shards': 'Shards {a} / {b}',
    'loading.download': 'Downloaded {a} MB / {b} MB',
    'loading.verified': 'Verified {n} street view entries',
    'loading.grid': 'Overview grid',
    'loading.hits': 'Hits {n}',
    'loading.scanned': 'Scanned {n} street view entries',
    'loading.searchIndex': 'Search index',
    'scope.streetView': 'Street View',
    'gate.cancelled': 'Loading cancelled. Pick a view and load it again.',
    'gate.failed': 'Loading failed: {msg}. Check the network and reload, or pick another view.',
    'gate.selected': '{label} selected. Street view is not loaded yet; it will show after clicking “Load selected view”.',
    'gate.retry': 'Reload selected view',
    'stats.cancelled': 'Loading cancelled',
    'stats.viewFailed': 'View loading failed',
    'stats.pending': 'Pending · {label}',
    'stats.notLoaded': 'Street view not loaded',
    'hint.confirmFirst': 'Choose a view first (nationwide, province or city); street view shows after loading is confirmed',
    'stats.loadingView': 'Loading selected view…',
    'hint.mapPick': 'Map picking: click anywhere to view the nearest street view',
    'error.noPointArray': '{file} did not provide a valid point array {key}',
    'error.loaderFailed': 'Asset loader failed to load; please refresh the page',
    'error.gridInvalid': 'The national grid did not provide valid content',
    'error.gridMissing': 'Grid missing valid collection {key}',
    'error.gridCell': 'Invalid grid cell format {key}',
    'error.gridMismatch': 'Grid point count mismatches metadata {key}',
    'select.all': 'All ({n})',
    'select.pickProvince': 'Pick a province first',
    'select.prefecture': 'Prefecture-level region · {label}',
    'select.chooseView': 'Choose a view…',
    'select.nationwide': 'Nationwide ({n} data groups)',
    'select.provinceOption': '{name} ({n})',
    'search.indexInvalid': 'The search index did not provide valid content',
    'county.allOsm': 'All OSM towns/parks ({n})',
    'county.all': 'All districts ({n})',
    'county.parkNote': ' (park, may overlap other units)',
    'county.osmTitle': 'OSM town/park boundaries; park areas may overlap other units; not official county-level divisions',
    'road.all': 'All roads ({n})',
    'gate.nationView': 'Nationwide view',
    'gate.largeSub': 'About {w}0,000 street view points; loading them all at once may be slow and make the map lag.<br>Confirm before loading.',
    'gate.largeSubEn': 'About {n} street view points; loading them all at once may be slow and make the map lag.<br>Confirm before loading.',
    'stats.awaitConfirm': 'Awaiting confirmation ({n} points)',
    'search.posNote': ' · panoid position',
    'search.panoNote': ' · panoid search',
    'search.hits': 'Search hits {n}',
    'search.truncated': ' (display limit reached)',
    'search.shardFailed': 'Failed to load search shard {key}: {msg}',
    'search.posInvalid': 'Invalid panoid position syntax',
    'search.posHint': 'panoid position syntax: @start-end:value  e.g. @16-20:SCENE or @1-6:350830',
    'search.coordFirst': 'Pick a city or province first for coordinate search',
    'search.title': 'Search · {q}',
    'search.cancelled': 'Search cancelled',
    'search.searching': 'Searching… {n} candidate files',
    'search.failed': 'Search failed: {msg}',
    'stats.overview': 'Overview · about {n} points · {c} cells',
    'stats.cityLevel': 'City-level',
    'stats.cityOverview': '{scope} overview · about {n} points · select/click a district to view points',
    'stats.posInvalidNote': ' · invalid panoid position syntax',
    'stats.posNote': ' · panoid position',
    'stats.distNote': ' · sorted by distance',
    'stats.total': '{n} results',
    'hint.posQuery': 'panoid position: {conds}',
    'hint.posCond': 'chars {a}{b}={v}',
    'hint.posCondJoin': ' and ',
    'disp.forceScatter': 'Fewer than {n} points; forced into scatter view',
    'error.leaflet': 'Map component failed to load (Leaflet CDN unreachable)',
    'basemap.osmStandard': 'OSM · Light',
    'basemap.osmDark': 'OSM · Dark',
    'basemap.amapStandard': 'AMap · Standard',
    'basemap.amapDark': 'AMap · Dark',
    'basemap.amapSatellite': 'AMap · Satellite',
    'basemap.tencentDark': 'Tencent · Dark',
    'basemap.huaweiStandard': 'Huawei · Light',
    'basemap.huaweiNight': 'Huawei · Dark',
    'attr.amap': '© AMap',
    'attr.tencent': '© Tencent Maps',
    'attr.huawei': '© Huawei Maps',
    'disp.density': 'Density · low memory',
    'disp.points': 'Scatter',
    'hint.nearest': 'Nearest street view {d}: {road} · {city} · click the point to view',
    'hint.clickView': 'Click to view: {road} · {tail}',
    'road.unnamed': '(unnamed road)',
    'popup.location': 'Location',
    'popup.road': 'Road',
    'popup.captured': 'Captured',
    'popup.heading': 'Heading',
    'popup.coords': 'Coordinates',
    'popup.source': 'Source',
    'popup.assets': 'Assets',
    'popup.withPano': 'Panorama 4096×2048 included',
    'popup.thumbOnly': 'Thumbnail only',
    'popup.metaOnly': 'Metadata only',
    'popup.open': 'Open street view ↗',
    'popup.local': 'View cube faces locally',
    'popup.copyPid': 'Copy panoid',
    'popup.copyCoord': 'Copy coordinates',
    'popup.copyLink': 'Copy link',
    'popup.zoom': 'Zoom to',
    'popup.copied': 'Copied',
    'gate.pickHint': 'Pick nationwide or a province at the top; after picking a province you can pick a city, then click “Load selected view”.',
    'error.noMeta': 'Data file not loaded: make sure data_meta.js is in the same directory as this page',
    'scope.allHiddenSuffix': ' · All Hidden Street View',
    'scope.hiddenSuffix': ' · Hidden Street View',

    /* ---------- report.html ---------- */
    'report.pageTitle': 'Tencent Street View · Street View Data Report',
    'report.h1': 'Tencent Street View · Data Report',
    'report.subtitle': 'Regular and hidden points by province / prefecture-level city / municipality district',
    'report.changelogLink': 'Update Log',
    'report.back': '← Back to viewer',
    'report.migrationNote': '<b>v2.32.1 · Name and address migration</b>: the project name is unified as <code>tencent-panorama-workbench</code>. New site: <a href="https://cn171g11.github.io/tencent-panorama-workbench/">tencent-panorama-workbench</a>; only branding and links changed, point data is unchanged.',
    'report.searchPlaceholder': 'Search province / city / district names, e.g. Anhui, Wuhu, Huangpu',
    'report.sortTotal': 'Sort by total points',
    'report.sortHidden': 'Sort by hidden street view',
    'report.sortRegular': 'Sort by regular street view',
    'report.sortName': 'Sort by name',
    'report.onlyHidden': 'Only provinces/cities with hidden street view',
    'report.thRegion': 'Province / Prefecture-level city / Municipality district',
    'report.thUnits': 'Subordinate units',
    'report.thRegular': 'Regular street view',
    'report.thHidden': 'Hidden street view',
    'report.thTotal': 'Total',
    'report.thShare': 'Hidden share',
    'report.reading': 'Reading data_meta.js …',
    'report.note': 'Counting rules: provincial totals are summed from the source collection <code>PANO_COUNT</code>; ordinary provinces aggregate shards by prefecture-level <code>pref</code>. District counts for Beijing, Tianjin, Shanghai and Chongqing are computed point-by-point from the raw GCJ-02 coordinates of all their regular shards (including provincial regular supplements) and hidden points against the same-version DataV district polygons; outer-ring hole removal, multi-island faces and shared edges are judged uniformly. Points outside boundaries are kept as “Unassigned / outside boundary” without guessing the nearest district; district rows replace the old mixed city/district rows and totals are never double-counted. The report only loads statistical metadata, never point arrays.',
    'report.changelogH2': 'Update Log',
    'report.changelogCount': '{n} updates · newest first',
    'card.total': 'Total street view points',
    'card.regular': 'Regular street view',
    'card.hidden': 'Hidden street view',
    'card.provinces': 'Province-level regions',
    'card.units': 'Subordinate units',
    'report.versionLine': '{total} points in total · {provinces} province-level · {cities} subordinate units · hidden share {share}%',
    'report.districtResidual': '(districts / residual)',
    'report.noMatch': 'No matching province/city',
    'report.unlabeled': 'Unlabeled',
    'report.districtNotReady': 'District statistics not ready: {names}. City-level true totals are still shown; missing or stale statistics are never marked as 0.',
    'report.notReadySuffix': ' (district statistics not ready)',
    'report.unassigned': 'Unassigned / outside boundary',
    'report.municipalModule': 'municipality district statistics module',
    'report.footer': 'Data sources: <code>city-viewer/data_meta.js</code> (PANO_META / PANO_COUNT) and <code>municipality-report.js</code> (derived district counts for the four municipalities). The page does not load point arrays; it reads metadata only.',
    'report.tagNote': 'Tags and entries of the update log are translated when an English version is available.',

    /* ---------- pano.html ---------- */
    'pano.title': 'Local Street View',
    'pano.preparing': 'Preparing to load the six-face panorama…',
    'pano.back': 'Back to viewer',
    'pano.missingSid': 'Missing street view ID',
    'pano.tileFailed': 'Failed to load a cube face tile',
    'pano.blobFailed': 'Unable to generate a street view face',
    'pano.corsHint': '; if the server refuses cross-origin access, use the external “Open street view” instead.'
  };

  /* 省级行政区与特殊分组的英文名；其余地名保留原文。 */
  var PLACES = {
    '全国': 'Nationwide',
    '其他': 'Other',
    '未标注': 'Unlabeled',
    '腾讯游戏街景': 'Tencent Game Street View',
    '北京市': 'Beijing',
    '天津市': 'Tianjin',
    '上海市': 'Shanghai',
    '重庆市': 'Chongqing',
    '河北省': 'Hebei',
    '山西省': 'Shanxi',
    '辽宁省': 'Liaoning',
    '吉林省': 'Jilin',
    '黑龙江省': 'Heilongjiang',
    '江苏省': 'Jiangsu',
    '浙江省': 'Zhejiang',
    '安徽省': 'Anhui',
    '福建省': 'Fujian',
    '江西省': 'Jiangxi',
    '山东省': 'Shandong',
    '河南省': 'Henan',
    '湖北省': 'Hubei',
    '湖南省': 'Hunan',
    '广东省': 'Guangdong',
    '海南省': 'Hainan',
    '四川省': 'Sichuan',
    '贵州省': 'Guizhou',
    '云南省': 'Yunnan',
    '陕西省': 'Shaanxi',
    '甘肃省': 'Gansu',
    '青海省': 'Qinghai',
    '内蒙古自治区': 'Inner Mongolia',
    '广西壮族自治区': 'Guangxi',
    '西藏自治区': 'Tibet',
    '宁夏回族自治区': 'Ningxia',
    '新疆维吾尔自治区': 'Xinjiang',
    '香港特别行政区': 'Hong Kong',
    '澳门特别行政区': 'Macao'
  };

  /* 更新公告英文翻译：按版本号索引；同一版本出现多条时用数组按顺序取。 */
  var CHANGELOG_EN = {
    '2.52.0': {
      title: 'Chinese–English bilingual pages with a language switcher',
      items: [
        'The viewer and the data report now support Chinese/English; a language switch button (EN/中文) is added to the header of both pages; Chinese is the default.',
        'The choice is stored in browser localStorage; the page reloads after switching; the ?lang=en URL parameter is also supported.',
        'UI text, loading progress, search hints, the detail popup, the report table and the update log are translated; province-level names display in English while city/district names keep their original text.',
        'No data changes: point counts, shards, coordinates and the publication pipeline remain untouched.'
      ]
    },
    '2.51.0': {
      title: 'Added the 125 Hunan hidden points from the 11.17 source package',
      items: [
        'Per the user\u2019s final instructions, added the 125 Hunan records previously kept locally: Yongzhou hidden_431100 +73, Chenzhou hidden_431000 +52; genuine Hunan points are no longer excluded based on the Guangdong source file name.',
        'All 125 SIDs were audited with navigation-v1: 125 hidden, 0 regular, 0 invalid, 0 error; no further rescanning of Tencent street view, only completing the existing source package.',
        'The numeric text of the 125 source coordinates is preserved and original roads restored: 90 unknown roads, 35 full-width \uFF33\uFF13\uFF11; the original JSON and gapIds stay in this batch\u2019s fidelity report; a missing sourceType is never fabricated.',
        'Nationwide 68,144,409 \u2192 68,144,534 points, hidden 618,998 \u2192 619,123; 994 collections, 561 regular shards, 433 hidden collections and the standalone game15 kept; all old rows and old coordinates are not overwritten.',
        'Lossless Brotli publication keeps quality11/lgwin22 and the strict 1,000,000,000 B full-directory threshold; newly added safe reuse of accepted compressed assets, each requiring same-source SHA / compressed SHA / full decode before reuse.'
      ]
    },
    '2.50.0': {
      title: '11.17 Guangdong supplemental crawl and 11.18 nationwide boundary supplemental crawl merged',
      items: [
        'The 11.17 package has 7 Guangdong city JSONs with 6,016 records in total; all SIDs unique and none in the database; navigation-v1 audit: 6,016 hidden, 0 regular, 0 invalid, 0 error, with a distinguishable control group (38 hidden / 2 regular).',
        '5,891 of the 11.17 records fall inside Guangdong prefecture-level polygons and were imported; 125 are actually in Hunan (Yongzhou 73, Chenzhou 52), excluded with evidence under the "Guangdong data belongs to Guangdong" principle; coordinates unchanged.',
        'The four 11.18 inputs total 12,048 unique SIDs across 33 province-level regions; 85 already existed, 11,926 are new, and 37 fall along the national border river and were assigned to the nearest Jilin prefecture-level city.',
        '11.18 audit: 6,455 hidden, 5,471 regular, 0 invalid, 0 error; per the user\u2019s decision, movable points are also marked hidden, and all 11,963 records were written to hidden_<prefecture code>.',
        'This batch adds 11,963 hidden points; nationwide 68,126,555 \u2192 68,144,409; hidden collections 414 \u2192 433, hidden points 607,035 \u2192 618,998; game15 unchanged.',
        'Existing hidden rows unchanged line by line (the old 607,035 rows); qq_44\u2019s 486 points and other provinces\u2019 point sources untouched; the full Brotli site is 982,697,186 B, below the 1,000,000,000 B threshold.'
      ]
    },
    '2.49.0': {
      title: 'Guangdong regular lossless union merged; Dongguan/Zhongshan OSM town filtering',
      items: [
        'Guangdong.zip: 93 Guangdong files with 8,701,296 rows / 8,700,979 unique SIDs; 317 in-package duplicates checked one by one with matching coordinates; the 59 Shanxi files and 3 templates in the package were not imported; existing Shanxi data in the viewer was not deleted.',
        'Global SID deduplication hit 28,634 existing records: 26,463 differ only by old-coordinate precision rounding, 2,171 differ beyond rounding (Guangzhou 1650, Shaoguan 341, Qingyuan 180, max 21.97 m); all old records and coordinates kept, source duplicate rows excluded.',
        'Added 8,672,345 points; nationwide 59,454,210 \u2192 68,126,555; the 21 prefecture-level cities\u2019 union of 8,700,561 rows split into 59 shards of \u2264180,000; the old 28,216 rows kept as-is; qq_44\u2019s 486 points stay in their original collection.',
        'Dongguan\u2019s 34 and Zhongshan\u2019s 23 OSM town/park relations were refetched by ID with original XML saved; only boundaries converted WGS84 \u2192 GCJ-02; multiple outer rings, holes, enclaves and park overlaps all kept; point coordinates not converted.',
        'Dongguan and Zhongshan now filter by "OSM town/park": park areas may overlap other units; points not hitting any unit remain searchable in the city-level view and are not merged into county-level divisions.',
        'Full Brotli site 982,397,541 B (564 assets; 6,979,521,304 raw bytes compressed to 960,026,484 B), below the 1,000,000,000 B threshold with 17,602,459 B headroom.'
      ]
    },
    '2.48.0': {
      title: 'Qiqihar supplemental package audited and merged',
      items: [
        '986 unique SIDs audited with navigation-v1: 986 hidden, 0 regular, 0 invalid/error; 243 points strictly selected into Qiqihar using the existing GCJ-02/DataV Qiqihar polygon.',
        'Another 743 points in the source package actually fall in Heihe (231100) and were not written to Qiqihar; the OSM Qiqihar relation was fetched via proxy and converted WGS84 \u2192 GCJ-02 for boundary verification.',
        'Qiqihar hidden +243; nationwide total 59,454,210; full Brotli site 847,139,540 B, below the 1 GB threshold.'
      ]
    },
    '2.47.0': {
      title: 'Municipality full hidden sets and district report fixes; 11.15 audit merged',
      items: [
        'Shanghai\u2019s "All Hidden Street View" covers city-level legacy points and each district\u2019s hidden collections; district selection retained; regular and standalone game15 are not mixed in.',
        'The data report fixed false-zero district regular counts for the four municipalities: raw coordinates matched point-by-point against DataV district polygons; out-of-boundary residuals listed separately; provincial and national totals never double-counted; missing or stale statistics shown as not ready.',
        '11.15 package: 9 JSONs / 29,331 unique SIDs; 11,804 existing excluded; only 17,527 new audited: 17,455 hidden / 72 regular, 0 invalid / 0 error.',
        'Database 59,436,440 \u2192 59,453,967 points; original JSON rows, SIDs, coordinate numeric text and game15 kept; Brotli lossless publication and the 1 GB threshold unchanged.',
        'Beijing Dongcheng: hidden +113 / regular +0.', 'Beijing Xicheng: hidden +155 / regular +0.',
        'Beijing Chaoyang: hidden +737 / regular +0.', 'Beijing Fengtai: hidden +344 / regular +0.',
        'Beijing Shijingshan: hidden +109 / regular +0.', 'Beijing Haidian: hidden +748 / regular +0.',
        'Beijing Mentougou: hidden +55 / regular +0.', 'Beijing Fangshan: hidden +217 / regular +0.',
        'Beijing Tongzhou: hidden +534 / regular +4.', 'Beijing Shunyi: hidden +308 / regular +0.',
        'Beijing Changping: hidden +382 / regular +0.', 'Beijing Daxing: hidden +355 / regular +2.',
        'Beijing Huairou: hidden +204 / regular +0.', 'Beijing Pinggu: hidden +200 / regular +0.',
        'Beijing Miyun: hidden +202 / regular +0.', 'Beijing Yanqing: hidden +196 / regular +0.',
        'Tianjin Wuqing: hidden +130 / regular +5.', 'Tianjin Jizhou: hidden +14 / regular +0.',
        'Shandong Qingdao: hidden +516 / regular +4.', 'Shandong Zibo: hidden +103 / regular +0.',
        'Shandong Zaozhuang: hidden +4,260 / regular +0.', 'Shandong Dongying: hidden +2,139 / regular +0.',
        'Shandong Weifang: hidden +1,124 / regular +0.', 'Shandong Jining: hidden +310 / regular +0.',
        'Shandong Tai\u2019an: hidden +1 / regular +0.', 'Shandong Rizhao: hidden +285 / regular +0.',
        'Shandong Dezhou: hidden +1,760 / regular +0.', 'Shandong Binzhou: hidden +1,054 / regular +0.',
        'Jiangsu Xuzhou: hidden +125 / regular +0.', 'Jiangsu Lianyungang: hidden +234 / regular +0.',
        'Hebei Shijiazhuang: hidden +138 / regular +11.', 'Hebei Baoding: hidden +313 / regular +38.',
        'Hebei Zhangjiakou: hidden +5 / regular +0.', 'Hebei Chengde: hidden +1 / regular +0.',
        'Hebei Langfang: hidden +81 / regular +8.', 'Hebei Hengshui: hidden +3 / regular +0.'
      ]
    },
    '2.46.0': {
      title: 'Pick a view first, then load street view',
      items: [
        'By default the page shows only an empty map and a "Choose a view first" hint; initially no street view grid, regular shards, hidden collections or search index are read.',
        'Picking nationwide / a province / a city at the top only prepares the scope; the overview grid is read after clicking "Load selected view"; points and hidden data load on demand when viewing details or searching.',
        'Failed loads can be retried directly; search and the scatter toggle are disabled initially to prevent unconfirmed large data loads; map zoom and small-area auto focus cannot bypass the first confirmation.',
        'Quick view switching or searching cancels stale tasks to avoid outdated results overwriting the current view; 59,436,440 points and raw bytes unchanged; Brotli/gzip, district filtering and the standalone 15 game points all retained.'
      ]
    },
    '2.45.0': {
      title: 'Full Brotli lossless release and Shandong regular union',
      items: [
        'The 11.14 audit batch was pushed earlier as d9c89b7 and passed online acceptance of all new points; the Shandong regular union adds 4,371,657, explicitly exempt from the mobility audit; original JSON rows and coordinate precision kept.',
        'After Shandong, the full gzip site measured 1,006,123,246 B, exceeding the old 1 GB threshold by 6,123,246 B; with user authorization, migrated to Brotli before pushing; no points deleted, no fields removed, threshold not raised.',
        'Publication uses Brotli manifest v2 with dual compressed/raw SHA; the loader stays compatible with gzip v1; on-demand local WASM streaming decode, fail-closed and retryable, no runtime CDN dependency.',
        'Database 59,436,440 points, 921 collections / 523 regular JS; hidden 583,446 / game15 kept; this version adds no blue lines and does not modify the private Android/iOS/PC projects or the 8 protected files.',
        'Full Brotli compressed bytes, real-browser and final online results follow this version\u2019s publication acceptance records.'
      ]
    },
    '2.44.0': {
      title: 'Shandong regular street view union merged',
      items: [
        'Shandong 16-city regular source 4,447,324 / 4,447,291 unique SIDs, 33 extra source duplicates; 75,634 existing excluded database-wide, 4,371,657 new; exempt from the mobility audit; Guangxi template metadata not trusted.',
        'City regular additions: Jinan +462,179; Qingdao +842,885; Zibo +163,472; Zaozhuang +175,957.',
        'City regular additions: Dongying +197,542; Yantai +479,608; Weifang +372,644; Jining +485,496.',
        'City regular additions: Tai\u2019an +178,282; Weihai +168,471; Rizhao +206,629; Linyi +338,356.',
        'City regular additions: Dezhou +85,578; Liaocheng +70,347; Binzhou +60,742; Heze +83,469.',
        'Database 55,064,783 \u2192 59,436,440; 921 collections / 523 regular JS; hidden 583,446 / game15 unchanged.',
        'Original JSON rows / character SIDs / coordinate text / null source dates kept; fixed checks on original rows passed; if the full gzip exceeds 1 GB, migrate to Brotli before push/deploy per user authorization.'
      ]
    },
    '2.43.0': {
      title: '11.14 collection audit and merge',
      items: [
        '11.14 source: 17 JSONs, 39,093 unique SIDs; 1,156 existing excluded; 37,937 new completed navigation-v1: 37,779 hidden, 158 regular, 0 invalid/error; full road names and other source fields restored; isHidden not trusted.',
        'Shanghai actual increments: Huangpu hidden +90/regular +0; Xuhui +172/+0; Changning +93/+0; Jing\u2019an +69/+0; Putuo +111/+0; Hongkou +55/+0; Yangpu +115/+0; Minhang +506/+0; Baoshan +376/+0; Jiading +341/+0; Pudong New District +1,050/+0; Jinshan +277/+0; Songjiang +322/+0; Qingpu +294/+0; Fengxian +297/+0; Chongming +248/+0.',
        'Sichuan actual increments: Chengdu hidden +7,661/regular +0; Zigong +791/+0; Panzhihua +1,418/+0; Luzhou +966/+0; Deyang +320/+0; Mianyang +396/+0; Guangyuan +3,329/+4; Suining +2,814/+0; Neijiang +1,133/+0; Leshan +2,417/+0; Nanchong +2,551/+0; Meishan +1,328/+0; Yibin +1,802/+0; Guang\u2019an +1,386/+0; Dazhou +1,887/+0; Ya\u2019an +101/+0; Bazhong +89/+0; Ziyang +348/+0; Aba Tibetan & Qiang Autonomous Prefecture +3/+0; Liangshan Yi Autonomous Prefecture +1,332/+0.',
        'Jiangsu actual increments: Suzhou hidden +684/regular +146; Nantong +7/+0.',
        'Zhejiang actual increments: Jiaxing hidden +1/regular +1; Zhoushan +90/+7.',
        'Gansu actual increments: Longnan hidden +193/regular +0.',
        'Chongqing actual increments: Yubei hidden +115/regular +0; Hechuan +52/+0; Tongnan +4/+0.',
        'Shaanxi actual increments: Hanzhong hidden +145/regular +0.',
        '37,927 points assigned by polygon, 10 fell back to the nearest boundary (max 1.769 km), 0 unassignable; database 55,026,846 \u2192 55,064,783, 906 collections / 398 hidden collections with 583,446 points; game15 kept.',
        'The old 545,836 original JSON rows and new SIDs/coordinates kept faithful; serial fixed checks and 60 Python / 73 Node regressions passed; private projects and protected changes untouched.'
      ]
    },
    '2.42.0': {
      title: 'Sichuan regular street view union merged',
      items: [
        'Sichuan regular source: 20 city files, 2,311,563 records / 2,311,562 unique SIDs, 1 in-package duplicate; 14,969 existing excluded, 2,296,593 new. Explicitly exempt from the mobility audit; /sv not called.',
        'City regular additions: Chengdu +1,317,686; Zigong +38,694; Panzhihua +27,814; Luzhou +61,944; Deyang +139,275.',
        'City regular additions: Mianyang +221,472; Guangyuan +43,210; Suining +60,438; Neijiang +23,605; Leshan +71,501.',
        'City regular additions: Nanchong +57,179; Meishan +39,543; Yibin +33,886; Guang\u2019an +30,982; Dazhou +32,312.',
        'City regular additions: Ya\u2019an +17,601; Ziyang +22,414; Aba Tibetan & Qiang Autonomous Prefecture +37,239; Garz\u00ea Tibetan Autonomous Prefecture +129; Liangshan Yi Autonomous Prefecture +19,669.',
        'Database 52,730,253 \u2192 55,026,846; 887 collections / 508 regular shards. Sichuan 2,320,661 points; hidden 545,667 and game15 unchanged.',
        'Source and old data original rows, alphabetic SIDs and coordinate numeric precision kept; the 2,296,593 new rows verified line by line; fixed index/hidden/display/search/SID and 60 Python / 73 Node regressions passed.',
        'This batch only updates Sichuan data, announcements and notes; Android, iOS, PC and old protected files untouched; publication continues lossless gzip with the original 1 GB threshold.'
      ]
    },
    '2.41.0': {
      title: '11.13 collection audit and merge',
      items: [
        '11.13 collection: 12 JSONs, 15,698 unique source SIDs; 550 existing excluded; all 15,148 new candidates completed navigation-v1: 14,655 hidden, 493 regular, 0 invalid, 0 error.',
        'Regular points kept and routed to per-province collections; input isHidden not used as classification; original SIDs and coordinate precision kept.',
        'Beijing city-level increment: Tongzhou hidden +1/regular +0.',
        'Tianjin city-level increments: Heping +23/+0; Hedong +53/+0; Hexi +73/+0; Nankai +36/+0; Hebei +29/+0; Hongqiao +29/+0; Dongli +289/+0; Xiqing +245/+0; Jinnan +193/+0; Beichen +177/+0; Wuqing +165/+0; Baodi +8/+0; Binhai New Area +651/+1; Ninghe +31/+0; Jinghai +28/+0; Jizhou +31/+0.',
        'Anhui city-level increment: Huangshan hidden +3/regular +0.',
        'Shandong city-level increment: Liaocheng hidden +2,862/regular +3.',
        'Guangdong city-level increments: Shaoguan +0/+2; Shantou +854/+232; Zhanjiang +1,972/+10; Maoming +1,558/+1; Huizhou +2/+0; Meizhou +925/+146; Shanwei +6/+0; Heyuan +1,230/+67; Yangjiang +22/+0; Chaozhou +345/+28; Jieyang +680/+0.',
        'Guangxi city-level increment: Beihai hidden +22/regular +0.',
        'Hebei city-level increments: Tangshan +30/+1; Handan +325/+0; Cangzhou +79/+2; Langfang +15/+0.',
        'Henan city-level increments: Zhengzhou +494/+0; Xinxiang +5/+0; Jiaozuo +5/+0.',
        'Zhejiang city-level increments: Hangzhou +1,147/+0; Jiaxing +9/+0; Huzhou +1/+0; Shaoxing +2/+0.',
        '15,057 points assigned by polygon, 91 fell back to the nearest boundary (max 3.043 km), 0 unassignable; boundaries frozen and written with backup; 531,014 existing original rows kept.',
        'Database 52,715,105 \u2192 52,730,253; 879 collections, hidden 379 collections / 545,667 points, game15 intact; fixed checks, Python60/Node73 regressions passed.',
        'This version only updates audit data, version and notes; Android, iOS, PC and existing protected changes untouched; publication assets verified byte-by-byte/SHA.',
        'Fixed metadata of 23 old Henan city shards wrongly labeled Guizhou, affecting 2,366,559 existing points; only the province label changed; point files, counts, SIDs and coordinates all unchanged.'
      ]
    },
    '2.40.0': {
      title: '11.12 collection audit and merge',
      items: [
        '11.12 source package: 12 JSONs, 25,433 source records, 25,433 unique SIDs; after excluding 428 existing, all 25,005 new candidates completed navigation-v1: 24,972 hidden, 33 regular, 0 invalid, 0 error.',
        'All assigned by GCJ-02 polygon, 0 unassignable; hidden went to hidden_<prefecture code>, regular to qq_31/qq_32.',
        'Total 52,690,100 \u2192 52,715,105, +25,005; 857 collections, hidden 360 / 531,012 points, game15 kept.',
        'Fixed index/hidden/display/search/SID/regressions passed; Android/iOS/PC private projects unchanged.'
      ]
    }
    ,
    '2.38.0': {
      title: 'New OSM basemaps and single-point six-face street view',
      items: [
        'The viewer layout is unchanged; OSM \u00b7 Light and OSM \u00b7 Dark (CARTO) options added to the existing basemap selector; OpenStreetMap/CARTO attribution still shown.',
        'The detail popup adds a "View cube faces locally" button opening the standalone pano.html page; the main viewer layout and the existing open/copy/zoom buttons are unchanged.',
        'The six-face page uses Pannellum cubemap, stitching each face from 2\u00d72 tiles; street view IDs containing the letter J are supported, e.g. 310730J3150611122702000. Clear error messages remain when images are unavailable or CORS is refused, with fallback to the external link.',
        'This version only modifies the web viewer and its docs; Android, iOS, PC private projects and point data unchanged.'
      ]
    },
    '2.37.0': [
      {
        title: 'Henan regular and 11.11 audit supplement batch',
        items: [
          'Henan\u2019s 17 prefecture-level files total 2,366,556 nine-field soso regular records; 2,366,553 source-unique, 3 source duplicates; the union adds 2,354,225 to the database; no navigation-v1 audit.',
          '13,751 candidates from 11.11 completed navigation-v1: 13,743 hidden, 8 regular, 0 invalid, 0 error; routed by GCJ-02; new SIDs and coordinates read back successfully.',
          'Total 50,335,875 \u2192 52,690,100; 850 collection keys, 354 hidden collections / 506,040 points; the original 15 registered game points fully kept.',
          'Fixed checks: index, hidden, display, search, database-wide SID uniqueness and 60 Python / 73 Node regressions passed; Android, iOS, PC private projects unchanged.'
        ]
      },
      {
        title: '11.11 Tencent collection audit and merge',
        items: [
          '11.11 source: 14 JSONs, 13,752 records; after excluding 1 existing SID, 13,751 new candidates audited: 13,743 hidden, 8 regular, 0 invalid, 0 error.',
          'Hidden routed by GCJ-02 polygon; regular went to qq_42; original SIDs and coordinate precision kept; input isHidden not used as criterion.',
          'Total 50,335,875 \u2192 50,335,875, +13,751; 844 collections, hidden 354 collections / 506,040 points; the 15 game points fully kept.',
          'Fixed index, display, search, database-wide SID uniqueness and regressions verified in this batch\u2019s fixed checks; Android/iOS/PC private projects untouched.'
        ]
      }
    ],
    '2.36.0': {
      title: 'Henan regular street view merged: 2.354 M points',
      items: [
        'Henan\u2019s 17 prefecture-level files total 2,366,556 nine-field soso regular records; 2,366,553 source-unique, 3 source duplicates; per user request no navigation-v1 audit; in-package metadata not trusted.',
        'After database-wide SID union, +2,354,225; total 50,335,875 \u2192 52,690,100; original SIDs, coordinate precision, hidden and game collections kept.',
        'City additions: Zhengzhou 665,557, Kaifeng 118,382, Luoyang 244,556, Pingdingshan 56,908, Anyang 128,771, Hebi 47,625, Xinxiang 216,834, Jiaozuo 228,071, Puyang 80,264, Xuchang 115,546, Luohe 78,590, Sanmenxia 57,570, Nanyang 80,332, Shangqiu 90,660, Xinyang 53,503, Zhoukou 50,570, Zhumadian 40,486.',
        'Fixed checks: index 52,690,100 entries, 850 collection keys, 1,026,726 grid cells; hidden 354 collections / 506,040 points; database-wide SIDs unique, 0 duplicates; Python60, Node73 passed.',
        'Android, iOS, PC private projects unchanged; the publication layer continues byte-by-byte/SHA-verified gzip.'
      ]
    },
    '2.35.0': {
      title: '11.10 collection point-by-point audit and merge',
      items: [
        '11.10 collection: 14 JSONs, 8,729 source records, 0 source SID duplicates; streaming exclusion removed 52 existing points; all 8,677 new candidates completed navigation-v1.',
        'Audit: 8,667 hidden, 10 regular, 0 invalid, 0 error; routed by effective verdicts; the original isHidden field not used as criterion.',
        'Hidden written to hidden_<prefecture code>, regular to qq_<province code>, both assigned by DataV GeoAtlas GCJ-02 polygons; original coordinates not converted; 0 unassignable; no nearest-boundary fallback.',
        'Yunnan city-level increments: Kunming hidden +430/regular +2; Qujing +8; Yuxi +1; Zhaotong +841; Lijiang regular +4; Pu\u2019er hidden +26; Chuxiong +1; Xishuangbanna +2,254; Dali regular +1.',
        'Sichuan city-level increment: Liangshan regular +3.',
        'Guangxi city-level increments: Nanning hidden +3,393; Qinzhou +113; Guigang +36; Baise +41; Hechi +301; Laibin +54; Chongzuo +67.',
        'Xinjiang city-level increments: Turpan hidden +30; Hami +601.',
        'Gansu city-level increments: Tianshui +6; Wuwei +3; Zhangye +229; Jiuquan +192.',
        'Tibet city-level increments: Lhasa +25; Xigaz\u00ea +4; Qamdo +7; Nyingchi +1.',
        'Qinghai city-level increments: Hainan Prefecture +1; Haixi Prefecture +2.',
        'Total 50,313,447 \u2192 50,322,124, net +8,677; 838 collection keys, 349 hidden collections / 492,297 points; the original 15 game points fully kept.',
        'Original SIDs and coordinate precision kept; gzip publication verifies decompressed bytes/SHA per asset. Android, iOS, PC private projects untouched this time.'
      ]
    },
    '2.34.0': {
      title: 'Guizhou regular street view merged: 567 K points',
      items: [
        'The Guizhou regular package contains 7 Tencent point files with 582,969 source records; 7 source duplicates, 582,962 unique SIDs. All nine-field soso records; per user request no navigation-v1 mobility audit; in-package metadata not trusted.',
        'City-level additions: Guiyang 368,569, Zunyi 84,005, Anshun 78,591, Bijie 177, Tongren 25,453, Qiandongnan Prefecture 5,878, Qiannan Prefecture 4,302; 566,975 new SIDs in total.',
        'Database-wide SID union excluded existing points; original SIDs and coordinate precision kept; total 49,746,472 \u2192 50,313,447, collection keys 819 \u2192 821, regular point JS 485 \u2192 487.',
        'Fixed checks: index 50,313,447 entries, 821 keys, 989,225 grid cells; hidden 334 collections / 483,630 points; database-wide SIDs unique, 0 duplicates; display, search, 60 Python and 73 Node regressions passed.',
        'Android, iOS, PC private projects unchanged; the publication layer continues byte-by-byte/SHA-verified lossless gzip.'
      ]
    },
    '2.33.0': {
      title: 'Shanxi, Shaanxi, Hunan regular merged; 11.9 hidden collection audit done',
      items: [
        'The three provinces\u2019 regular packages total 4,749,819 records, 4,749,748 unique source SIDs; per user request no mobility audit; database-wide union added 4,723,191 SIDs: Shanxi 1,860,494, Shaanxi 1,285,212, Hunan 1,577,485. In-package metadata not trusted.',
        'Shanxi city-level net changes (including existing point migration): Taiyuan 424,722, Datong 231,651, Yangquan 31,601, Changzhi 173,220, Jincheng 158,466, Shuozhou 70,440, Jinzhong 274,142, Yuncheng 136,693, Xinzhou 223,151, Linfen 117,208, L\u00fcliang 19,203.',
        'Shaanxi city-level net changes: Xi\u2019an 703,328, Baoji 130,562, Xianyang 138,275, Weinan 63,599, Yan\u2019an 59,591, Hanzhong 57,393, Yulin 82,422, Ankang 37,266, Shangluo 12,776.',
        'Hunan city-level net changes: Changsha 625,444, Zhuzhou 117,740, Xiangtan 159,277, Hengyang 154,022, Yueyang 128,208, Changde 72,514, Zhangjiajie 78,729, Yiyang 44,573, Yongzhou 63,872, Huaihua 33,239, Loudi 42,616, Xiangxi Prefecture 57,253.',
        '125 existing SIDs migrated per source-package attribution; 120 inter-city migrations cancel out; the 3 old qq_14 points and 2 qq_43 points were removed after migration, emptying their collections. City-level net changes therefore exceed database additions by 5 points; migrations are not treated as new collections. Existing attributes and coordinate text kept; 1 existing hidden SID not duplicated into the regular layer.',
        '11.9 collection: 24 JSONs, 35,107 records, 34,725 SIDs after dedup; 376 existing excluded first; all 34,349 new candidates completed navigation-v1: 34,349 hidden, 0 regular, 0 invalid, 0 error; assigned by GCJ-02 boundaries into 41 prefecture-level / directly-administered collections; 0 unassignable.',
        'Hidden increments: Guangxi Guilin 720, Hezhou 4; Xinjiang \u00dcr\u00fcmqi 1,455, Turpan 369, Hami 75, Changji Prefecture 313; Zhejiang Wenzhou 328.',
        'Hainan hidden increments: Haikou 1,740, Sanya 523, Danzhou 824, Wuzhishan 184, Qionghai 721, Wenchang 2,037, Wanning 1,293, Dongfang 433, Ding\u2019an 459, Tunchang 397, Chengmai 859, Lingao 772, Baisha 107, Changjiang 370, Ledong 286, Lingshui 815, Baoting 162, Qiongzhong 510.',
        'Hunan hidden increments: Changsha 18, Hengyang 535, Shaoyang 39, Changde 1,799, Yiyang 1,112, Chenzhou 34, Yongzhou 3,792, Huaihua 680. Fujian hidden increments: Fuzhou 448, Xiamen 398, Sanming 10, Quanzhou 21, Zhangzhou 2,054, Nanping 2,556, Longyan 3,283, Ningde 1,814.',
        'Total 44,988,932 \u2192 49,746,472, net +4,757,540; 819 collection keys, 485 regular point JS; 334 hidden collections / 483,630 points; the original 15 registered game points fully kept and still shown separately.',
        'Fixed checks passed: index 49,746,472 entries, 819 grid keys / 981,153 cells; hidden 334 collections / 483,630 points; display, search, database-wide 49,746,472 SIDs unique with 0 duplicates; Python60, Node73 regressions all passed.',
        'Original SIDs and coordinate precision kept; gzip publication still byte-by-byte/SHA verified; optional stronger Deflate compression added to control publication size, without changing the browser loading protocol or deleting points. Android, iOS, PC private projects unchanged this time.'
      ]
    },
    '2.32.1': {
      title: 'Project renamed to tencent-panorama-workbench',
      items: [
        'The project name is unified as tencent-panorama-workbench, formerly panorama-workbench; branding and links updated across the viewer, data report, README and external docs.',
        'New site: https://cn171g11.github.io/tencent-panorama-workbench/; the viewer and data report remain under city-viewer/ with unchanged paths.',
        'Old site (historical address): https://cn171g11.github.io/panorama-workbench/; please update bookmarks and external references; migration redirects follow post-publication online acceptance.',
        'This version only changes branding, links, version and migration notes; 0 additions and 0 deletions per city; points, collections, coordinate precision and data fields all unchanged.'
      ]
    },
    '2.32.0': {
      title: '11.8 gap collection point-by-point audit: 27 K points',
      items: [
        '20 JSONs with 27,578 source records; 0 in-file/cross-file duplicates; after SID pre-dedup against the database excluded 195 existing points, 27,383 new candidates completed navigation-v1 point by point: 27,226 hidden, 157 regular, 0 invalid, 0 error.',
        'Import re-check skipped 1 more existing SID; actual additions 27,225 hidden, 157 regular; hidden assigned by GeoAtlas boundaries, regular into province-level collections. 0 unassignable.',
        'Hidden city increments: Tongzhou 172, Daxing 273, Miyun 4; Tianjin Beichen 9, Wuqing 121, Baodi 326; Tangshan 1,485, Qinhuangdao 96, Baoding 1,931, Zhangjiakou 36, Chengde 3,066, Langfang 3,410; Xilingol 6, Chaoyang 54, Changchun 1,083, Jilin City 8, Siping 58, Songyuan 31, Harbin 54; Shanghai Jinshan 57, Qingpu 12; Wuxi 225, Suzhou 59; Hangzhou 120, Wenzhou 557, Jiaxing 3,817, Huzhou 228, Shaoxing 572, Jinhua 362, Zhoushan 1, Taizhou 469, Lishui 8; Fuzhou 1,089, Putian 104, Sanming 691, Nanping 121, Ningde 1; Nanchang 2,869, Jiujiang 218, Xinyu 3, Yingtan 56, Ganzhou 48, Ji\u2019an 96, Yichun 222, Fuzhou (Jiangxi) 2,983, Shangrao 13.',
        'Regular city-level routing by province collections: Beijing 14, Hebei 2, Shanxi 3, Jilin 1, Heilongjiang 1, Jiangsu 121, Zhejiang 13, Hunan 2.',
        'Total 44,961,550 \u2192 44,988,932; collection keys 759 \u2192 790; database-wide SIDs unique, 0 duplicates. Audit rate about 13.4 points/s.'
      ]
    },
    '2.31.0': {
      title: 'Regular street view completes second-level district filtering',
      items: [
        'Regular street view cities now have province \u2192 prefecture-level city \u2192 second-level district filter buttons; existing point fields and on-demand city loading reused; point data not copied.',
        'GeoAtlas prefecture-level district boundaries downloaded via proxy; 216 new city boundaries; boundaries cover 297 cities and 2,564 second-level districts. Nanjing, Tianjin, Nanchang, \u00dcr\u00fcmqi and others can all filter by district.',
        'Special administration units missing boundaries (429000, 441900, 442000, 460400, 469000, 620200, 659000) keep an "All" view without faking district buttons; the viewer still browses their regular street view normally.',
        'Second-level district filtering reuses GCJ-02 coordinates and the existing point-in-polygon logic; selecting a district auto-loads city points and zooms to the boundary.'
      ]
    },
    '2.30.0': {
      title: 'Tianjin and Jiangxi regular packages merged; province-level regular buttons cleaned',
      items: [
        'Tianjin regular scan package: 1,923,723 records; union with existing data added 1,884,034 points; Tianjin final 1,923,776 points.',
        'Jiangxi regular scan package: 1,379,177 records; union added 1,377,624 points; Nanchang, Jingdezhen, Jiujiang, Xinyu, Yingtan, Ganzhou, Ji\u2019an, Yichun, Fuzhou, Shangrao added 445,637, 101,950, 161,733, 96,461, 53,903, 150,243, 125,896, 56,424, 64,399, 120,978 respectively.',
        'The Xinjiang package was already imported in v2.29.0; its 797,730 source records were re-checked this time without duplicate additions; regular packages not audited; Baidu data not mixed into Tencent collections.',
        'Cleaned 18 leftover province-level "Tencent regular street view" collections: 6,465 assignable points migrated into 65 prefecture-level city layers, 26 duplicates skipped; empty province-level collections and viewer buttons all removed.',
        'Total 41,700,020 \u2192 44,961,550; collection keys 768 \u2192 759; database-wide SIDs unique; hidden grid, display modes and 36 tool tests passed.'
      ]
    },
    '2.29.0': {
      title: 'Xinjiang regular street view district package merged: 757 K points',
      items: [
        'Xinjiang\u2019s 30 district source files total 797,730 nine-field Tencent regular street view records; merged by prefecture-level region and deduplicated against database SIDs; actual additions 756,830 points; source and existing duplicates removed by union rules.',
        'City-level increments: \u00dcr\u00fcmqi 156,816, Karamay 79,086, Turpan 83,008, Changji Prefecture 10,947, Bayingolin Prefecture 3,308, Ili Prefecture 91,186, Altay Prefecture 8,937, Beitun 8,679.',
        'Cleaned 5,427 SIDs duplicating city layers from the historical "Tencent regular street view \u00b7 Xinjiang" collection, keeping 19 non-overlapping points; hidden street view not mixed in; Baidu material stays in staging.',
        'Database total 40,870,386 \u2192 41,627,216; Xinjiang now 816,188 points; index grid 848,135 cells.',
        'Checks: database-wide 41,627,216 SIDs unique (0 duplicates); hidden grid, display modes and the 15-point game registered collections all passed.'
      ]
    },
    '2.28.0': {
      title: 'Search restored; raw data kept; lossless gzip publication with on-demand loading',
      items: [
        'Restored nationwide panoid, road, date and @ position search plus coordinate queries within current details; the search index decompresses/loads only at query time; city data still loads on demand.',
        'The repo keeps original point JS; the dedicated Pages workflow publishes only gzip shards, required frontend and verification manifests; large original shards or the raw search index are not republished.',
        'The compression layer handles raw bytes directly: no lat/lng rounding, no coordinate conversion, no field removal; every asset is decompressed and compared chunk by chunk at build time; browsers verify size and SHA-256 before execution.',
        'This version adds 0 and deletes 0 per city; restored the 15 historically missed registered game points (original arrays taken directly from 26646f6, no rounding); total 40,870,371 \u2192 40,870,386, collections 702 \u2192 703 (472 regular shards, 231 hidden collections). Games remain a separate group, excluded from the national geographic view.',
        'Download, decompression or integrity failures show clear messages with retry; search never silently skips corrupted shards; old WebViews without gzip support get an upgrade hint.'
      ]
    },
    '2.27.1': {
      title: 'Global point search temporarily disabled; full map data kept',
      items: [
        'Temporarily removed panoid, road, date, coordinate and @ position search; kept province/city/district selection, road dropdown, map picking, scatter/density, hidden red markers and the standalone game collection. The data report\u2019s name filter remains.',
        'Stopped generating and publishing the nationwide search index by default; removed the 97,263,715-byte regenerable index; this version adds 0 and deletes 0 per city; 40,870,371 points, 702 collections and original coordinate precision unchanged.',
        'Lossless gzip measured on 8 representative data files: 149,894,481 \u2192 26,659,772 bytes (82.21% saved); each file passed decompression byte-by-byte comparison and SHA-256 consistency; the full existing shard set is not converted yet.',
        'Added regression tests for search-less initialization, city/district/road filtering and hidden/game markers; the previous Pages build actually succeeded but deployment timed out at syncing_files; this version\u2019s publication status follows actual online verification.'
      ]
    },
    '2.27.0': {
      title: 'Chongqing, Inner Mongolia, Liaoning regular packages + 11.6 audit batch merged',
      items: [
        '11.6 collection: 19 JSONs, 62,226 object records, 60,282 candidates after dedup; navigation-v1 audit: 58,074 hidden / 2,208 regular / 0 invalid / 0 error; after province-wide boundary assignment, +55,366 hidden, +110 regular, 4,806 existing skipped.',
        'Regular packages imported by direct union: Chongqing +872,795, Inner Mongolia +1,600,956, Liaoning +2,463,543; in-package and database-wide SIDs deduplicated by union rules.',
        'Total 35,878,341 \u2192 40,870,371; collection keys 670 \u2192 702; hidden street view 294,518 \u2192 349,884; index grid 839,339.',
        '11.6 hidden city increments: Shijiazhuang 5,178, Tangshan 328, Qinhuangdao 1,003, Handan 4,374, Xingtai 3,440, Baoding 573, Zhangjiakou 1,486, Chengde 253, Cangzhou 3,792, Hengshui 1,183; Taiyuan 121, Datong 3,034, Yangquan 1,754, Shuozhou 6,989, Jinzhong 681, Xinzhou 250, L\u00fcliang 4,846; Ulanqab 59, Huludao 119; Jinan 62, Jining 141, Dezhou 563, Liaocheng 315, Binzhou 21, Heze 1,696; Kaifeng 79, Anyang 2, Puyang 41, Shangqiu 25; Yulin 54; Lanzhou 11; Xining 501, Haidong 722, Haibei 283, Hainan Prefecture 1; Karamay 271, Changji 331, Bortala 280, Ili 6,073, Tacheng 289, Altay 3,801, Beitun 242, Kokdala 4, Huyanghe 95. Regular: Hebei 30, Shanxi 29, Inner Mongolia 1, Shandong 3, Xinjiang 47.',
        'Checks: database-wide 40,870,371 SIDs unique (0 duplicates); hidden grid, display modes and 6 tool tests all passed.'
      ]
    },
    '2.26.0': {
      title: '11.5 collection gap audit merged: 73 K points',
      items: [
        'The 11.5 collection\u2019s 74,279 records, after database-wide SID dedup, yielded 73,710 new candidates audited point by point with navigation-v1: 73,681 hidden, 29 regular, 0 invalid, 0 error.',
        'Imported by DataV GeoAtlas GCJ-02 prefecture-level boundaries: +73,681 hidden and +29 regular, 0 unassignable; regular points into Shanxi, Inner Mongolia and Shaanxi province-level collections.',
        'Total 35,804,631 \u2192 35,878,341; collection keys 650 \u2192 670; hidden street view 220,837 \u2192 294,518.',
        'Checks: database-wide 35,878,341 SIDs unique; hidden grid, display modes, index rebuild and 6 tool tests all passed.'
      ]
    },
    '2.25.0': {
      title: 'Yunnan province-level regular leftover assigned to Wenshan',
      items: [
        'The 5 leftover "Tencent regular street view \u00b7 Yunnan" points were all assigned to Wenshan Zhuang & Miao Autonomous Prefecture (532600) by DataV prefecture-level boundaries.',
        'Wenshan +5 (46,624 \u2192 46,629); Yunnan total unchanged at 1,031,179; database total unchanged at 35,804,631.',
        'Removed the empty province-level collection qq_53; collection keys 651 \u2192 650; database-wide SID, grid and display modes re-verified.'
      ]
    },
    '2.24.0': {
      title: 'Yunnan street view scan merged: 1.03 M points',
      items: [
        'The Yunnan scanner completed BFS over 16 prefecture-level regions, 1,031,198 source records in total; 14 source duplicates, 1,031,184 unique SIDs.',
        'After SID dedup against the database, 1,875 existing points excluded; actual additions 1,029,309 Tencent regular street view; covering 10 prefecture-level regions: Kunming, Qujing, Yuxi, Zhaotong, Lijiang, Chuxiong, Wenshan, Xishuangbanna, Dali, Diqing.',
        'Total 34,775,322 \u2192 35,804,631; data shards 454 \u2192 456; collection keys 649 \u2192 651; Yunnan now 1,031,179 points.',
        'Checks: database-wide 35,804,631 SIDs unique (0 duplicates); hidden grid, display modes, index rebuild and 6 tool tests all passed.'
      ]
    },
    '2.23.0': {
      title: 'Gap audit batch merged: 55 K points',
      items: [
        'Fuyang supplement, Lu\u2019an supplement, Pingliang and the 11.4 collection totaled 55,053 candidates, 55,033 SIDs after dedup; point-by-point navigation-v1 audit: 54,426 hidden / 607 regular / 0 invalid / 0 error.',
        'Routed by DataV GeoAtlas GCJ-02 prefecture-level boundaries: +54,424 hidden, +583 regular; 26 existing SIDs intercepted globally; 0 unassignable.',
        'City-level increments: Zhongwei hidden +7,638; Linxia Hui Autonomous Prefecture +376; Linfen +42; Ulanqab +3,541 regular +2; Wuhai +2,521; Yichun +183; Foshan +30; Lanzhou +5,298; Shiyan +143; Nanyang +48; Wuzhong +7,032; Shangluo +1,801 regular +3; Guyuan +897; Tianshui +52; Ankang +2,390 regular +1; Dingxi +2,746; Kaifeng +2; Zhangjiakou +519; Zhangye +114; Chengde +377; Yulin +3,851; Wuwei +821; Yongzhou +74; Hanzhong +51; Jiangmen +361; Jiyuan +19; Haidong +2; Qingyuan +680; Weinan +2,113 regular +2; Baiyin +682; Shizuishan +5,080; Suihua +260; Zhaoqing +1,043; Xi\u2019an +15; Hezhou +8; Chifeng +5,579; Yuncheng +5,853 regular +5; Zhengzhou +6; Ordos +486; Jinchang +1,552; Yinchuan +1,447; Xilingol League +3,651 regular +13; Yangjiang +62; Alxa League +4,235 regular +3.',
        'Total 34,720,315 \u2192 34,775,322; data shards 452 \u2192 454; collection keys 623 \u2192 649; hidden street view 166,413 \u2192 220,837.',
        'Checks: database-wide 34,775,322 SIDs unique (0 duplicates); hidden grid, display modes and index rebuild all passed.'
      ]
    },
    '2.22.0': {
      title: 'Hebei regular street view merged: 2.64 M points',
      items: [
        'Hebei_data.zip: 100 district files, 2,643,459 points in total; merged into the Hebei regular layer by prefecture-level city; Hebei 56,527 \u2192 2,644,131, net +2,587,604.',
        'Database-wide cleanup of 509 cross-province historical copies (Beijing 329, Tianjin 5, Liaoning 170, Henan 2) and fixed 1 duplicate SID in a Hebei city-level layer; Hebei records kept per in-package attribution.',
        'Total 32,133,221 \u2192 34,720,315; regular shards 442 \u2192 452; collection keys 613 \u2192 623; hidden street view unchanged (166,413).',
        'Checks: database-wide 34,720,315 SIDs unique (0 duplicates); hidden grid, display modes and 6 tool tests all passed.'
      ]
    },
    '2.21.0': {
      title: 'Jilin province merged: 1.15 M points',
      items: [
        'jilin-pano-scan-result-v1.zip: 9 prefecture-level city files totaling 1,153,985 points; the official scanner ran 21.6 hours (15,338 probe points / 1,195 seeds).',
        'Union import: Jilin 25,992 \u2192 1,153,983 points, 12 shards (Changchun 3, Jilin 2).',
        'Cleaned 54 cross-collection duplicates: 39 originally in Heilongjiang Suihua, 1 in Harbin, 5 in qq_22; kept per in-package city attribution then removed old copies; qq_22 emptied and removed.',
        'Total 31,005,275 \u2192 32,133,221; shards 442; collection keys 613; hidden street view unchanged (166,413).'
      ]
    }
    ,
    '2.20.0': {
      title: 'Ngari supplemental scan imported: 2,396 points',
      items: [
        'ali-supplement.json (3,250 gap-scan candidates, 79.6\u201384.1 E / 30.3\u201333.6 N) audited point by point with navigation-v1: 3,232 hidden / 18 regular / 0 invalid / 0 failed, 242 s.',
        '854 points already existed (836 hidden + 18 regular); the 2,396 new hidden points all merged into hidden_542500 Ngari Prefecture; collection 907 \u2192 3,303.',
        'Total 31,002,879 \u2192 31,005,275; hidden 164,017 \u2192 166,413 (171 collections unchanged); Tibet 472,307 \u2192 474,703.',
        'Checks: database-wide 31,005,275 SIDs unique (0 duplicates); hidden grid, display modes and tests all passed.'
      ]
    },
    '2.19.0': {
      title: 'Gansu/Heilongjiang provinces merged: 2.22 M points \u00b7 repo cleanup',
      items: [
        'Gansu official district package (33 district files, 786,569 points) union-merged: Gansu 68,034 \u2192 786,635, net +718,653.',
        'Heilongjiang scan results (13 prefecture-level files, 1,447,798 points) union-merged: Heilongjiang 108,869 \u2192 1,480,993, net +1,432,194.',
        'Historical material cleanup: 31 points (g312 29, Lishui 2) from early route/single-city scans not yet imported were audited with navigation-v1 then imported (qq_32 newly created 29, hidden_320500 +2).',
        'External redundancy cleanup: 171 fully imported original shards/process files (476 MB) deleted; data_mohe/erguna/jgdaq/tahe merged into city layers then deleted; 21 district leftover layers (Beijing/Tianjin/Shanghai/Nanjing/Chongqing) merged into city layers then deleted; cross-file duplicates 100,921 \u2192 0.',
        'Total 29,013,945 \u2192 31,002,879; hidden 164,036 \u2192 164,017 (171 collections); shards 462 \u2192 440; collection keys 634 \u2192 611.'
      ]
    },
    '2.18.0': {
      title: '20-city gap scan imported: 55 K points \u00b7 capture dates fully backfilled',
      items: [
        '20 gap-scan candidate sets (Dezhou/Wenshan/Bozhou/Fuyang/Huaibei/Nanyang/Fangchenggang/Xinyang/Zhumadian/Tonghua/Ziyang/Baishan/Baishan-supplement/Baicheng/Ya\u2019an/Yulin/Daqing/Guigang/Qinzhou/Qiqihar) audited point by point with navigation-v1: 55,929 points, 0 invalid, 0 failed.',
        'Audit routing: 54,608 hidden (97.6%) / 1,321 regular; imported 54,607 + 439 = 55,046 points; 883 already existed (intercepted by the 326-city-key full exclusion list).',
        '27 new hidden collections: Dezhou 8,619, Baishan 4,143, Daqing 2,933, Guigang 2,926, Qinzhou 2,608, Wenshan 2,538, Fangchenggang 1,966, Fuyang 1,996, Bozhou 1,597, Hulunbuir 837, Nanyang 2,808, Xinyang +1,434, Zhumadian 1,263, etc.; regular newly created qq_22/37/41/53, qq_23 +264, qq_51 +51.',
        'Capture dates fully backfilled: Tencent svid chars 9\u201314 embed the capture date (100% verified on 290,926 filled samples + 500 gapId cross-checks); 21,502,779 points filled database-wide; only 1.1% (game svids starting with letters) have no date.',
        'Total 28,958,899 \u2192 29,013,945; hidden 109,429 \u2192 164,036 (172 collections); shards 458 \u2192 462; grid 590,435 \u2192 613,815.'
      ]
    },
    '2.17.0': {
      title: 'New Huawei Maps basemaps (light/dark)',
      items: [
        'Basemap switching adds "Huawei \u00b7 Light" and "Huawei \u00b7 Dark"; tiles come from Huawei Petal Maps raster rendering (GCJ-02, same datum as street view coordinates, no offset needed).',
        'The dark style uses presetStyleId=night (verified working; dark/grey values return 400); the page theme follows automatically when a dark basemap is selected.',
        'Huawei tiles have no {s} subdomains; max zoom 18, consistent with existing basemaps.'
      ]
    },
    '2.16.0': {
      title: 'Yulin map export imported: 1,516 points',
      items: [
        'GeoGuessr map export (10): 1,517 qq_pano points in Yulin (109.6\u2013110.7 E / 38.0\u201339.2 N); point-by-point navigation-v1 verification in 113 s, 0 invalid, 0 failed.',
        '833 hidden (54.9%, mostly time machine/hidden) \u2192 new hidden_610800 Yulin \u00b7 Hidden Street View; 684 regular \u2192 683 into new qq_61 Shaanxi regular street view; 1 already existed.',
        'Total 28,957,383 \u2192 28,958,899; hidden 108,596 \u2192 109,429 (145 collections); grid 589,283 \u2192 590,435.',
        'Checks: all 1,517 SIDs appear exactly once database-wide (0 missing, 0 duplicates); exclusion list applied first (red line #45).'
      ]
    },
    '2.15.0': {
      title: 'Tibet fully merged: 471 K points',
      items: [
        'Official district package: 47 files (Lhasa 8, Xigaz\u00ea 11, Qamdo 5, Nyingchi 6, Lhoka 8, Nagqu 7, Ngari 2), 471,408 points; unioned with the existing 1,298.',
        '+470,102 points: Lhasa +100,864 (\u2192101,170), Xigaz\u00ea +128,885 (\u2192129,151), Qamdo +51,455, Nyingchi +77,476, Lhoka +36,878, Nagqu +56,071, Ngari +18,473 (\u219218,500).',
        'Tibet 1,298 \u2192 471,400; total 28,487,281 \u2192 28,957,383; grid 572,407 \u2192 589,283.',
        'A database-wide SID scan found 3 cross-city duplicates (shared border-county points); kept one copy in Xigaz\u00ea per DataV point-in-polygon attribution and cleaned the rest.',
        'Checks: all in-package SIDs imported, 0 missing, 0 duplicates; hidden 144 collections unchanged.'
      ]
    },
    '2.14.0': {
      title: 'Hainan point-by-point BFS finished: +109,092 points',
      items: [
        'The queue ran from 244,145 down to zero in 5 h 53 min, averaging 15.7 points/s; 770,663 points collected in total; 25 errors concentrated in one exit-flapping segment, recovered after backoff.',
        'This round +109,092: Sanya +65,197 (172,143 \u2192 237,340), province-administered +25,158 (\u2192217,575), Danzhou +18,737 (\u219237,332), Haikou +0 (full).',
        'Hainan 661,628 \u2192 770,720; total 28,378,190 \u2192 28,487,281; Sanya split into a second shard.',
        'Fixed 1 contaminated point: the only point in hidden_460200 was verified movable via /sv (18 adjacent positions in all_scenes); the whole collection removed; hidden 145 \u2192 144 collections, 108,597 \u2192 108,596.',
        'Importer patch: regular import dedup now excludes SIDs from all hidden collections; hidden import also excludes SIDs already in city layers; preventing duplicate copies of the same SID.'
      ]
    },
    '2.13.0': {
      title: 'Hainan resumed: +29,713 points',
      items: [
        'Point-by-point BFS resumed from the last interruption for 1 h 29 min (437,242 collected, 0 errors), stopped on demand.',
        'This round +29,713: Sanya +20,696 (151,447 \u2192 172,143), province-administered +5,057 (\u2192192,417), Danzhou +3,960 (\u219218,595), Haikou +0.',
        'Hainan 631,915 \u2192 661,628; total 28,348,477 \u2192 28,378,190.',
        'The queue still has 244,145 unvisited; state saved to disk; can resume.'
      ]
    },
    '2.12.0': {
      title: 'Hainan point-by-point BFS added 106 K points',
      items: [
        'Point-by-point BFS ran 5.9 hours (350,733 points, 0 errors); 105,588 of them were not in the database \u2014 the previous "all seeds already imported" criterion was too weak.',
        'Sequence expansion only covers sequences containing seeds; points one hop further along the chain can never be reached by sequence expansion alone.',
        'Hainan 526,327 \u2192 631,915: Sanya +89,359 (62,088 \u2192 151,447), province-administered +9,934, Danzhou +6,295, Haikou +0.',
        'Province-administered county-level 469000 exceeded 180,000 and was split into 2 shards; Hainan has 6 shards in total.',
        'Total 28,242,889 \u2192 28,348,477; hidden unchanged (108,597).'
      ]
    },
    '2.11.0': {
      title: 'Beijing fully merged: 3.41 M points',
      items: [
        'beijing-pano-scan-result-v1.zip in the library: data_110000.js holds 3,410,856 points; the official scanner scanned for 11 hours.',
        'After union import, Beijing 2,389 \u2192 3,410,858 points, split into 19 shards (180,000 each).',
        'The data_meta.js inside that package is Nanning/Guangxi template residue and was not trusted; the repository\u2019s metadata is authoritative.',
        'Total 24,834,420 \u2192 28,242,889; grid 570,959 cells; hidden street view unchanged (108,597).'
      ]
    },
    '2.10.0': {
      title: 'Hainan +33 K points, Hong Kong +345 points',
      items: [
        'Root cause: Hainan was previously seeded with "one grid for the whole province" (1,201 seeds), while the official tool seeds per city. Of 1,219 per-city seeds, 447 (36.7%) were not in the database at all \u2014 the sequences containing those seeds are exactly the missing part.',
        'Hainan: seeded per city with official parameters (1.5 km grid + r=1500), then full sequence expansion from all seeds; +33,018 points (Sanya +23,793, Danzhou +3,178, province-administered +6,047).',
        'Hainan 493,309 \u2192 526,327; all 1,219 official seeds are now 100% imported.',
        'Hong Kong: 398 seeds per district, only 19 missing; supplemental collection +345 points, 374,432 \u2192 374,777.',
        'Hong Kong remaining-gap detection: 0 points with nearest neighbor >200 m; mid-segment gaps eliminated.',
        'Total 24,801,057 \u2192 24,834,420; hidden street view unchanged (108,597).'
      ]
    },
    '2.9.0': {
      title: 'Shanghai Yangtze River tunnel section completed: 490 points',
      items: [
        'The previous claim "no collection in the tunnel" was wrong: the scan box only covered east of 121.715, while the tunnel actually runs 121.693 \u2192 121.73.',
        'Rescanned the corridor along the actual alignment (812 cells / r=400), collected 2,542 points; append import added 490.',
        'Tunnel section density: longitude band 121.69 went 21 \u2192 331 points, band 121.70 went 39 \u2192 204 points; latitude 31.320\u201331.405 continuous, 45\u201371 points per 550 m band.',
        'Both example panoids (tunnel 10021030140805100132500, bridge 10021030140805115236300) are now in the database.',
        'Total 24,800,567 \u2192 24,801,057; Shanghai 3,767,319 \u2192 3,767,809.'
      ]
    },
    '2.8.0': {
      title: 'Alxa map export imported: 697 points',
      items: [
        'export (8): 697 panoIds, range 104.83\u2013106.05 E / 38.33\u201340.16 N, all inside Alxa League (152900).',
        'Point-by-point mobility verification: 579 hidden, 118 regular, 0 invalid, 0 failed; none existed in the database before.',
        'Hidden merged into hidden_152900 (2 \u2192 581); regular newly created qq_15 (Inner Mongolia Autonomous Region, 118 points).',
        'Total 24,799,870 \u2192 24,800,567; hidden 108,018 \u2192 108,597 (145 collections unchanged).'
      ]
    },
    '2.7.0': {
      title: 'Hubei province merged: 2.28 M points',
      items: [
        'Hubei_Data.zip\u2019s 67 district files aggregated by prefecture-level city: source 2,281,853 points, 2,281,746 after dedup.',
        'Wuhan 1,028,559 (6 shards), Yichang 156,704, Xiangyang 189,847, Huanggang 121,659, Huangshi 151,219, Xiaogan 141,700.',
        'Hubei 29,723 \u2192 2,281,756 points; 17 prefecture-level units with 20 shards in total.',
        'Cleaned 74 cross-city duplicates: in-package attribution takes priority; removed old copies existing in neighboring cities (Huangshi/Ezhou 46, Wuhan/Huanggang 26, Xianning/Huanggang 2).',
        'Province-administered county-level collection 429000 was formerly named "Qianjiang City"; corrected to "Province-administered county-level divisions".',
        'Total 22,547,837 \u2192 24,799,870; hidden street view unchanged (108,018); grid 505,462 cells.'
      ]
    },
    '2.6.0': {
      title: 'Map export batch import: 9,733 points across Sichuan/Guizhou/Gansu/Shaanxi',
      items: [
        'Imported a GeoGuessr-style map export (export (7)): 9,755 panoIds; distribution Sichuan 7,556 / Guizhou 2,050 / Gansu 79 / Shaanxi 70.',
        'Point-by-point mobility verification: 5,951 hidden, 3,782 regular, 22 existing (not rewritten after global SID dedup).',
        'Hidden points created 8 new collections and merged into 2 existing ones: Dazhou 2,030, Qiandongnan 1,792, Guangyuan 1,369, Chengdu 284, Mianyang 183, Longnan 71, Hanzhong 70, Nanchong 66.',
        'Regular points created qq_51 (Sichuan 3,524) and qq_52 (Guizhou 258).',
        'Total 22,538,104 \u2192 22,547,837; hidden 102,067 \u2192 108,018 (145 collections).'
      ]
    },
    '2.5.0': {
      title: 'Hainan rescan: first round missed 85%; reran with the official scanner and unioned',
      items: [
        'First round (r=250 + 1.1 km grid): seeding radius smaller than grid spacing; Haikou and province-administered counties missing in stretches; 117,553 points covered only 15% of the official result.',
        'Reran the whole island with the official scanner "Street View Scanner v1.1": 1.5 km grid + r=1500, collected 441,639 points, 0 errors, 7.5 hours.',
        'Union of both sets by SID: 493,162 points: Haikou 278,473 (split into 2 shards), province-administered 171,379, Sanya 38,295, Danzhou 5,162.',
        'Hainan total 117,987 \u2192 493,309; total 22,162,782 \u2192 22,538,104.',
        'The official scanner itself also missed western and southern Hainan (its minimum point longitude 109.82 E; Sanya\u2019s urban area nearly empty); only the union of both approaches completeness.'
      ]
    },
    '2.4.0': {
      title: 'Hainan province merged; Shanghai Yangtze River Bridge gap filled',
      items: [
        'Hainan: 31,924 grid seeds (1.1 km spacing) \u2192 1,174 seeds \u2192 117,553 points, all regular street view.',
        'Hainan layer 508 \u2192 117,987 points: Haikou 41,237, Sanya 38,295, Danzhou 5,162, province-administered county-level 33,293.',
        'The 15 province-administered cities/counties merged into one collection 469000; the former "Wenchang City" name corrected to "Province-administered county-level divisions".',
        'Shanghai: the Shanghai\u2013Xi\u2019an expressway had a 6,255 m break between Changxing Island and Chongming; supplemental scanning added 627 points; the max gap within 300 m of the bridge axis dropped from 6,255 m to 191 m.',
        'The Shanghai Yangtze River tunnel (underwater section) has no Tencent street view collection; only points at the Changxing Island entrance; nothing to supplement.',
        'Total 22,044,676 \u2192 22,162,782; hidden street view unchanged (102,067); grid 466,753 cells.'
      ]
    },
    '2.3.0': {
      title: 'Hong Kong fully merged; Macao has no street coverage',
      items: [
        'Hong Kong: 7,075 grid seeds + all_scenes sequence expansion; collected 374,429 points, all movable (regular street view).',
        'Hong Kong layer 277 \u2192 374,432 points, split into 3 shards (data_810000 / _2 / _3).',
        'Macao: 0 points inside parish boundaries; Tencent street view only has about 300 points along the Inner Harbour waterfront (out-of-boundary waterfront sequences); not imported as street coverage.',
        'Total 21,670,521 \u2192 22,044,676; hidden street view unchanged (102,067); grid 463,855 cells.',
        'Scanning used sequence-based collection: one metadata request captures an entire sequence; 20/20 sampled mobility re-checks consistent.'
      ]
    },
    '2.2.0': {
      title: 'Zhejiang province merged; 10-city supplemental scans imported',
      items: [
        'Zhejiang\u2019s 74 district files merged into 11 prefecture-level cities: 3,345 \u2192 5,331,669 points; shards 11 \u2192 36.',
        'Great Khinganling, Beihai, Jiamusi, Suihua, Yichun, Suzhou, Heihe and 8 other gap-scan candidate sets with 10,745 points verified for mobility one by one.',
        '10,502 hidden points imported; 6 new collections created: Suihua, Great Khinganling, Huaibei, Suzhou, Beihai, Yulin.',
        '243 movable points judged regular: 169 merged into qq_23; the other 74 already existed in city layers, not rewritten.',
        'Total 16,331,526 \u2192 21,670,521; hidden 91,565 \u2192 102,067 (137 collections); regular 7,118 \u2192 7,287.',
        'This version also produced an APK (versionCode 17).'
      ]
    },
    '2.1.0': {
      title: '7 cities\u2019 hidden street view merged; movable points routed to regular collections',
      items: [
        'Heihe, Mudanjiang, Huainan, Bengbu, Chaozhou, Jieyang, Yunfu \u2014 7 prefecture-level cities merged; 9,114 candidate points verified for mobility one by one.',
        '8,568 hidden points merged into 11 collections; 6 of them newly created: Bengbu, Huainan, Chaozhou, Jieyang, Yunfu, Shantou.',
        '233 points across city boundaries assigned by point-in-polygon: Harbin 3, Chuzhou 87, Zhaoqing 111, Shantou 32.',
        '546 movable points judged regular: 238 newly into qq_23 / qq_34 / qq_44; the other 308 already existed in city layers, not rewritten.',
        'Hidden street view 82,997 \u2192 91,565 points (131 collections); regular 6,880 \u2192 7,118; total \u2192 16,331,526.'
      ]
    },
    '2.0.0': {
      title: 'Update log page added; semantic 2.x versioning',
      items: [
        'The report page adds an "Update Log" section recording every publication since 1.0.15.',
        'Versioning becomes semantic: major.feature.patch; data batches and feature upgrades advance to 2.N.0 instead of endless 1.0.xx.',
        'This release contains no data changes; points remain 16,322,720.'
      ]
    },
    '1.0.25': {
      title: '9 cities\u2019 hidden street view added',
      items: [
        'Qitaihe, Loudi, Zhaoqing, Shanwei, Lu\u2019an, Chuzhou, Yangjiang, Jixi, Yichun \u2014 9 prefecture-level cities merged.',
        'Hidden street view 61,760 \u2192 82,997 points (125 collections); total \u2192 16,322,720; shards 525.',
        'Regular points merged in parallel: qq_34 +291, qq_23 +6; new qq_44 (Guangdong) 101 points.',
        'Fixed cross-batch duplicates: 1,739 points were written twice due to boundary city reassignment; globally deduplicated by SID.'
      ]
    },
    '1.0.24': {
      title: 'Data report page added',
      items: [
        'New report.html: lists regular and hidden street view counts by province / prefecture-level city, with search, sorting and expandable cities.',
        'A "Data Report" entry added to the top of the viewer.',
        'County level has no independent counts (data stored by prefecture-level city; only 81 cities have district boundaries); noted on the page.'
      ]
    },
    '1.0.23': {
      title: 'Overlay occlusion and version note',
      items: [
        'The map hint box and zoom buttons now follow the actual header height and are no longer covered by a two-row header.',
        'The version note hides automatically below 1400px to avoid squeezing control space.'
      ]
    },
    '1.0.22': {
      title: 'Top control layout fix',
      items: [
        'The display-mode dropdown lacked an order weight, scrambling control order; all controls now explicitly ordered.',
        'An empty road dropdown no longer takes space; long titles overflowing onto the map fixed.',
        'When all points coincide (Blade & Soul scenes), the map no longer zooms to max level with a blank screen; a fixed view is used instead.'
      ]
    },
    '1.0.21': {
      title: 'Hong Kong, Sansha and Blade & Soul reassigned',
      items: [
        '5 Hong Kong points and 4 Sansha points moved from the fallback collection into their cities; 2 Yalu River points assigned to Dandong.',
        'The 15 Blade & Soul game street view points form their own collection (Tencent Game Street View); fictional coordinates take no part in geographic assignment.',
        'Fallback collection 26 \u2192 0; hidden collections 107 \u2192 112.'
      ]
    },
    '1.0.20': {
      title: 'Hidden street view selectable by prefecture-level city',
      items: [
        'The province tab became a dropdown, paired with the city dropdown as "pick province first, then city".',
        'Hidden collections now split by prefecture-level city (107); shown as "XX City \u00b7 Hidden Street View" in the dropdown.',
        'Xiantao, Qianjiang, Hegang, Anqing, Wuhu \u2014 5 cities imported; hidden 50,897 \u2192 61,760; total \u2192 16,301,085.'
      ]
    },
    '1.0.19': {
      title: 'Hidden street view split by province; Qinghai regular added',
      items: [
        'The hidden collection split from a single collection into 31 province-level collections (30 provinces + fallback).',
        'Qinghai\u2019s 6 prefecture-level regions regular street view 306,710 points merged, replacing the previous 698.',
        'Linyi, Ma\u2019anshan, Xuancheng, Chizhou, Huangshan, Shuangyashan, Jiamusi, Ngari \u2014 8 cities imported; hidden 26,875 \u2192 50,897.',
        'Total 15,959,105 \u2192 16,290,211; shards 429.'
      ]
    },
    '1.0.18': {
      title: 'Xinjiang export split: hidden and regular imported separately',
      items: [
        'Tencent export 12,845 records verified for mobility one by one: 7,170 hidden / 5,675 regular.',
        'Hidden merged into the collection (19,706 \u2192 26,875); regular created a new collection (5,399 points); none discarded.',
        'Baidu Xinjiang 12,986 points stored in staging; not connected to the viewer.'
      ]
    },
    '1.0.17': {
      title: 'Ningxia imported; Android APK packaged',
      items: [
        'Ningxia 5 cities 516,293 points merged; total 15,946,537.',
        'APK versionCode 16 / versionName 1.0.17, including all offline data.'
      ]
    },
    '1.0.16': {
      title: 'Guangxi and Anhui imported',
      items: [
        'Guangxi 8 cities and some Anhui cities merged; total 12,685,830 \u2192 15,430,655; shards 396.',
        'Search index rebuilt (35.5 MB); old viewer paths cleaned.'
      ]
    },
    '1.0.15': {
      title: 'Hidden collection cleaned of mixed regular street view',
      items: [
        'After one-by-one verification, movable regular street view removed: 19,958 \u2192 19,706 points.',
        'Verification results became the audit baseline; later imports and cleanups follow it.'
      ]
    },
    '1.0.0 \u2013 1.0.14': {
      title: 'Grid scanning in Jiangsu/Shanghai/Fujian and the viewer took shape',
      items: [
        'Completed grid scanning and BFS expansion collection in Jiangsu, Shanghai, Fujian and elsewhere; formed the prefecture-level-sharded viewer.',
        'Established the data format (panoid / coordinates / road / capture time / heading) and the on-demand index structure.'
      ]
    }
  };

  var TAG_EN = {
    '数据': 'Data',
    '功能': 'Feature',
    '修复': 'Fix',
    '迁移': 'Migration',
    '查看器': 'Viewer',
    '发布': 'Release',
    '整理': 'Cleanup',
    '早期': 'Early',
    '数据／收尾': 'Data / Wrap-up',
    '数据／修复': 'Data / Fix',
    '数据 / 打包': 'Data / Packaging',
    '公告与版本体系': 'Announcement & Versioning'
  };

  var changelogCursor = {};
  /* 返回某版本公告的英文翻译；没有翻译或非英文模式返回 null。
     同一版本多条公告（如 2.37.0）按出现顺序依次取出。 */
  function changelogEn(version) {
    if (currentLang !== 'en') return null;
    var entry = CHANGELOG_EN[version];
    if (!entry) return null;
    if (Object.prototype.toString.call(entry) === '[object Array]') {
      var cursor = changelogCursor[version] || 0;
      changelogCursor[version] = cursor + 1;
      return entry[cursor] || null;
    }
    return entry;
  }

  function t(key, zhFallback, params) {
    if (currentLang !== 'en') return fill(zhFallback, params);
    var value = EN[key];
    if (value == null) return fill(zhFallback, params);
    return fill(value, params);
  }

  function place(name) {
    if (currentLang !== 'en') return name;
    return PLACES[name] || name;
  }

  function tagEn(tag) {
    if (currentLang !== 'en') return tag;
    return TAG_EN[tag] || tag;
  }

  function applyDom(root) {
    var scope = root || document;
    var nodes = scope.querySelectorAll('[data-l10n],[data-l10n-html],[data-l10n-placeholder],[data-l10n-title],[data-l10n-aria-label]');
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var key = node.getAttribute('data-l10n');
      if (key) node.textContent = t(key, node.textContent);
      var htmlKey = node.getAttribute('data-l10n-html');
      if (htmlKey) node.innerHTML = t(htmlKey, node.innerHTML);
      var ph = node.getAttribute('data-l10n-placeholder');
      if (ph) node.setAttribute('placeholder', t(ph, node.getAttribute('placeholder') || ''));
      var title = node.getAttribute('data-l10n-title');
      if (title) {
        var translatedTitle = t(title, node.getAttribute('title') || '');
        if (translatedTitle) node.setAttribute('title', translatedTitle);
      }
      var aria = node.getAttribute('data-l10n-aria-label');
      if (aria) node.setAttribute('aria-label', t(aria, node.getAttribute('aria-label') || ''));
    }
  }

  function setLang(next) {
    try { window.localStorage.setItem(STORAGE_KEY, next === 'en' ? 'en' : 'zh'); } catch (e) {}
    window.location.reload();
  }

  function bindToggle() {
    var btn = document.getElementById('langToggle');
    if (!btn) return;
    if (currentLang === 'zh') {
      btn.textContent = 'EN';
      btn.setAttribute('title', 'Switch to English');
    } else {
      btn.textContent = '中文';
      btn.setAttribute('title', '切换到中文');
    }
    btn.addEventListener('click', function () { setLang(currentLang === 'zh' ? 'en' : 'zh'); });
  }

  try { document.documentElement.lang = currentLang === 'en' ? 'en' : 'zh-CN'; } catch (e) {}
  applyDom(document);
  bindToggle();

  window.PanoI18n = {
    lang: lang,
    t: t,
    place: place,
    tagEn: tagEn,
    changelogEn: changelogEn,
    setLang: setLang,
    applyDom: applyDom
  };
})();
