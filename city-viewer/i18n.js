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
    'basemap.googleStandard': 'Google · Light',
    'basemap.googleDark': 'Google · Dark',
    'basemap.amapStandard': 'AMap · Standard',
    'basemap.amapDark': 'AMap · Dark',
    'basemap.amapSatellite': 'AMap · Satellite',
    'basemap.tencentDark': 'Tencent · Dark',
    'basemap.huaweiStandard': 'Huawei · Light',
    'basemap.huaweiNight': 'Huawei · Dark',
    'attr.amap': '© AMap',
    'attr.tencent': '© Tencent Maps',
    'attr.huawei': '© Huawei Maps',
    'attr.google': '© Google Maps',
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

  /* 市级/县级行政区英文名（由 data_meta.js 与 data_districts.js 中的名称生成，中文=英文，按行分隔）。 */
  var PLACE_NAMES_RAW = "丁青县=Dingqing County\n七台河市=Qitaihe City\n七星关区=Qixingguan District\n七星区=Qixing District\n七里河区=Qilihe District\n万全区=Wanquan District\n万安县=Wan'an County\n万山区=Wanshan District\n万州区=Wanzhou District\n万年县=Wannian County\n万柏林区=Wanbai Forestry District\n万江街道=Wanjiang Subdistrict\n万源市=Wanyuan City\n万荣县=Wanrong County\n万载县=Wanzai County\n三乡镇=Sanxiang Town\n三亚市=Sanya City\n三元区=Sanyuan District\n三原县=Sanyuan County\n三台县=Santai County\n三明市=Sanming City\n三水区=Sanshui District\n三江侗族自治县=Sanjiang Dong Autonomous County\n三河市=Sanhe City\n三穗县=Sansui County\n三角镇=Sanjiao Town\n三都水族自治县=Sandou Shui Autonomous County\n三门县=Sanmen County\n三门峡市=Sanmenxia City\n上党区=Shangdang District\n上城区=Shangcheng District\n上思县=Shangsi County\n上杭县=Shanghang County\n上林县=Shanglin County\n上海市=Shanghai City\n上犹县=Shangyou County\n上蔡县=Shangcai County\n上虞区=Shangyu District\n上街区=Shangjie District\n上饶市=Shangrao City\n上高县=Shanggao County\n下花园区=Xiahuayuan District\n下陆区=Xialu District\n且末县=Qiemo County\n丘北县=Qiubei County\n丛台区=Congtai District\n东丰县=Dongfeng County\n东丽区=Dongli District\n东乌珠穆沁旗=Dongwuzhumuqin Banner\n东乡区=Dongxiang District\n东光县=Dongguang County\n东兴区=Dongxing District\n东兴市=Dongxing City\n东凤镇=Dongfeng Town\n东区=Dong District\n东区街道=Dongqu Subdistrict\n东台市=Dongtai City\n东坑镇=Dongkeng Town\n东坡区=Dongpo District\n东城区=Dongcheng District\n东城街道=Dongcheng Subdistrict\n东宁市=Dongning City\n东安区=Dong'an District\n东安县=Dong'an County\n东宝区=Dongbao District\n东山区=Dongshan District\n东山县=Dongshan County\n东川区=Dongchuan District\n东平县=Dongping County\n东昌区=Dongchang District\n东昌府区=Dongchangfu District\n东明县=Dongming County\n东河区=Donghe District\n东洲区=Dongzhou District\n东海县=Donghai County\n东港区=Donggang District\n东港市=Donggang City\n东湖区=Donghu District\n东源县=Dongyuan County\n东胜区=Dongsheng District\n东至县=Dongzhi County\n东莞市=Dongguan City\n东莞生态园=Dongguan Ecological Park\n东营区=Dongying District\n东营市=Dongying City\n东西湖区=Dongxihu District\n东辽县=Dongliao County\n东阳市=Dongyang City\n东阿县=Dong'e County\n东风区=Dongfeng District\n中卫市=Zhongwei City\n中原区=Zhongyuan District\n中堂镇=Zhongtang Town\n中宁县=Zhongning County\n中山区=Zhongshan District\n中山市=Zhongshan City\n中山港街道=Zhongshangang Subdistrict\n中方县=Zhongfang County\n中江县=Zhongjiang County\n中牟县=Zhongmu County\n中站区=Zhongzhan District\n中阳县=Zhongyang County\n丰南区=Fengnan District\n丰县=Feng County\n丰台区=Fengtai District\n丰城市=Fengcheng City\n丰宁满族自治县=Fengning Manchu Autonomous County\n丰林县=Fenglin County\n丰泽区=Fengze District\n丰润区=Fengrun District\n丰满区=Fengman District\n丰都县=Fengdou County\n丰镇市=Fengzhen City\n丰顺县=Fengshun County\n临县=Lin County\n临城县=Lincheng County\n临安区=Lin'an District\n临川区=Linchuan District\n临平区=Linping District\n临朐县=Linqu County\n临桂区=Lingui District\n临江市=Linjiang City\n临汾市=Linfen City\n临沂市=Linyi City\n临沭县=Linshu County\n临泉县=Linquan County\n临泽县=Linze County\n临洮县=Lintao County\n临海市=Linhai City\n临淄区=Linzi District\n临清市=Linqing City\n临渭区=Linwei District\n临湘市=Linxiang City\n临漳县=Linzhang County\n临潼区=Lintong District\n临澧县=Linli County\n临猗县=Linyi County\n临西县=Linxi County\n临邑县=Linyi County\n临颍县=Linying County\n丹东市=Dandong City\n丹凤县=Danfeng County\n丹寨县=Danzhai County\n丹巴县=Danba County\n丹徒区=Dantu District\n丹棱县=Danleng County\n丹江口市=Danjiangkou City\n丹阳市=Danyang City\n丽水市=Lishui City\n丽江市=Lijiang City\n乃东区=Naidong District\n义乌市=Yiwu City\n义县=Yi County\n义马市=Yima City\n乌兰县=Wulan County\n乌兰察布市=Ulanqab City\n乌兰浩特市=Wulanhaote City\n乌审旗=Wushen Banner\n乌尔禾区=Wu'erhe District\n乌当区=Wudang District\n乌海市=Wuhai City\n乌翠区=Wucui District\n乌达区=Wuda District\n乌鲁木齐县=Wulumuqi County\n乌鲁木齐市=Urumqi City\n乐亭县=Laoting County\n乐安县=Le'an County\n乐山市=Leshan City\n乐平市=Leping City\n乐昌市=Lechang City\n乐清市=Yueqing City\n乐至县=Lezhi County\n乐都区=Ledu District\n乐陵市=Leling City\n九原区=Jiuyuan District\n九台区=Jiutai District\n九寨沟县=Jiuzhaigou County\n九江市=Jiujiang City\n九龙县=Jiulong County\n九龙坡区=Jiulongpo District\n习水县=Xishui County\n乡城县=Xiangcheng County\n乡宁县=Xiangning County\n乳山市=Rushan City\n乳源瑶族自治县=Ruyuan Yao Autonomous County\n乾县=Qian County\n乾安县=Qian'an County\n二七区=Erqi District\n二连浩特市=Erlianhaote City\n二道区=Erdao District\n二道江区=Erdaojiang District\n于洪区=Yuhong District\n于都县=Yudou County\n云冈区=Yungang District\n云和县=Yunhe County\n云城区=Yuncheng District\n云安区=Yun'an District\n云岩区=Yunyan District\n云州区=Yunzhou District\n云梦县=Yunmeng County\n云浮市=Yunfu City\n云溪区=Yunxi District\n云阳县=Yunyang County\n云霄县=Yunxiao County\n云龙区=Yunlong District\n云龙县=Yunlong County\n互助土族自治县=Huzhu Tu Autonomous County\n五华区=Wuhua District\n五华县=Wuhua County\n五台县=Wutai County\n五大连池市=Wudalianchi City\n五寨县=Wuzhai County\n五峰土家族自治县=Wufeng Tujia Autonomous County\n五常市=Wuchang City\n五桂山街道=Wuguishan Subdistrict\n五河县=Wuhe County\n五莲县=Wulian County\n五通桥区=Wutongqiao District\n井冈山市=Jinggangshan City\n井研县=Jingyan County\n井陉县=Jingxing County\n井陉矿区=Jingxing Mining District\n亚东县=Yadong County\n交口县=Jiaokou County\n交城县=Jiaocheng County\n京口区=Jingkou District\n京山市=Jingshan City\n亭湖区=Tinghu District\n亳州市=Bozhou City\n什邡市=Shenfang City\n仁化县=Renhua County\n仁和区=Renhe District\n仁寿县=Renshou County\n仁布县=Renbu County\n仁怀市=Renhuai City\n介休市=Jiexiu City\n从化区=Conghua District\n从江县=Congjiang County\n仓山区=Cangshan District\n仙居县=Xianju County\n仙游县=Xianyou County\n代县=Dai County\n仪征市=Yizheng City\n仪陇县=Yilong County\n仲巴县=Zhongba County\n任丘市=Renqiu City\n任城区=Rencheng District\n任泽区=Renze District\n企石镇=Qishi Town\n伊宁县=Yining County\n伊宁市=Yining City\n伊川县=Yichuan County\n伊春市=Yichun City\n伊犁哈萨克自治州=Ili Kazakh Autonomous Prefecture\n伊美区=Yimei District\n伊通满族自治县=Yitong Manchu Autonomous County\n伊金霍洛旗=Yijinhuoluo Banner\n伍家岗区=Wujiagang District\n休宁县=Xiuning County\n会东县=Huidong County\n会同县=Huitong County\n会昌县=Huichang County\n会泽县=Huize County\n会理市=Huili City\n余姚市=Yuyao City\n余干县=Yugan County\n余庆县=Yuqing County\n余杭区=Yuhang District\n余江区=Yujiang District\n佛冈县=Fugang County\n佛坪县=Fuping County\n佛山市=Foshan City\n佳县=Jia County\n佳木斯市=Jiamusi City\n依兰县=Yilan County\n依安县=Yi'an County\n侯马市=Houma City\n保定市=Baoding City\n保康县=Baokang County\n保德县=Baode County\n保靖县=Baojing County\n信丰县=Xinfeng County\n信宜市=Xinyi City\n信州区=Xinzhou District\n信都区=Xindou District\n信阳市=Xinyang City\n修文县=Xiuwen County\n修武县=Xiuwu County\n修水县=Xiushui County\n偃师区=Yanshi District\n偏关县=Pianguan County\n儋州市=Danzhou City\n元宝区=Yuanbao District\n元宝山区=Yuanbaoshan District\n元氏县=Yuanshi County\n元江哈尼族彝族傣族自治县=Yuanjiang Hani Yi Dai Autonomous County\n元谋县=Yuanmou County\n光山县=Guangshan County\n光明区=Guangming District\n光泽县=Guangze County\n克东县=Kedong County\n克什克腾旗=Keshenketeng Banner\n克山县=Keshan County\n克拉玛依区=Kelamayi District\n克拉玛依市=Karamay City\n兖州区=Yanzhou District\n全南县=Quannan County\n全州县=Quanzhou County\n全椒县=Quanjiao County\n八公山区=Bagongshan District\n八宿县=Basu County\n公主岭市=Gongzhuling City\n公安县=Gong'an County\n六合区=Liuhe District\n六安市=Lu'an City\n兰山区=Lanshan District\n兰州市=Lanzhou City\n兰溪市=Lanxi City\n兰考县=Lankao County\n兰西县=Lanxi County\n兰陵县=Lanling County\n共和县=Gonghe County\n共青城市=Gongqingcheng City\n关岭布依族苗族自治县=Guanling Bouyei Miao Autonomous County\n兴业县=Xingye County\n兴化市=Xinghua City\n兴县=Xing County\n兴和县=Xinghe County\n兴国县=Xingguo County\n兴城市=Xingcheng City\n兴宁区=Xingning District\n兴宁市=Xingning City\n兴安区=Xing'an District\n兴安县=Xing'an County\n兴安盟=Hinggan League\n兴山区=Xingshan District\n兴山县=Xingshan County\n兴平市=Xingping City\n兴庆区=Xingqing District\n兴文县=Xingwen County\n兴海县=Xinghai County\n兴隆县=Xinglong County\n兴隆台区=Xinglongtai District\n冀州区=Jizhou District\n内丘县=Neiqiu County\n内乡县=Neixiang County\n内江市=Neijiang City\n内黄县=Neihuang County\n冕宁县=Mianning County\n农安县=Nong'an County\n冠县=Guan County\n冷水江市=Lengshuijiang City\n冷水滩区=Lengshuitan District\n准格尔旗=Zhunge'er Banner\n凉城县=Liangcheng County\n凉山彝族自治州=Liangshan Yi Autonomous Prefecture\n凉州区=Liangzhou District\n凌河区=Linghe District\n凌海市=Linghai City\n凌源市=Lingyuan City\n凤冈县=Fenggang County\n凤凰县=Fenghuang County\n凤县=Feng County\n凤台县=Fengtai County\n凤城市=Fengcheng City\n凤岗镇=Fenggang Town\n凤泉区=Fengquan District\n凤翔区=Fengxiang District\n凤阳县=Fengyang County\n凯里市=Kaili City\n分宜县=Fenyi County\n刚察县=Gangcha County\n利川市=Lichuan City\n利州区=Lizhou District\n利津县=Lijin County\n利辛县=Lixin County\n利通区=Litong District\n前进区=Qianjin District\n前郭尔罗斯蒙古族自治县=Qianguo'erluosi Mongol Autonomous County\n前锋区=Qianfeng District\n剑川县=Jianchuan County\n剑河县=Jianhe County\n剑灵游戏街景=Blade & Soul Game Street View\n剑阁县=Jiange County\n加查县=Jiacha County\n加格达奇区=Jiagedaqi District\n务川仡佬族苗族自治县=Wuchuan Gelao Miao Autonomous County\n勃利县=Boli County\n勉县=Mian County\n勐海县=Menghai County\n勐腊县=Mengla County\n包头市=Baotou City\n包河区=Baohe District\n化州市=Huazhou City\n化德县=Huade County\n化隆回族自治县=Hualong Hui Autonomous County\n北京市=Beijing City\n北仑区=Beilun District\n北关区=Beiguan District\n北安市=Bei'an City\n北屯市=Beitun City\n北川羌族自治县=Beichuan Qiang Autonomous County\n北戴河区=Beidaihe District\n北林区=Bei Forestry District\n北流市=Beiliu City\n北海市=Beihai City\n北碚区=Beibei District\n北票市=Beipiao City\n北辰区=Beichen District\n北镇市=Beizhen City\n十堰市=Shiyan City\n千山区=Qianshan District\n千阳县=Qianyang County\n华亭市=Huating City\n华坪县=Huaping County\n华宁县=Huaning County\n华安县=Hua'an County\n华容区=Huarong District\n华容县=Huarong County\n华州区=Huazhou District\n华蓥市=Huaying City\n华阴市=Huayin City\n华龙区=Hualong District\n卓资县=Zhuozi County\n单县=Dan County\n南丰县=Nanfeng County\n南乐县=Nanyue County\n南京市=Nanjing City\n南充市=Nanchong City\n南关区=Nanguan District\n南区街道=Nanqu Subdistrict\n南华县=Nanhua County\n南县=Nan County\n南召县=Nanzhao County\n南和区=Nanhe District\n南城县=Nancheng County\n南城街道=Nancheng Subdistrict\n南头镇=Nantou Town\n南宁市=Nanning City\n南安市=Nan'an City\n南宫市=Nangong City\n南山区=Nanshan District\n南岔县=Nancha County\n南岗区=Nangang District\n南岳区=Nanyue District\n南岸区=Nan'an District\n南川区=Nanchuan District\n南平市=Nanping City\n南康区=Nankang District\n南开区=Nankai District\n南昌县=Nanchang County\n南昌市=Nanchang City\n南明区=Nanming District\n南朗街道=Nanlang Subdistrict\n南木林县=Nanmulin County\n南沙区=Nansha District\n南浔区=Nanxun District\n南海区=Nanhai District\n南涧彝族自治县=Nanjian Yi Autonomous County\n南湖区=Nanhu District\n南溪区=Nanxi District\n南漳县=Nanzhang County\n南澳县=Nan'ao County\n南皮县=Nanpi County\n南票区=Nanpiao District\n南芬区=Nanfen District\n南谯区=Nanqiao District\n南通市=Nantong City\n南郑区=Nanzheng District\n南部县=Nanbu County\n南阳市=Nanyang City\n南陵县=Nanling County\n南雄市=Nanxiong City\n南靖县=Nanjing County\n博兴县=Boxing County\n博山区=Boshan District\n博望区=Bowang District\n博湖县=Bohu County\n博爱县=Bo'ai County\n博白县=Bobai County\n博罗县=Boluo County\n博野县=Boye County\n卡若区=Karuo District\n卢氏县=Lushi County\n卢龙县=Lulong County\n卧龙区=Wolong District\n卫东区=Weidong District\n卫滨区=Weibin District\n卫辉市=Weihui City\n印江土家族苗族自治县=Yinjiang Tujia Miao Autonomous County\n即墨区=Jimo District\n历下区=Lixia District\n历城区=Licheng District\n厚街镇=Houjie Town\n原州区=Yuanzhou District\n原平市=Yuanping City\n原阳县=Yuanyang County\n厦门市=Xiamen City\n友好区=Youhao District\n友谊县=Youyi County\n双台子区=Shuangtaizi District\n双城区=Shuangcheng District\n双塔区=Shuangta District\n双峰县=Shuangfeng County\n双柏县=Shuangbai County\n双桥区=Shuangqiao District\n双流区=Shuangliu District\n双湖县=Shuanghu County\n双滦区=Shuangluan District\n双牌县=Shuangpai County\n双辽市=Shuangliao City\n双阳区=Shuangyang District\n双鸭山市=Shuangyashan City\n叙州区=Xuzhou District\n叙永县=Xuyong County\n叠彩区=Diecai District\n古丈县=Guzhang County\n古交市=Gujiao City\n古冶区=Guye District\n古县=Gu County\n古城区=Gucheng District\n古塔区=Guta District\n古浪县=Gulang County\n古田县=Gutian County\n古蔺县=Gulin County\n古镇镇=Guzhen Town\n句容市=Jurong City\n召陵区=Zhaoling District\n台儿庄区=Tai'erzhuang District\n台前县=Taiqian County\n台安县=Tai'an County\n台山市=Taishan City\n台州市=Taizhou City\n台江区=Taijiang District\n台江县=Taijiang County\n右玉县=Youyu County\n叶县=Ye County\n叶集区=Yeji District\n合川区=Hechuan District\n合江县=Hejiang County\n合浦县=Hepu County\n合肥市=Hefei City\n合阳县=Heyang County\n吉县=Ji County\n吉安县=Ji'an County\n吉安市=Ji'an City\n吉州区=Jizhou District\n吉木乃县=Jimunai County\n吉木萨尔县=Jimusa'er County\n吉林市=Jilin City\n吉水县=Jishui County\n吉阳区=Jiyang District\n吉隆县=Jilong County\n吉首市=Jishou City\n同安区=Tong'an District\n同德县=Tongde County\n同心县=Tongxin County\n同江市=Tongjiang City\n名山区=Mingshan District\n吐鲁番市=Turpan City\n向阳区=Xiangyang District\n吕梁市=Luliang City\n君山区=Junshan District\n含山县=Hanshan County\n启东市=Qidong City\n吴中区=Wuzhong District\n吴兴区=Wuxing District\n吴堡县=Wubu County\n吴川市=Wuchuan City\n吴忠市=Wuzhong City\n吴桥县=Wuqiao County\n吴江区=Wujiang District\n吴起县=Wuqi County\n呈贡区=Chenggong District\n周口市=Zhoukou City\n周宁县=Zhouning County\n周村区=Zhoucun District\n周至县=Zhouzhi County\n呼伦贝尔市=Hulunbuir City\n呼兰区=Hulan District\n呼和浩特市=Hohhot City\n呼图壁县=Hutubi County\n呼玛县=Huma County\n和县=He County\n和平区=Heping District\n和平县=Heping County\n和林格尔县=Helinge'er County\n和硕县=Heshuo County\n和静县=Hejing County\n和顺县=Heshun County\n和龙市=Helong City\n咸丰县=Xianfeng County\n咸宁市=Xianning City\n咸安区=Xian'an District\n咸阳市=Xianyang City\n哈尔滨市=Ha'erbin City\n哈巴河县=Habahe County\n响水县=Xiangshui County\n唐县=Tang County\n唐山市=Tangshan City\n唐河县=Tanghe County\n商丘市=Shangqiu City\n商南县=Shangnan County\n商城县=Shangcheng County\n商州区=Shangzhou District\n商水县=Shangshui County\n商河县=Shanghe County\n商洛市=Shangluo City\n商都县=Shangdou County\n喀喇沁左翼蒙古族自治县=Kalaqinzuoyi Mongol Autonomous County\n喀喇沁旗=Kalaqin Banner\n喜德县=Xide County\n嘉兴市=Jiaxing City\n嘉善县=Jiashan County\n嘉定区=Jiading District\n嘉峪关市=Jiayuguan City\n嘉祥县=Jiaxiang County\n嘉荫县=Jiayin County\n嘉陵区=Jialing District\n嘉鱼县=Jiayu County\n嘉黎县=Jiali County\n噶尔县=Ga'er County\n囊谦县=Nangqian County\n四会市=Sihui City\n四子王旗=Siziwang Banner\n四平市=Siping City\n四方台区=Sifangtai District\n回民区=Huimin District\n团风县=Tuanfeng County\n围场满族蒙古族自治县=Weichangmanzu Mongol Autonomous County\n固原市=Guyuan City\n固始县=Gushi County\n固安县=Gu'an County\n固镇县=Guzhen County\n固阳县=Guyang County\n图们市=Tumen City\n土默特右旗=Tumoteyou Banner\n土默特左旗=Tumotezuo Banner\n坊子区=Fangzi District\n坡头区=Potou District\n坦洲镇=Tanzhou Town\n坪山区=Pingshan District\n垣曲县=Yuanqu County\n垦利区=Kenli District\n垫江县=Dianjiang County\n埇桥区=Yongqiao District\n城东区=Chengdong District\n城中区=Chengzhong District\n城关区=Chengguan District\n城北区=Chengbei District\n城区=Cheng District\n城厢区=Chengxiang District\n城口县=Chengkou County\n城固县=Chenggu County\n城子河区=Chengzihe District\n城西区=Chengxi District\n城阳区=Chengyang District\n堆龙德庆区=Duilongdeqing District\n塔河县=Tahe County\n塘厦镇=Tangsha Town\n增城区=Zengcheng District\n墨竹工卡县=Mozhugongka County\n墨脱县=Motuo County\n壤塘县=Rangtang County\n壶关县=Huguan County\n复兴区=Fuxing District\n夏县=Xia County\n夏津县=Xiajin County\n夏邑县=Xiayi County\n多伦县=Duolun County\n大东区=Dadong District\n大丰区=Dafeng District\n大余县=Dayu County\n大关县=Daguan County\n大兴区=Daxing District\n大兴安岭地区=Daxing'anling Prefecture\n大冶市=Daye City\n大厂回族自治县=Dachang Hui Autonomous County\n大同区=Datong District\n大同市=Datong City\n大名县=Daming County\n大城县=Dacheng County\n大埔县=Dabu County\n大姚县=Dayao County\n大宁县=Daning County\n大安区=Da'an District\n大安市=Da'an City\n大岭山镇=Dalingshan Town\n大庆市=Daqing City\n大悟县=Dawu County\n大方县=Dafang County\n大朗镇=Dalang Town\n大武口区=Dawukou District\n大洼区=Dawa District\n大涌镇=Dayong Town\n大渡口区=Dadukou District\n大理市=Dali City\n大理白族自治州=Dali Bai Autonomous Prefecture\n大田县=Datian County\n大石桥市=Dashiqiao City\n大竹县=Dazhu County\n大箐山县=Daqingshan County\n大英县=Daying County\n大荔县=Dali County\n大观区=Daguan District\n大足区=Dazu District\n大连市=Dalian City\n大通区=Datong District\n大通回族土族自治县=Datong Hui Tu Autonomous County\n大邑县=Dayi County\n天元区=Tianyuan District\n天全县=Tianquan County\n天台县=Tiantai County\n天宁区=Tianning District\n天山区=Tianshan District\n天峻县=Tianjun County\n天心区=Tianxin District\n天柱县=Tianzhu County\n天桥区=Tianqiao District\n天水市=Tianshui City\n天河区=Tianhe District\n天津市=Tianjin City\n天涯区=Tianya District\n天祝藏族自治县=Tianzhu Tibetan Autonomous County\n天镇县=Tianzhen County\n天长市=Tianzhang City\n太仆寺旗=Taipusi Banner\n太仓市=Taicang City\n太原市=Taiyuan City\n太和区=Taihe District\n太和县=Taihe County\n太子河区=Taizihe District\n太平区=Taiping District\n太康县=Taikang County\n太湖县=Taihu County\n太白县=Taibai County\n太谷区=Taigu District\n头屯河区=Toutunhe District\n夷陵区=Yiling District\n夹江县=Jiajiang County\n奇台县=Qitai County\n奈曼旗=Naiman Banner\n奉化区=Fenghua District\n奉新县=Fengxin County\n奉节县=Fengjie County\n奉贤区=Fengxian District\n奎屯市=Kuitun City\n奎文区=Kuiwen District\n如东县=Rudong County\n如皋市=Rugao City\n始兴县=Shixing County\n姑苏区=Gusu District\n姚安县=Yao'an County\n姜堰区=Jiangyan District\n威信县=Weixin County\n威县=Wei County\n威宁彝族回族苗族自治县=Weiningyizu Hui Miao Autonomous County\n威海市=Weihai City\n威远县=Weiyuan County\n娄底市=Loudi City\n娄星区=Louxing District\n娄烦县=Loufan County\n婺城区=Wucheng District\n婺源县=Wuyuan County\n嫩江市=Nenjiang City\n子洲县=Zizhou County\n子长市=Zizhang City\n孙吴县=Sunwu County\n孝义市=Xiaoyi City\n孝南区=Xiaonan District\n孝感市=Xiaogan City\n孝昌县=Xiaochang County\n孟州市=Mengzhou City\n孟村回族自治县=Mengcun Hui Autonomous County\n孟津区=Mengjin District\n宁乡市=Ningxiang City\n宁化县=Ninghua County\n宁南县=Ningnan County\n宁国市=Ningguo City\n宁城县=Ningcheng County\n宁安市=Ning'an City\n宁强县=Ningqiang County\n宁德市=Ningde City\n宁晋县=Ningjin County\n宁武县=Ningwu County\n宁江区=Ningjiang District\n宁河区=Ninghe District\n宁波市=Ningbo City\n宁津县=Ningjin County\n宁海县=Ninghai County\n宁蒗彝族自治县=Ninglang Yi Autonomous County\n宁远县=Ningyuan County\n宁都县=Ningdou County\n宁阳县=Ningyang County\n宁陕县=Ningshan County\n宁陵县=Ningling County\n安丘市=Anqiu City\n安义县=Anyi County\n安乡县=Anxiang County\n安化县=Anhua County\n安吉县=Anji County\n安国市=Anguo City\n安图县=Antu County\n安塞区=Ansai District\n安多县=Anduo County\n安宁区=Anning District\n安宁市=Anning City\n安定区=Anding District\n安居区=Anju District\n安岳县=Anyue County\n安州区=Anzhou District\n安平县=Anping County\n安庆市=Anqing City\n安康市=Ankang City\n安新县=Anxin County\n安次区=Anci District\n安泽县=Anze County\n安溪县=Anxi County\n安福县=Anfu County\n安达市=Anda City\n安远县=Anyuan County\n安阳县=Anyang County\n安阳市=Anyang City\n安陆市=Anlu City\n安顺市=Anshun City\n宏伟区=Hongwei District\n官渡区=Guandu District\n定兴县=Dingxing County\n定南县=Dingnan County\n定州市=Dingzhou City\n定日县=Dingri County\n定海区=Dinghai District\n定结县=Dingjie County\n定襄县=Dingxiang County\n定西市=Dingxi City\n定边县=Dingbian County\n定远县=Dingyuan County\n定陶区=Dingtao District\n宛城区=Wancheng District\n宜丰县=Yifeng County\n宜兴市=Yixing City\n宜城市=Yicheng City\n宜宾市=Yibin City\n宜川县=Yichuan County\n宜昌市=Yichang City\n宜春市=Yichun City\n宜秀区=Yixiu District\n宜良县=Yiliang County\n宜都市=Yidou City\n宜阳县=Yiyang County\n宜黄县=Yihuang County\n宝丰县=Baofeng County\n宝兴县=Baoxing County\n宝坻区=Baodi District\n宝塔区=Baota District\n宝安区=Bao'an District\n宝山区=Baoshan District\n宝应县=Baoying County\n宝清县=Baoqing County\n宝鸡市=Baoji City\n宣化区=Xuanhua District\n宣城市=Xuancheng City\n宣威市=Xuanwei City\n宣州区=Xuanzhou District\n宣恩县=Xuan'en County\n宣汉县=Xuanhan County\n容县=Rong County\n容城县=Rongcheng County\n宽城区=Kuancheng District\n宽城满族自治县=Kuancheng Manchu Autonomous County\n宽甸满族自治县=Kuandian Manchu Autonomous County\n宾县=Bin County\n宾川县=Binchuan County\n宾阳县=Binyang County\n宿城区=Sucheng District\n宿州市=Suzhou City\n宿松县=Susong County\n宿豫区=Suyu District\n宿迁市=Suqian City\n密云区=Miyun District\n密山市=Mishan City\n富县=Fu County\n富宁县=Funing County\n富平县=Fuping County\n富拉尔基区=Fula'erji District\n富民县=Fumin County\n富源县=Fuyuan County\n富蕴县=Fuyun County\n富裕县=Fuyu County\n富锦市=Fujin City\n富阳区=Fuyang District\n富顺县=Fushun County\n寒亭区=Hanting District\n察哈尔右翼中旗=Chaha'eryouyizhong Banner\n察哈尔右翼前旗=Chaha'eryouyiqian Banner\n察哈尔右翼后旗=Chaha'eryouyihou Banner\n察布查尔锡伯自治县=Chabucha'erxibo Autonomous County\n察隅县=Chayu County\n察雅县=Chaya County\n寮步镇=Liaobu Town\n寻乌县=Xunwu County\n寻甸回族彝族自治县=Xundian Hui Yi Autonomous County\n寿光市=Shouguang City\n寿县=Shou County\n寿宁县=Shouning County\n寿阳县=Shouyang County\n封丘县=Fengqiu County\n封开县=Fengkai County\n射洪市=Shehong City\n射阳县=Sheyang County\n将乐县=Jiangle County\n尉氏县=Weishi County\n尉犁县=Yuli County\n小店区=Xiaodian District\n小榄镇=Xiaolan Town\n小金县=Xiaojin County\n尖山区=Jianshan District\n尖草坪区=Jiancaoping District\n尚义县=Shangyi County\n尚志市=Shangzhi City\n尤溪县=Youxi County\n尧都区=Yaodou District\n尼勒克县=Nileike County\n尼木县=Nimu County\n尼玛县=Nima County\n屏南县=Pingnan County\n屏山县=Pingshan County\n屯溪区=Tunxi District\n屯留区=Tunliu District\n山丹县=Shandan County\n山亭区=Shanting District\n山南市=Shannan City\n山城区=Shancheng District\n山海关区=Shanhaiguan District\n山阳区=Shanyang District\n山阳县=Shanyang County\n山阴县=Shanyin County\n岐山县=Qishan County\n岑巩县=Cengong County\n岗巴县=Gangba County\n岚县=Lan County\n岚山区=Lanshan District\n岚皋县=Langao County\n岢岚县=Kelan County\n岫岩满族自治县=Xiuyan Manchu Autonomous County\n岭东区=Lingdong District\n岱山县=Daishan County\n岱岳区=Daiyue District\n岳塘区=Yuetang District\n岳池县=Yuechi County\n岳西县=Yuexi County\n岳阳县=Yueyang County\n岳阳市=Yueyang City\n岳阳楼区=Yueyanglou District\n岳麓区=Yuelu District\n岷县=Min County\n峄城区=Yicheng District\n峡江县=Xiajiang County\n峨山彝族自治县=Eshan Yi Autonomous County\n峨眉山市=Emeishan City\n峨边彝族自治县=Ebian Yi Autonomous County\n峰峰矿区=Fengfeng Mining District\n崂山区=Laoshan District\n崆峒区=Kongdong District\n崇义县=Chongyi County\n崇仁县=Chongren County\n崇信县=Chongxin County\n崇川区=Chongchuan District\n崇州市=Chongzhou City\n崇明区=Chongming District\n崇礼区=Chongli District\n崇阳县=Chongyang County\n崖州区=Yazhou District\n嵊州市=Shengzhou City\n嵊泗县=Shengsi County\n嵩县=Song County\n嵩明县=Songming County\n巍山彝族回族自治县=Weishanyizu Hui Autonomous County\n川汇区=Chuanhui District\n巢湖市=Chaohu City\n工农区=Gongnong District\n工布江达县=Gongbujiangda County\n左云县=Zuoyun County\n左权县=Zuoquan County\n左贡县=Zuogong County\n巧家县=Qiaojia County\n巨野县=Juye County\n巨鹿县=Julu County\n巩义市=Gongyi City\n巩留县=Gongliu County\n巫山县=Wushan County\n巫溪县=Wuxi County\n巴东县=Badong County\n巴南区=Banan District\n巴塘县=Batang County\n巴宜区=Bayi District\n巴彦县=Bayan County\n巴林右旗=Balinyou Banner\n巴林左旗=Balinzuo Banner\n巴青县=Baqing County\n巴音郭楞蒙古自治州=Bayingolin Mongol Autonomous Prefecture\n市中区=Shizhong District\n市北区=Shibei District\n市南区=Shinan District\n布尔津县=Bu'erjin County\n布拖县=Butuo County\n师宗县=Shizong County\n常宁市=Changning City\n常山县=Changshan County\n常州市=Changzhou City\n常平镇=Changping Town\n常德市=Changde City\n常熟市=Changshu City\n平乐县=Pingle County\n平乡县=Pingxiang County\n平凉市=Pingliang City\n平利县=Pingli County\n平南县=Pingnan County\n平原县=Pingyuan County\n平和县=Pinghe County\n平坝区=Pingba District\n平城区=Pingcheng District\n平塘县=Pingtang County\n平安区=Ping'an District\n平定县=Pingding County\n平山区=Pingshan District\n平山县=Pingshan County\n平度市=Pingdu City\n平房区=Pingfang District\n平桥区=Pingqiao District\n平武县=Pingwu County\n平江县=Pingjiang County\n平泉市=Pingquan City\n平湖市=Pinghu City\n平潭县=Pingtan County\n平罗县=Pingluo County\n平舆县=Pingyu County\n平谷区=Pinggu District\n平远县=Pingyuan County\n平遥县=Pingyao County\n平邑县=Pingyi County\n平阳县=Pingyang County\n平阴县=Pingyin County\n平陆县=Pinglu County\n平顶山市=Pingdingshan City\n平顺县=Pingshun County\n平鲁区=Pinglu District\n广丰区=Guangfeng District\n广信区=Guangxin District\n广元市=Guangyuan City\n广南县=Guangnan County\n广宁县=Guangning County\n广安区=Guang'an District\n广安市=Guang'an City\n广宗县=Guangzong County\n广州市=Guangzhou City\n广平县=Guangping County\n广德市=Guangde City\n广昌县=Guangchang County\n广水市=Guangshui City\n广汉市=Guanghan City\n广灵县=Guangling County\n广阳区=Guangyang District\n广陵区=Guangling District\n广饶县=Guangrao County\n庄河市=Zhuanghe City\n庄浪县=Zhuanglang County\n庆云县=Qingyun County\n庆元县=Qingyuan County\n庆安县=Qing'an County\n庐山市=Lushan City\n庐江县=Lujiang County\n庐阳区=Luyang District\n库伦旗=Kulun Banner\n库尔勒市=Ku'erlei City\n应县=Ying County\n应城市=Yingcheng City\n府谷县=Fugu County\n康保县=Kangbao County\n康定市=Kangding City\n康巴什区=Kangbashen District\n康平县=Kangping County\n康马县=Kangma County\n廉江市=Lianjiang City\n廊坊市=Langfang City\n延吉市=Yanji City\n延安市=Yan'an City\n延寿县=Yanshou County\n延川县=Yanchuan County\n延平区=Yanping District\n延庆区=Yanqing District\n延津县=Yanjin County\n延边朝鲜族自治州=Yanbian Korean Autonomous Prefecture\n延长县=Yanchang County\n建华区=Jianhua District\n建始县=Jianshi County\n建宁县=Jianning County\n建安区=Jian'an District\n建平县=Jianping County\n建德市=Jiande City\n建昌县=Jianchang County\n建湖县=Jianhu County\n建瓯市=Jian'ou City\n建邺区=Jianye District\n建阳区=Jianyang District\n开化县=Kaihua County\n开原市=Kaiyuan City\n开封市=Kaifeng City\n开州区=Kaizhou District\n开平区=Kaiping District\n开平市=Kaiping City\n开江县=Kaijiang County\n开福区=Kaifu District\n开阳县=Kaiyang County\n开鲁县=Kailu County\n弋江区=Yijiang District\n弋阳县=Yiyang County\n弓长岭区=Gongzhangling District\n张北县=Zhangbei County\n张家口市=Zhangjiakou City\n张家川回族自治县=Zhangjiachuan Hui Autonomous County\n张家港市=Zhangjiagang City\n张家界市=Zhangjiajie City\n张店区=Zhangdian District\n张掖市=Zhangye City\n张湾区=Zhangwan District\n弥渡县=Midu County\n当涂县=Dangtu County\n当阳市=Dangyang City\n当雄县=Dangxiong County\n彝良县=Yiliang County\n彬州市=Binzhou City\n彭山区=Pengshan District\n彭州市=Pengzhou City\n彭水苗族土家族自治县=Pengshuimiaozu Tujia Autonomous County\n彭泽县=Pengze County\n彭阳县=Pengyang County\n彰武县=Zhangwu County\n徐州市=Xuzhou City\n徐水区=Xushui District\n徐汇区=Xuhui District\n徐闻县=Xuwen County\n得荣县=Derong County\n循化撒拉族自治县=Xunhua Salar Autonomous County\n微山县=Weishan County\n德令哈市=Delingha City\n德兴市=Dexing City\n德化县=Dehua County\n德城区=Decheng District\n德安县=De'an County\n德州市=Dezhou City\n德庆县=Deqing County\n德惠市=Dehui City\n德昌县=Dechang County\n德格县=Dege County\n德江县=Dejiang County\n德清县=Deqing County\n德钦县=Deqin County\n德阳市=Deyang City\n徽州区=Huizhou District\n志丹县=Zhidan County\n忠县=Zhong County\n忻州市=Xinzhou City\n忻府区=Xinfu District\n怀仁市=Huairen City\n怀化市=Huaihua City\n怀宁县=Huaining County\n怀安县=Huai'an County\n怀来县=Huailai County\n怀柔区=Huairou District\n怀远县=Huaiyuan County\n怀集县=Huaiji County\n思南县=Sinan County\n思明区=Siming District\n恒山区=Hengshan District\n恩平市=Enping City\n恩施土家族苗族自治州=Enshi Tujia Miao Autonomous Prefecture\n恩施市=Enshi City\n恭城瑶族自治县=Gongcheng Yao Autonomous County\n息县=Xi County\n息烽县=Xifeng County\n惠东县=Huidong County\n惠农区=Huinong District\n惠城区=Huicheng District\n惠安县=Hui'an County\n惠山区=Huishan District\n惠州市=Huizhou City\n惠来县=Huilai County\n惠民县=Huimin County\n惠水县=Huishui County\n惠济区=Huiji District\n惠阳区=Huiyang District\n慈利县=Cili County\n慈溪市=Cixi City\n成华区=Chenghua District\n成安县=Cheng'an County\n成武县=Chengwu County\n成都市=Chengdu City\n房县=Fang County\n房山区=Fangshan District\n扎兰屯市=Zhalantun City\n扎囊县=Zhanang County\n扎赉特旗=Zhalaite Banner\n扎赉诺尔区=Zhalainuo'er District\n扎鲁特旗=Zhalute Banner\n托克托县=Tuoketuo County\n托克逊县=Tuokexun County\n扬中市=Yangzhong City\n扬州市=Yangzhou City\n扶余市=Fuyu City\n扶沟县=Fugou County\n扶风县=Fufeng County\n承德县=Chengde County\n承德市=Chengde City\n抚宁区=Funing District\n抚州市=Fuzhou City\n抚松县=Fusong County\n抚远市=Fuyuan City\n抚顺县=Fushun County\n抚顺市=Fushun City\n拉孜县=Lazi County\n拉萨市=Lhasa City\n招远市=Zhaoyuan City\n拜泉县=Baiquan County\n拱墅区=Gongshu District\n振兴区=Zhenxing District\n振安区=Zhen'an District\n掇刀区=Duodao District\n措勤县=Cuoqin County\n措美县=Cuomei County\n揭东区=Jiedong District\n揭西县=Jiexi County\n揭阳市=Jieyang City\n播州区=Bozhou District\n攀枝花市=Panzhihua City\n攸县=You County\n改则县=Gaize County\n政和县=Zhenghe County\n故城县=Gucheng County\n敖汉旗=Aohan Banner\n敦化市=Dunhua City\n敦煌市=Dunhuang City\n文圣区=Wensheng District\n文安县=Wen'an County\n文山壮族苗族自治州=Wenshan Zhuang Miao Autonomous Prefecture\n文山市=Wenshan City\n文峰区=Wenfeng District\n文成县=Wencheng County\n文水县=Wenshui County\n文登区=Wendeng District\n斗门区=Doumen District\n新丰县=Xinfeng County\n新乐市=Xinle City\n新乡县=Xinxiang County\n新乡市=Xinxiang City\n新会区=Xinhui District\n新余市=Xinyu City\n新兴区=Xinxing District\n新兴县=Xinxing County\n新化县=Xinhua County\n新北区=Xinbei District\n新华区=Xinhua District\n新县=Xin County\n新吴区=Xinwu District\n新城区=Xincheng District\n新安县=Xin'an County\n新宾满族自治县=Xinbin Manchu Autonomous County\n新密市=Xinmi City\n新巴尔虎右旗=Xinba'erhuyou Banner\n新巴尔虎左旗=Xinba'erhuzuo Banner\n新市区=Xinshi District\n新干县=Xingan County\n新平彝族傣族自治县=Xinping Yi Dai Autonomous County\n新建区=Xinjian District\n新抚区=Xinfu District\n新昌县=Xinchang County\n新晃侗族自治县=Xinhuang Dong Autonomous County\n新民市=Xinmin City\n新沂市=Xinyi City\n新河县=Xinhe County\n新泰市=Xintai City\n新津区=Xinjin District\n新洲区=Xinzhou District\n新源县=Xinyuan County\n新田县=Xintian County\n新绛县=Xinjiang County\n新罗区=Xinluo District\n新荣区=Xinrong District\n新蔡县=Xincai County\n新邱区=Xinqiu District\n新郑市=Xinzheng City\n新都区=Xindou District\n新野县=Xinye County\n新龙县=Xinlong County\n方城县=Fangcheng County\n方山县=Fangshan County\n方正县=Fangzheng County\n施秉县=Shibing County\n旅顺口区=Lushunkou District\n旌德县=Jingde County\n旌阳区=Jingyang District\n无为市=Wuwei City\n无极县=Wuji County\n无棣县=Wudi County\n无锡市=Wuxi City\n日喀则市=Xigaze City\n日土县=Ritu County\n日照市=Rizhao City\n旬邑县=Xunyi County\n旬阳市=Xunyang City\n旺苍县=Wangcang County\n昂仁县=Angren County\n昂昂溪区=Ang'angxi District\n昆山市=Kunshan City\n昆明市=Kunming City\n昆都仑区=Kundoulun District\n昌乐县=Changle County\n昌吉回族自治州=Changji Hui Autonomous Prefecture\n昌吉市=Changji City\n昌图县=Changtu County\n昌平区=Changping District\n昌江区=Changjiang District\n昌邑区=Changyi District\n昌邑市=Changyi City\n昌都市=Qamdo City\n昌黎县=Changli County\n明光市=Mingguang City\n明山区=Mingshan District\n明水县=Mingshui County\n明溪县=Mingxi County\n易县=Yi County\n易门县=Yimen County\n昔阳县=Xiyang County\n昭化区=Zhaohua District\n昭苏县=Zhaosu County\n昭觉县=Zhaojue County\n昭通市=Zhaotong City\n昭阳区=Zhaoyang District\n晋中市=Jinzhong City\n晋城市=Jincheng City\n晋宁区=Jinning District\n晋安区=Jin'an District\n晋州市=Jinzhou City\n晋江市=Jinjiang City\n晋源区=Jinyuan District\n普兰县=Pulan County\n普兰店区=Pulandian District\n普宁市=Puning City\n普定县=Puding County\n普格县=Puge County\n普陀区=Putuo District\n景县=Jing County\n景宁畲族自治县=Jingning She Autonomous County\n景德镇市=Jingdezhen City\n景洪市=Jinghong City\n曲周县=Quzhou County\n曲松县=Qusong County\n曲水县=Qushui County\n曲江区=Qujiang District\n曲沃县=Quwo County\n曲阜市=Qufu City\n曲阳县=Quyang County\n曲靖市=Qujing City\n曲麻莱县=Qumalai County\n曹县=Cao County\n曹妃甸区=Caofeidian District\n曾都区=Cengdou District\n月湖区=Yuehu District\n朔城区=Shuocheng District\n朔州市=Shuozhou City\n朗县=Lang County\n望城区=Wangcheng District\n望奎县=Wangkui County\n望江县=Wangjiang County\n望牛墩镇=Wangniudun Town\n望花区=Wanghua District\n望都县=Wangdou County\n朝天区=Chaotian District\n朝阳区=Zhaoyang District\n朝阳县=Zhaoyang County\n朝阳市=Zhaoyang City\n木兰县=Mulan County\n木垒哈萨克自治县=Muleihasake Autonomous County\n木里藏族自治县=Muli Tibetan Autonomous County\n未央区=Weiyang District\n本溪市=Benxi City\n本溪满族自治县=Benxi Manchu Autonomous County\n札达县=Zhada County\n杂多县=Zaduo County\n李沧区=Licang District\n杏花岭区=Xinghualing District\n杜尔伯特蒙古族自治县=Du'erbote Mongol Autonomous County\n杜集区=Duji District\n杞县=Qi County\n来凤县=Laifeng County\n来安县=Lai'an County\n杨浦区=Yangpu District\n杨陵区=Yangling District\n杭州市=Hangzhou City\n杭锦旗=Hangjin Banner\n松北区=Songbei District\n松原市=Songyuan City\n松山区=Songshan District\n松山湖园区=Songshanhuyuan District\n松桃苗族自治县=Songtao Miao Autonomous County\n松江区=Songjiang District\n松溪县=Songxi County\n松滋市=Songzi City\n松潘县=Songpan County\n松阳县=Songyang County\n板芙镇=Banfu Town\n林口县=Linkou County\n林周县=Linzhou County\n林州市=Linzhou City\n林甸县=Lindian County\n林芝市=Nyingchi City\n林西县=Linxi County\n枝江市=Zhijiang City\n枣庄市=Zaozhuang City\n枣强县=Zaoqiang County\n枣阳市=Zaoyang City\n柏乡县=Baixiang County\n柘城县=Zhecheng County\n柘荣县=Zherong County\n柞水县=Zhashui County\n柯城区=Kecheng District\n柯桥区=Keqiao District\n柳北区=Liubei District\n柳南区=Liunan District\n柳城县=Liucheng County\n柳州市=Liuzhou City\n柳林县=Liulin County\n柳江区=Liujiang District\n柳河县=Liuhe County\n柴桑区=Chaisang District\n栖霞区=Qixia District\n栖霞市=Qixia City\n株洲市=Zhuzhou City\n根河市=Genhe City\n格尔木市=Ge'ermu City\n栾城区=Luancheng District\n栾川县=Luanchuan County\n桂平市=Guiping City\n桂林市=Guilin City\n桃城区=Taocheng District\n桃山区=Taoshan District\n桃江县=Taojiang County\n桃源县=Taoyuan County\n桐乡市=Tongxiang City\n桐城市=Tongcheng City\n桐庐县=Tonglu County\n桐柏县=Tongbai County\n桐梓县=Tongzi County\n桑日县=Sangri County\n桑植县=Sangzhi County\n桑珠孜区=Sangzhuzi District\n桓仁满族自治县=Huanren Manchu Autonomous County\n桓台县=Huantai County\n桥东区=Qiaodong District\n桥头镇=Qiaotou Town\n桥西区=Qiaoxi District\n桦南县=Huanan County\n桦川县=Huachuan County\n桦甸市=Huadian City\n梁园区=Liangyuan District\n梁子湖区=Liangzihu District\n梁山县=Liangshan County\n梁平区=Liangping District\n梁溪区=Liangxi District\n梅县区=Meixian District\n梅州市=Meizhou City\n梅江区=Meijiang District\n梅河口市=Meihekou City\n梅里斯达斡尔族区=Meilisi Daur District\n梓潼县=Zitong County\n梨树区=Lishu District\n梨树县=Lishu County\n椒江区=Jiaojiang District\n楚雄市=Chuxiong City\n楚雄彝族自治州=Chuxiong Yi Autonomous Prefecture\n榆中县=Yuzhong County\n榆林市=Yulin City\n榆树市=Yushu City\n榆次区=Yuci District\n榆社县=Yushe County\n榆阳区=Yuyang District\n榕城区=Rongcheng District\n榕江县=Rongjiang County\n槐荫区=Huaiyin District\n樊城区=Fancheng District\n樟木头镇=Zhangmutou Town\n樟树市=Zhangshu City\n横山区=Hengshan District\n横峰县=Hengfeng County\n横州市=Hengzhou City\n横栏镇=Henglan Town\n横沥镇=Hengli Town\n歙县=She County\n正安县=Zheng'an County\n正定县=Zhengding County\n正蓝旗=Zhenglan Banner\n正镶白旗=Zhengxiangbai Banner\n正阳县=Zhengyang County\n武义县=Wuyi County\n武乡县=Wuxiang County\n武侯区=Wuhou District\n武功县=Wugong County\n武城县=Wucheng County\n武夷山市=Wuyishan City\n武威市=Wuwei City\n武宁县=Wuning County\n武安市=Wu'an City\n武定县=Wuding County\n武山县=Wushan County\n武川县=Wuchuan County\n武平县=Wuping County\n武强县=Wuqiang County\n武昌区=Wuchang District\n武汉市=Wuhan City\n武江区=Wujiang District\n武清区=Wuqing District\n武穴市=Wuxue City\n武胜县=Wusheng County\n武进区=Wujin District\n武邑县=Wuyi County\n武陟县=Wuzhi County\n武陵区=Wuling District\n武陵源区=Wulingyuan District\n武隆区=Wulong District\n武鸣区=Wuming District\n殷都区=Yindou District\n比如县=Biru County\n毕节市=Bijie City\n民乐县=Minyue County\n民众街道=Minzhong Subdistrict\n民勤县=Minqin County\n民和回族土族自治县=Minhe Hui Tu Autonomous County\n民权县=Minquan County\n水富市=Shuifu City\n水磨沟区=Shuimogou District\n永丰县=Yongfeng County\n永仁县=Yongren County\n永修县=Yongxiu County\n永吉县=Yongji County\n永和县=Yonghe County\n永善县=Yongshan County\n永嘉县=Yongjia County\n永城市=Yongcheng City\n永宁县=Yongning County\n永安市=Yong'an City\n永定区=Yongding District\n永寿县=Yongshou County\n永川区=Yongchuan District\n永州市=Yongzhou City\n永平县=Yongping County\n永年区=Yongnian District\n永康市=Yongkang City\n永新县=Yongxin County\n永昌县=Yongchang County\n永春县=Yongchun County\n永泰县=Yongtai County\n永济市=Yongji City\n永清县=Yongqing County\n永登县=Yongdeng County\n永福县=Yongfu County\n永胜县=Yongsheng County\n永顺县=Yongshun County\n汇川区=Huichuan District\n汉中市=Hanzhong City\n汉南区=Hannan District\n汉台区=Hantai District\n汉寿县=Hanshou County\n汉川市=Hanchuan City\n汉源县=Hanyuan County\n汉滨区=Hanbin District\n汉阳区=Hanyang District\n汉阴县=Hanyin County\n汕头市=Shantou City\n汕尾市=Shanwei City\n汝南县=Runan County\n汝州市=Ruzhou City\n汝阳县=Ruyang County\n江北区=Jiangbei District\n江华瑶族自治县=Jianghua Yao Autonomous County\n江南区=Jiangnan District\n江口县=Jiangkou County\n江城区=Jiangcheng District\n江夏区=Jiangxia District\n江孜县=Jiangzi County\n江宁区=Jiangning District\n江安县=Jiang'an County\n江山市=Jiangshan City\n江岸区=Jiang'an District\n江川区=Jiangchuan District\n江永县=Jiangyong County\n江汉区=Jianghan District\n江油市=Jiangyou City\n江津区=Jiangjin District\n江海区=Jianghai District\n江源区=Jiangyuan District\n江达县=Jiangda County\n江都区=Jiangdu District\n江门市=Jiangmen City\n江阳区=Jiangyang District\n江阴市=Jiangyin City\n江陵县=Jiangling County\n池州市=Chizhou City\n汤原县=Tangyuan County\n汤旺县=Tangwang County\n汤阴县=Tangyin County\n汨罗市=Miluo City\n汪清县=Wangqing County\n汶上县=Wenshang County\n汶川县=Wenchuan County\n汾西县=Fenxi County\n汾阳市=Fenyang City\n沁县=Qin County\n沁水县=Qinshui County\n沁源县=Qinyuan County\n沁阳市=Qinyang City\n沂南县=Yinan County\n沂水县=Yishui County\n沂源县=Yiyuan County\n沅江市=Yuanjiang City\n沅陵县=Yuanling County\n沈丘县=Shenqiu County\n沈北新区=Shenbei New Area\n沈河区=Shenhe District\n沈阳市=Shenyang City\n沐川县=Muchuan County\n沙依巴克区=Shayibake District\n沙县区=Shaxian District\n沙坡头区=Shapotou District\n沙坪坝区=Shapingba District\n沙市区=Shashi District\n沙河口区=Shahekou District\n沙河市=Shahe City\n沙洋县=Shayang County\n沙湾区=Shawan District\n沙溪镇=Shaxi Town\n沙田镇=Shatian Town\n沛县=Pei County\n沧县=Cang County\n沧州市=Cangzhou City\n沭阳县=Shuyang County\n河东区=Hedong District\n河北区=Hebei District\n河口区=Hekou District\n河曲县=Hequ County\n河津市=Hejin City\n河源市=Heyuan City\n河西区=Hexi District\n河间市=Hejian City\n治多县=Zhiduo County\n沽源县=Guyuan County\n沾化区=Zhanhua District\n沾益区=Zhanyi District\n沿河土家族自治县=Yanhe Tujia Autonomous County\n沿滩区=Yantan District\n泉山区=Quanshan District\n泉州市=Quanzhou City\n泉港区=Quangang District\n泊头市=Potou City\n泌阳县=Biyang County\n法库县=Faku County\n泗县=Si County\n泗水县=Sishui County\n泗洪县=Sihong County\n泗阳县=Siyang County\n波密县=Bomi County\n泰兴市=Taixing City\n泰和县=Taihe County\n泰宁县=Taining County\n泰安市=Tai'an City\n泰山区=Taishan District\n泰州市=Taizhou City\n泰来县=Tailai County\n泰顺县=Taishun County\n泸县=Lu County\n泸定县=Luding County\n泸州市=Luzhou City\n泸溪县=Luxi County\n泽州县=Zezhou County\n泾县=Jing County\n泾川县=Jingchuan County\n泾源县=Jingyuan County\n泾阳县=Jingyang County\n洋县=Yang County\n洛南县=Luonan County\n洛宁县=Luoning County\n洛川县=Luochuan County\n洛扎县=Luozha County\n洛江区=Luojiang District\n洛阳市=Luoyang City\n洛隆县=Luolong County\n洛龙区=Luolong District\n洞头区=Dongtou District\n津南区=Jinnan District\n津市市=Jinshi City\n洪山区=Hongshan District\n洪梅镇=Hongmei Town\n洪江市=Hongjiang City\n洪泽区=Hongze District\n洪洞县=Hongdong County\n洪湖市=Honghu City\n洪雅县=Hongya County\n洮北区=Taobei District\n洮南市=Taonan City\n洱源县=Eryuan County\n浈江区=Zhenjiang District\n浉河区=Shihe District\n济南市=Jinan City\n济宁市=Jining City\n济阳区=Jiyang District\n浏阳市=Liuyang City\n浑南区=Hunnan District\n浑江区=Hunjiang District\n浑源县=Hunyuan County\n浔阳区=Xunyang District\n浚县=Jun County\n浠水县=Xishui County\n浦东新区=Pudong New Area\n浦北县=Pubei County\n浦口区=Pukou District\n浦城县=Pucheng County\n浦江县=Pujiang County\n浪卡子县=Langqiazi County\n浮山县=Fushan County\n浮梁县=Fuliang County\n海东市=Haidong City\n海丰县=Haifeng County\n海伦市=Hailun City\n海兴县=Haixing County\n海勃湾区=Haibowan District\n海北藏族自治州=Haibei Tibetan Autonomous Prefecture\n海南区=Hainan District\n海南藏族自治州=Hainan Tibetan Autonomous Prefecture\n海原县=Haiyuan County\n海口市=Haikou City\n海城区=Haicheng District\n海城市=Haicheng City\n海宁市=Haining City\n海安市=Hai'an City\n海州区=Haizhou District\n海拉尔区=Haila'er District\n海晏县=Haiyan County\n海曙区=Haishu District\n海林市=Hailin City\n海棠区=Haitang District\n海沧区=Haicang District\n海淀区=Haidian District\n海港区=Haigang District\n海珠区=Haizhu District\n海盐县=Haiyan County\n海西蒙古族藏族自治州=Haixi Mongol Tibetan Autonomous Prefecture\n海西蒙古族藏族自治州直辖=Haixi Mongol Tibetan Autonomous Prefecture Direct-administered Area\n海门区=Haimen District\n海阳市=Haiyang City\n海陵区=Hailing District\n涉县=She County\n涞水县=Laishui County\n涞源县=Laiyuan County\n涟水县=Lianshui County\n涟源市=Lianyuan City\n涡阳县=Woyang County\n润州区=Runzhou District\n涧西区=Jianxi District\n涪城区=Fucheng District\n涪陵区=Fuling District\n涵江区=Hanjiang District\n涿州市=Zhuozhou City\n涿鹿县=Zhuolu County\n淄博市=Zibo City\n淄川区=Zichuan District\n淅川县=Xichuan County\n淇县=Qi County\n淇滨区=Qibin District\n淮上区=Huaishang District\n淮北市=Huaibei City\n淮南市=Huainan City\n淮安区=Huai'an District\n淮安市=Huai'an City\n淮滨县=Huaibin County\n淮阳区=Huaiyang District\n淮阴区=Huaiyin District\n深圳市=Shenzhen City\n深州市=Shenzhou City\n深泽县=Shenze County\n淳化县=Chunhua County\n淳安县=Chun'an County\n清丰县=Qingfeng County\n清原满族自治县=Qingyuan Manchu Autonomous County\n清城区=Qingcheng District\n清徐县=Qingxu County\n清新区=Qingxin District\n清水县=Qingshui County\n清水河县=Qingshuihe County\n清江浦区=Qingjiangpu District\n清河区=Qinghe District\n清河县=Qinghe County\n清河门区=Qinghemen District\n清流县=Qingliu County\n清涧县=Qingjian County\n清溪镇=Qingxi Town\n清苑区=Qingyuan District\n清远市=Qingyuan City\n清镇市=Qingzhen City\n渌口区=Lukou District\n渑池县=Mianchi County\n渝中区=Yuzhong District\n渝北区=Yubei District\n渝水区=Yushui District\n渠县=Qu County\n温县=Wen County\n温岭市=Wenling City\n温州市=Wenzhou City\n温江区=Wenjiang District\n渭南市=Weinan City\n渭城区=Weicheng District\n渭源县=Weiyuan County\n渭滨区=Weibin District\n港北区=Gangbei District\n港南区=Gangnan District\n港口区=Gangkou District\n港口镇=Gangkou Town\n游仙区=Youxian District\n湄潭县=Meitan County\n湖口县=Hukou County\n湖州市=Huzhou City\n湖滨区=Hubin District\n湖里区=Huli District\n湘乡市=Xiangxiang City\n湘桥区=Xiangqiao District\n湘潭县=Xiangtan County\n湘潭市=Xiangtan City\n湘西土家族苗族自治州=Xiangxi Tujia Miao Autonomous Prefecture\n湘阴县=Xiangyin County\n湛江市=Zhanjiang City\n湛河区=Zhanhe District\n湟中区=Huangzhong District\n湟源县=Huangyuan County\n湾沚区=Wanzhi District\n溆浦县=Xupu County\n源城区=Yuancheng District\n源汇区=Yuanhui District\n溧水区=Lishui District\n溧阳市=Liyang City\n溪湖区=Xihu District\n滁州市=Chuzhou City\n滑县=Hua County\n滕州市=Tengzhou City\n满城区=Mancheng District\n满洲里市=Manzhouli City\n滦南县=Luannan County\n滦州市=Luanzhou City\n滦平县=Luanping County\n滨城区=Bincheng District\n滨州市=Binzhou City\n滨江区=Binjiang District\n滨海县=Binhai County\n滨海新区=Binhai New Area\n滨湖区=Binhu District\n滴道区=Didao District\n漠河市=Mohe City\n漯河市=Tahe City\n漳县=Zhang County\n漳州市=Zhangzhou City\n漳平市=Zhangping City\n漳浦县=Zhangpu County\n漾濞彝族自治县=Yangbi Yi Autonomous County\n潍坊市=Weifang City\n潍城区=Weicheng District\n潘集区=Panji District\n潜山市=Qianshan City\n潞城区=Lucheng District\n潞州区=Luzhou District\n潢川县=Huangchuan County\n潮南区=Chaonan District\n潮安区=Chao'an District\n潮州市=Chaozhou City\n潮阳区=Chaoyang District\n潼关县=Tongguan County\n潼南区=Tongnan District\n澄城县=Chengcheng County\n澄江市=Chengjiang City\n澄海区=Chenghai District\n澧县=Li County\n濂溪区=Lianxi District\n濉溪县=Suixi County\n濠江区=Haojiang District\n濮阳县=Puyang County\n濮阳市=Puyang City\n瀍河回族区=Chanhe Hui District\n灌云县=Guanyun County\n灌南县=Guannan County\n灌阳县=Guanyang County\n灞桥区=Baqiao District\n灯塔市=Dengta City\n灵丘县=Lingqiu County\n灵台县=Lingtai County\n灵宝市=Lingbao City\n灵寿县=Lingshou County\n灵山县=Lingshan County\n灵川县=Lingchuan County\n灵武市=Lingwu City\n灵璧县=Lingbi County\n灵石县=Lingshi County\n炉霍县=Luhuo County\n炎陵县=Yanling County\n点军区=Dianjun District\n烈山区=Lieshan District\n烟台市=Yantai City\n焉耆回族自治县=Yanqi Hui Autonomous County\n焦作市=Jiaozuo City\n爱民区=Aimin District\n爱辉区=Aihui District\n牙克石市=Yakeshi City\n牟定县=Mouding County\n牟平区=Muping District\n牡丹区=Mudan District\n牡丹江市=Mudanjiang City\n牧野区=Muye District\n特克斯县=Tekesi County\n犍为县=Qianwei County\n独山县=Dushan County\n独山子区=Dushanzi District\n猇亭区=Xiaoting District\n献县=Xian County\n玄武区=Xuanwu District\n玉屏侗族自治县=Yuping Dong Autonomous County\n玉山县=Yushan County\n玉州区=Yuzhou District\n玉林市=Yulin City\n玉树市=Yushu City\n玉树藏族自治州=Yushu Tibetan Autonomous Prefecture\n玉泉区=Yuquan District\n玉溪市=Yuxi City\n玉环市=Yuhuan City\n玉田县=Yutian County\n玉门市=Yumen City\n玉龙纳西族自治县=Yulong Naxi Autonomous County\n玛纳斯县=Manasi County\n环翠区=Huancui District\n珙县=Gong County\n珠山区=Zhushan District\n珠晖区=Zhuhui District\n珠海市=Zhuhai City\n班戈县=Bange County\n珲春市=Huichun City\n琅琊区=Langya District\n理县=Li County\n理塘县=Litang County\n琼山区=Qiongshan District\n琼结县=Qiongjie County\n瑞安市=Rui'an City\n瑞昌市=Ruichang City\n瑞金市=Ruijin City\n瑶海区=Yaohai District\n璧山区=Bishan District\n瓜州县=Guazhou County\n瓦房店市=Wafangdian City\n瓮安县=Weng'an County\n瓯海区=Ouhai District\n甘井子区=Ganjingzi District\n甘南县=Gannan County\n甘孜县=Ganzi County\n甘孜藏族自治州=Ganzi Tibetan Autonomous Prefecture\n甘州区=Ganzhou District\n甘泉县=Ganquan County\n甘洛县=Ganluo County\n甘谷县=Gangu County\n田家庵区=Tianjia'an District\n申扎县=Shenzha County\n电白区=Dianbai District\n界首市=Jieshou City\n留坝县=Liuba County\n略阳县=Lueyang County\n番禺区=Panyu District\n登封市=Dengfeng City\n白云区=Baiyun District\n白云鄂博矿区=Baiyun'ebo Mining District\n白城市=Baicheng City\n白塔区=Baita District\n白山市=Baishan City\n白朗县=Bailang County\n白水县=Baishui County\n白河县=Baihe County\n白玉县=Baiyu County\n白碱滩区=Baijiantan District\n皇姑区=Huanggu District\n皋兰县=Gaolan County\n盂县=Yu County\n益阳市=Yiyang City\n盐亭县=Yanting County\n盐城市=Yancheng City\n盐山县=Yanshan County\n盐池县=Yanchi County\n盐津县=Yanjin County\n盐湖区=Yanhu District\n盐源县=Yanyuan County\n盐田区=Yantian District\n盐边县=Yanbian County\n盐都区=Yandou District\n监利市=Jianli City\n盖州市=Gaizhou City\n盘山县=Panshan County\n盘锦市=Panjin City\n盘龙区=Panlong District\n盱眙县=Xuyi County\n相城区=Xiangcheng District\n相山区=Xiangshan District\n省直辖县级行政区划=Province-administered County-level Divisions\n眉县=Mei County\n眉山市=Meishan City\n睢县=Sui County\n睢宁县=Suining County\n睢阳区=Suiyang District\n石台县=Shitai County\n石嘴山市=Shizuishan City\n石城县=Shicheng County\n石家庄市=Shijiazhuang City\n石岐街道=Shiqi Subdistrict\n石峰区=Shifeng District\n石拐区=Shiguai District\n石排镇=Shipai Town\n石景山区=Shijingshan District\n石林彝族自治县=Shilin Yi Autonomous County\n石柱土家族自治县=Shizhu Tujia Autonomous County\n石棉县=Shimian County\n石楼县=Shilou County\n石泉县=Shiquan County\n石渠县=Shiqu County\n石狮市=Shishi City\n石碣镇=Shijie Town\n石门县=Shimen County\n石阡县=Shiqian County\n石首市=Shishou City\n石鼓区=Shigu District\n石龙区=Shilong District\n石龙镇=Shilong Town\n矿区=Mining District\n砀山县=Dangshan County\n砚山县=Yanshan County\n硚口区=Qiaokou District\n确山县=Queshan County\n碑林区=Bei Forestry District\n碧江区=Bijiang District\n碾子山区=Nianzishan District\n磁县=Ci County\n磐安县=Pan'an County\n磐石市=Panshi City\n礼泉县=Liquan County\n社旗县=Sheqi County\n祁东县=Qidong County\n祁县=Qi County\n祁连县=Qilian County\n祁门县=Qimen County\n祁阳市=Qiyang City\n神木市=Shenmu City\n神池县=Shenchi County\n神湾镇=Shenwan Town\n祥云县=Xiangyun County\n祥符区=Xiangfu District\n禄丰市=Lufeng City\n禄劝彝族苗族自治县=Luquanyizu Miao Autonomous County\n禅城区=Chancheng District\n福安市=Fu'an City\n福山区=Fushan District\n福州市=Fuzhou City\n福泉市=Fuquan City\n福海县=Fuhai County\n福清市=Fuqing City\n福田区=Futian District\n福绵区=Fumian District\n福鼎市=Fuding City\n禹会区=Yuhui District\n禹城市=Yucheng City\n禹州市=Yuzhou City\n禹王台区=Yuwangtai District\n离石区=Lishi District\n秀山土家族苗族自治县=Xiushan Tujia Miao Autonomous County\n秀屿区=Xiuyu District\n秀峰区=Xiufeng District\n秀洲区=Xiuzhou District\n秀英区=Xiuying District\n科尔沁区=Ke'erqin District\n科尔沁右翼中旗=Ke'erqinyouyizhong Banner\n科尔沁右翼前旗=Ke'erqinyouyiqian Banner\n科尔沁左翼中旗=Ke'erqinzuoyizhong Banner\n科尔沁左翼后旗=Ke'erqinzuoyihou Banner\n秦安县=Qin'an County\n秦州区=Qinzhou District\n秦淮区=Qinhuai District\n秦皇岛市=Qinhuangdao City\n秦都区=Qindou District\n秭归县=Zigui County\n称多县=Chengduo County\n稷山县=Jishan County\n稻城县=Daocheng County\n穆棱市=Muleng City\n突泉县=Tuquan County\n立山区=Lishan District\n站前区=Zhanqian District\n竞秀区=Jingxiu District\n章丘区=Zhangqiu District\n章贡区=Zhanggong District\n端州区=Duanzhou District\n竹山县=Zhushan County\n竹溪县=Zhuxi County\n筠连县=Yunlian County\n简阳市=Jianyang City\n管城回族区=Guancheng Hui District\n米东区=Midong District\n米易县=Miyi County\n米林县=Milin County\n米脂县=Mizhi County\n类乌齐县=Leiwuqi County\n索县=Suo County\n紫云苗族布依族自治县=Ziyunmiaozu Bouyei Autonomous County\n紫金县=Zijin County\n紫阳县=Ziyang County\n綦江区=Qijiang District\n繁峙县=Fanzhi County\n繁昌区=Fanchang District\n红原县=Hongyuan County\n红古区=Honggu District\n红塔区=Hongta District\n红安县=Hong'an County\n红寺堡区=Hongsibao District\n红山区=Hongshan District\n红岗区=Honggang District\n红旗区=Hongqi District\n红桥区=Hongqiao District\n红花岗区=Honghuagang District\n红谷滩区=Honggutan District\n纳溪区=Naxi District\n纳雍县=Nayong County\n细河区=Xihe District\n织金县=Zhijin County\n绍兴市=Shaoxing City\n绛县=Jiang County\n绥中县=Suizhong County\n绥化市=Suihua City\n绥德县=Suide County\n绥棱县=Suileng County\n绥江县=Suijiang County\n绥滨县=Suibin County\n绥芬河市=Suifenhe City\n绥阳县=Suiyang County\n绩溪县=Jixi County\n维西傈僳族自治县=Weixi Lisu Autonomous County\n绵竹市=Mianzhu City\n绵阳市=Mianyang City\n绿园区=Luyuan District\n缙云县=Jinyun County\n罗定市=Luoding City\n罗山县=Luoshan County\n罗平县=Luoping County\n罗庄区=Luozhuang District\n罗江区=Luojiang District\n罗湖区=Luohu District\n罗源县=Luoyuan County\n罗田县=Luotian County\n罗甸县=Luodian County\n美兰区=Meilan District\n美姑县=Meigu County\n翁源县=Wengyuan County\n翁牛特旗=Wengniute Banner\n翔安区=Xiang'an District\n翠屏区=Cuiping District\n翼城县=Yicheng County\n老城区=Laocheng District\n老河口市=Laohekou City\n老边区=Laobian District\n耒阳市=Leiyang City\n聂拉木县=Nielamu County\n聂荣县=Nierong County\n聊城市=Liaocheng City\n肃北蒙古族自治县=Subei Mongol Autonomous County\n肃南裕固族自治县=Sunan Yugur Autonomous County\n肃宁县=Suning County\n肃州区=Suzhou District\n肇东市=Zhaodong City\n肇州县=Zhaozhou County\n肇庆市=Zhaoqing City\n肇源县=Zhaoyuan County\n肥东县=Feidong County\n肥乡区=Feixiang District\n肥城市=Feicheng City\n肥西县=Feixi County\n胶州市=Jiaozhou City\n自流井区=Ziliujing District\n自贡市=Zigong City\n舒兰市=Shulan City\n舒城县=Shucheng County\n舞钢市=Wugang City\n舞阳县=Wuyang County\n舟山市=Zhoushan City\n船山区=Chuanshan District\n船营区=Chuanying District\n良庆区=Liangqing District\n色尼区=Seni District\n色达县=Seda County\n芒康县=Mangkang County\n芗城区=Xiangcheng District\n芙蓉区=Furong District\n芜湖市=Wuhu City\n芝罘区=Zhifu District\n芦山县=Lushan County\n芦淞区=Lusong District\n芮城县=Ruicheng County\n花垣县=Huayuan County\n花山区=Huashan District\n花溪区=Huaxi District\n花都区=Huadou District\n芷江侗族自治县=Zhijiang Dong Autonomous County\n苍南县=Cangnan County\n苍溪县=Cangxi County\n苏家屯区=Sujiatun District\n苏尼特右旗=Suniteyou Banner\n苏尼特左旗=Sunitezuo Banner\n苏州市=Suzhou City\n若尔盖县=Ruo'ergai County\n若羌县=Ruoqiang County\n英山县=Yingshan County\n英德市=Yingde City\n茂南区=Maonan District\n茂县=Mao County\n茂名市=Maoming City\n范县=Fan County\n茄子河区=Qiezihe District\n茅箭区=Maojian District\n茌平区=Chiping District\n茫崖市=Mangya City\n茶山镇=Chashan Town\n茶陵县=Chaling County\n荆州区=Jingzhou District\n荆州市=Jingzhou City\n荆门市=Jingmen City\n荔城区=Licheng District\n荔波县=Libo County\n荔浦市=Lipu City\n荔湾区=Liwan District\n荣县=Rong County\n荣成市=Rongcheng City\n荣昌区=Rongchang District\n荥经县=Xingjing County\n荥阳市=Xingyang City\n荷塘区=Hetang District\n莆田市=Putian City\n莒南县=Junan County\n莒县=Ju County\n莘县=Shen County\n莞城街道=Guancheng Subdistrict\n莫力达瓦达斡尔族自治旗=Molidawa Daur Autonomous Banner\n莱山区=Laishan District\n莱州市=Laizhou City\n莱芜区=Laiwu District\n莱西市=Laixi City\n莱阳市=Laiyang City\n莲池区=Lianchi District\n莲湖区=Lianhu District\n莲都区=Liandou District\n获嘉县=Huojia County\n菏泽市=Heze City\n萝北县=Luobei County\n营口市=Yingkou City\n营山县=Yingshan County\n萧县=Xiao County\n萧山区=Xiaoshan District\n萨嘎县=Saga County\n萨尔图区=Sa'ertu District\n萨迦县=Sajia County\n葫芦岛市=Huludao City\n蒙城县=Mengcheng County\n蒙阴县=Mengyin County\n蒲县=Pu County\n蒲城县=Pucheng County\n蒲江县=Pujiang County\n蒸湘区=Zhengxiang District\n蓝山县=Lanshan County\n蓝田县=Lantian County\n蓟州区=Jizhou District\n蓬安县=Peng'an County\n蓬江区=Pengjiang District\n蓬溪县=Pengxi County\n蓬莱区=Penglai District\n蔚县=Wei County\n蔡甸区=Caidian District\n蕉城区=Jiaocheng District\n蕉岭县=Jiaoling County\n蕲春县=Qichun County\n薛城区=Xuecheng District\n藁城区=Gaocheng District\n虎丘区=Huqiu District\n虎林市=Hulin City\n虎门镇=Humen Town\n虞城县=Yucheng County\n虹口区=Hongkou District\n蚌埠市=Bengbu City\n蚌山区=Bangshan District\n蛟河市=Jiaohe City\n蜀山区=Shushan District\n融安县=Rong'an County\n融水苗族自治县=Rongshui Miao Autonomous County\n蠡县=Li County\n行唐县=Xingtang County\n衡东县=Hengdong County\n衡南县=Hengnan County\n衡山县=Hengshan County\n衡水市=Hengshui City\n衡阳县=Hengyang County\n衡阳市=Hengyang City\n衢州市=Quzhou City\n衢江区=Qujiang District\n袁州区=Yuanzhou District\n裕华区=Yuhua District\n裕安区=Yu'an District\n襄垣县=Xiangyuan County\n襄城区=Xiangcheng District\n襄城县=Xiangcheng County\n襄州区=Xiangzhou District\n襄汾县=Xiangfen County\n襄都区=Xiangdou District\n襄阳市=Xiangyang City\n西丰县=Xifeng County\n西乌珠穆沁旗=Xiwuzhumuqin Banner\n西乡县=Xixiang County\n西乡塘区=Xixiangtang District\n西充县=Xichong County\n西区=Xi District\n西区街道=Xiqu Subdistrict\n西华县=Xihua County\n西双版纳傣族自治州=Xishuangbanna Dai Autonomous Prefecture\n西吉县=Xiji County\n西固区=Xigu District\n西城区=Xicheng District\n西塞山区=Xisaishan District\n西夏区=Xixia District\n西宁市=Xining City\n西安区=Xi'an District\n西安市=Xi'an City\n西山区=Xishan District\n西岗区=Xigang District\n西峡县=Xixia County\n西工区=Xigong District\n西市区=Xishi District\n西平县=Xiping County\n西昌市=Xichang City\n西湖区=Xihu District\n西畴县=Xichou County\n西秀区=Xixiu District\n西陵区=Xiling District\n西青区=Xiqing District\n覃塘区=Tantang District\n观山湖区=Guanshanhu District\n解放区=Jiefang District\n让胡路区=Ranghulu District\n讷河市=Nehe City\n许昌市=Xuchang City\n诏安县=Zhao'an County\n诸城市=Zhucheng City\n诸暨市=Zhuji City\n调兵山市=Diaobingshan City\n谢家集区=Xiejiaji District\n谢岗镇=Xiegang Town\n谢通门县=Xietongmen County\n谯城区=Qiaocheng District\n谷城县=Gucheng County\n象山区=Xiangshan District\n象山县=Xiangshan County\n贡井区=Gongjing District\n贡嘎县=Gongga County\n贡觉县=Gongjue County\n贵南县=Guinan County\n贵定县=Guiding County\n贵德县=Guide County\n贵池区=Guichi District\n贵港市=Guigang City\n贵溪市=Guixi City\n贵阳市=Guiyang City\n费县=Fei County\n贺兰县=Helan County\n贾汪区=Jiawang District\n资中县=Zizhong County\n资源县=Ziyuan County\n资溪县=Zixi County\n资阳区=Ziyang District\n资阳市=Ziyang City\n赛罕区=Saihan District\n赞皇县=Zanhuang County\n赣县区=Ganxian District\n赣州市=Ganzhou City\n赣榆区=Ganyu District\n赤坎区=Chikan District\n赤城县=Chicheng County\n赤壁市=Chibi City\n赤峰市=Chifeng City\n赤水市=Chishui City\n赫山区=Heshan District\n赫章县=Hezhang County\n赵县=Zhao County\n越城区=Yuecheng District\n越秀区=Yuexiu District\n越西县=Yuexi County\n路北区=Lubei District\n路南区=Lunan District\n路桥区=Luqiao District\n轮台县=Luntai County\n辉南县=Huinan County\n辉县市=Huixian City\n辛集市=Xinji City\n辰溪县=Chenxi County\n边坝县=Bianba County\n辽中区=Liaozhong District\n辽源市=Liaoyuan City\n辽阳县=Liaoyang County\n辽阳市=Liaoyang City\n达坂城区=Dabancheng District\n达孜区=Dazi District\n达尔罕茂明安联合旗=Da'erhanmaoming'anlianhe Banner\n达川区=Dachuan District\n达州市=Dazhou City\n达拉特旗=Dalate Banner\n迁安市=Qian'an City\n迁西县=Qianxi County\n迎江区=Yingjiang District\n迎泽区=Yingze District\n运城市=Yuncheng City\n运河区=Yunhe District\n进贤县=Jinxian County\n远安县=Yuan'an County\n连云区=Lianyun District\n连云港市=Lianyungang City\n连南瑶族自治县=Liannan Yao Autonomous County\n连城县=Liancheng County\n连山区=Lianshan District\n连山壮族瑶族自治县=Lianshan Zhuang Yao Autonomous County\n连州市=Lianzhou City\n连平县=Lianping County\n连江县=Lianjiang County\n迪庆藏族自治州=Diqing Tibetan Autonomous Prefecture\n逊克县=Xunke County\n通化县=Tonghua County\n通化市=Tonghua City\n通城县=Tongcheng County\n通山县=Tongshan County\n通川区=Tongchuan District\n通州区=Tongzhou District\n通榆县=Tongyu County\n通河县=Tonghe County\n通海县=Tonghai County\n通渭县=Tongwei County\n通许县=Tongxu County\n通辽市=Tongliao City\n通道侗族自治县=Tongdao Dong Autonomous County\n遂宁市=Suining City\n遂川县=Suichuan County\n遂平县=Suiping County\n遂昌县=Suichang County\n遂溪县=Suixi County\n道县=Dao County\n道外区=Daowai District\n道孚县=Daofu County\n道滘镇=Daojiao Town\n道真仡佬族苗族自治县=Daozhen Gelao Miao Autonomous County\n道里区=Daoli District\n遵义市=Zunyi City\n遵化市=Zunhua City\n邓州市=Dengzhou City\n邕宁区=Yongning District\n邗江区=Hanjiang District\n邛崃市=Qionglai City\n邢台市=Xingtai City\n那曲市=Nagqu City\n邯山区=Hanshan District\n邯郸市=Handan City\n邱县=Qiu County\n邳州市=Pizhou City\n邵武市=Shaowu City\n邹城市=Zoucheng City\n邹平市=Zouping City\n邻水县=Linshui County\n郁南县=Yunan County\n郊区=Jiao District\n郎溪县=Langxi County\n郏县=Jia County\n郑州市=Zhengzhou City\n郓城县=Yuncheng County\n郧西县=Yunxi County\n郧阳区=Yunyang District\n郫都区=Pidou District\n郯城县=Tancheng County\n郸城县=Dancheng County\n都兰县=Doulan County\n都匀市=Douyun City\n都昌县=Douchang County\n都江堰市=Dujiangyan City\n郾城区=Yancheng District\n鄂伦春自治旗=Elunchun Autonomous Banner\n鄂城区=Echeng District\n鄂尔多斯市=Ordos City\n鄂州市=Ezhou City\n鄂托克前旗=Etuokeqian Banner\n鄂托克旗=Etuoke Banner\n鄂温克族自治旗=Evenki Autonomous Banner\n鄄城县=Juancheng County\n鄞州区=Yinzhou District\n鄠邑区=Huyi District\n鄢陵县=Yanling County\n鄯善县=Shanshan County\n鄱阳县=Poyang County\n酉阳土家族苗族自治县=Youyang Tujia Miao Autonomous County\n酒泉市=Jiuquan City\n醴陵市=Liling City\n重庆市=Chongqing City\n金东区=Jindong District\n金乡县=Jinxiang County\n金凤区=Jinfeng District\n金华市=Jinhua City\n金口河区=Jinkouhe District\n金台区=Jintai District\n金坛区=Jintan District\n金堂县=Jintang County\n金塔县=Jinta County\n金安区=Jin'an District\n金寨县=Jinzhai County\n金山区=Jinshan District\n金川区=Jinchuan District\n金川县=Jinchuan County\n金州区=Jinzhou District\n金平区=Jinping District\n金昌市=Jinchang City\n金林区=Jin Forestry District\n金水区=Jinshui District\n金沙县=Jinsha County\n金湖县=Jinhu County\n金湾区=Jinwan District\n金溪县=Jinxi County\n金牛区=Jinniu District\n金门县=Jinmen County\n金阳县=Jinyang County\n钟楼区=Zhonglou District\n钟祥市=Zhongxiang City\n钢城区=Gangcheng District\n钦北区=Qinbei District\n钦南区=Qinnan District\n钦州市=Qinzhou City\n钱塘区=Qiantang District\n铁东区=Tiedong District\n铁力市=Tieli City\n铁山区=Tieshan District\n铁山港区=Tieshangang District\n铁岭县=Tieling County\n铁岭市=Tieling City\n铁西区=Tiexi District\n铁锋区=Tiefeng District\n铅山县=Yanshan County\n铜仁市=Tongren City\n铜山区=Tongshan District\n铜梁区=Tongliang District\n铜鼓县=Tonggu County\n银川市=Yinchuan City\n银州区=Yinzhou District\n银海区=Yinhai District\n错那县=Cuona County\n锡山区=Xishan District\n锡林浩特市=Xilinhaote City\n锡林郭勒盟=Xilingol League\n锦屏县=Jinping County\n锦州市=Jinzhou City\n锦江区=Jinjiang District\n镇坪县=Zhenping County\n镇宁布依族苗族自治县=Zhenning Bouyei Miao Autonomous County\n镇安县=Zhen'an County\n镇巴县=Zhenba County\n镇平县=Zhenping County\n镇江市=Zhenjiang City\n镇海区=Zhenhai District\n镇赉县=Zhenlai County\n镇远县=Zhenyuan County\n镇雄县=Zhenxiong County\n镜湖区=Jinghu District\n镶黄旗=Xianghuang Banner\n长丰县=Zhangfeng County\n长乐区=Changle District\n长兴县=Changxing County\n长垣市=Zhangyuan City\n长子县=Zhangzi County\n长宁区=Zhangning District\n长宁县=Zhangning County\n长安区=Chang'an District\n长安镇=Chang'an Town\n长寿区=Changshou District\n长岭县=Zhangling County\n长春市=Changchun City\n长武县=Zhangwu County\n长汀县=Changting County\n长沙县=Changsha County\n长沙市=Changsha City\n长治市=Zhangzhi City\n长泰区=Zhangtai District\n长海县=Zhanghai County\n长清区=Zhangqing District\n长白朝鲜族自治县=Zhangbai Korean Autonomous County\n长葛市=Zhangge City\n长阳土家族自治县=Zhangyang Tujia Autonomous County\n长顺县=Zhangshun County\n门头沟区=Mentougou District\n门源回族自治县=Menyuan Hui Autonomous County\n闵行区=Minxing District\n闻喜县=Wenxi County\n闽侯县=Minhou County\n闽清县=Minqing County\n阆中市=Langzhong City\n阎良区=Yanliang District\n阜南县=Funan County\n阜城县=Fucheng County\n阜宁县=Funing County\n阜平县=Fuping County\n阜康市=Fukang City\n阜新市=Fuxin City\n阜新蒙古族自治县=Fuxin Mongol Autonomous County\n阜沙镇=Fusha Town\n阜阳市=Fuyang City\n防城区=Fangcheng District\n防城港市=Fangchenggang City\n阳东区=Yangdong District\n阳信县=Yangxin County\n阳原县=Yangyuan County\n阳城县=Yangcheng County\n阳山县=Yangshan County\n阳新县=Yangxin County\n阳明区=Yangming District\n阳春市=Yangchun City\n阳曲县=Yangqu County\n阳朔县=Yangshuo County\n阳江市=Yangjiang City\n阳泉市=Yangquan City\n阳西县=Yangxi County\n阳谷县=Yanggu County\n阳高县=Yanggao County\n阿克塞哈萨克族自治县=Akesai Kazakh Autonomous County\n阿勒泰地区=Altay Prefecture\n阿勒泰市=Aleitai City\n阿坝县=Aba County\n阿坝藏族羌族自治州=Aba Tibetan Qiang Autonomous Prefecture\n阿城区=Acheng District\n阿尔山市=A'ershan City\n阿巴嘎旗=Abaga Banner\n阿拉善右旗=Alashanyou Banner\n阿拉善左旗=Alashanzuo Banner\n阿拉善盟=Alxa League\n阿荣旗=Arong Banner\n阿里地区=Ngari Prefecture\n阿鲁科尔沁旗=Aluke'erqin Banner\n陆丰市=Lufeng City\n陆川县=Luchuan County\n陆河县=Luhe County\n陆良县=Luliang County\n陇县=Long County\n陇西县=Longxi County\n陈仓区=Chencang District\n陈巴尔虎旗=Chenba'erhu Banner\n陕州区=Shanzhou District\n陵城区=Lingcheng District\n陵川县=Lingchuan County\n隆化县=Longhua County\n隆子县=Longzi County\n隆安县=Long'an County\n隆尧县=Longyao County\n隆德县=Longde County\n隆昌市=Longchang City\n随县=Sui County\n随州市=Suizhou City\n隰县=Xi County\n雁塔区=Yanta District\n雁山区=Yanshan District\n雁峰区=Yanfeng District\n雁江区=Yanjiang District\n雄县=Xiong County\n雅安市=Ya'an City\n雅江县=Yajiang County\n集宁区=Jining District\n集安市=Ji'an City\n集美区=Jimei District\n集贤县=Jixian County\n雨城区=Yucheng District\n雨山区=Yushan District\n雨湖区=Yuhu District\n雨花区=Yuhua District\n雨花台区=Yuhuatai District\n零陵区=Lingling District\n雷山县=Leishan County\n雷州市=Leizhou City\n雷波县=Leibo County\n霍城县=Huocheng County\n霍尔果斯市=Huo'erguosi City\n霍山县=Huoshan County\n霍州市=Huozhou City\n霍林郭勒市=Huolinguolei City\n霍邱县=Huoqiu County\n霞山区=Xiashan District\n霞浦县=Xiapu County\n霸州市=Bazhou City\n青云谱区=Qingyunpu District\n青冈县=Qinggang County\n青原区=Qingyuan District\n青县=Qing County\n青山区=Qingshan District\n青山湖区=Qingshanhu District\n青岛市=Qingdao City\n青川县=Qingchuan County\n青州市=Qingzhou City\n青河县=Qinghe County\n青浦区=Qingpu District\n青田县=Qingtian County\n青白江区=Qingbaijiang District\n青神县=Qingshen County\n青秀区=Qingxiu District\n青羊区=Qingyang District\n青铜峡市=Qingtongxia City\n青阳县=Qingyang County\n青龙满族自治县=Qinglong Manchu Autonomous County\n靖宇县=Jingyu County\n靖安县=Jing'an County\n靖州苗族侗族自治县=Jingzhou Miao Dong Autonomous County\n靖江市=Jingjiang City\n靖边县=Jingbian County\n静乐县=Jingle County\n静宁县=Jingning County\n静安区=Jing'an District\n静海区=Jinghai District\n革吉县=Geji County\n鞍山市=Anshan City\n韩城市=Hancheng City\n韶关市=Shaoguan City\n韶山市=Shaoshan City\n项城市=Xiangcheng City\n顺义区=Shunyi District\n顺城区=Shuncheng District\n顺平县=Shunping County\n顺庆区=Shunqing District\n顺德区=Shunde District\n顺昌县=Shunchang County\n顺河回族区=Shunhe Hui District\n颍上县=Yingshang County\n颍东区=Yingdong District\n颍州区=Yingzhou District\n颍泉区=Yingquan District\n额尔古纳市=E'erguna City\n额济纳旗=Ejina Banner\n饶平县=Raoping County\n饶河县=Raohe County\n饶阳县=Raoyang County\n馆陶县=Guantao County\n香坊区=Xiangfang District\n香格里拉市=Xianggelila City\n香河县=Xianghe County\n香洲区=Xiangzhou District\n香港特别行政区=Hong Kong Special Administrative Region\n马关县=Maguan County\n马尔康市=Ma'erkang City\n马尾区=Mayi District\n马山县=Mashan County\n马村区=Macun District\n马边彝族自治县=Mabian Yi Autonomous County\n马鞍山市=Ma'anshan City\n马龙区=Malong District\n驻马店市=Zhumadian City\n驿城区=Yicheng District\n高县=Gao County\n高台县=Gaotai County\n高唐县=Gaotang County\n高坪区=Gaoping District\n高埗镇=Gaobu Town\n高安市=Gao'an City\n高密市=Gaomi City\n高州市=Gaozhou City\n高平市=Gaoping City\n高昌区=Gaochang District\n高明区=Gaoming District\n高淳区=Gaochun District\n高港区=Gaogang District\n高碑店市=Gaobeidian City\n高要区=Gaoyao District\n高邑县=Gaoyi County\n高邮市=Gaoyou City\n高阳县=Gaoyang County\n高陵区=Gaoling District\n高青县=Gaoqing County\n魏县=Wei County\n魏都区=Weidou District\n鱼台县=Yutai County\n鱼峰区=Yufeng District\n鲁山县=Lushan County\n鲁甸县=Ludian County\n鲅鱼圈区=Bayuquan District\n鲤城区=Licheng District\n鸠江区=Jiujiang District\n鸡东县=Jidong County\n鸡冠区=Jiguan District\n鸡泽县=Jize County\n鸡西市=Jixi City\n鹤城区=Hecheng District\n鹤壁市=Hebi City\n鹤山区=Heshan District\n鹤山市=Heshan City\n鹤岗市=Hegang City\n鹤峰县=Hefeng County\n鹤庆县=Heqing County\n鹰手营子矿区=Yingshouyingzi Mining District\n鹰潭市=Yingtan City\n鹿城区=Lucheng District\n鹿寨县=Luzhai County\n鹿泉区=Luquan District\n鹿邑县=Luyi County\n麒麟区=Qilin District\n麟游县=Linyou County\n麦积区=Maiji District\n麻城市=Macheng City\n麻山区=Mashan District\n麻栗坡县=Malipo County\n麻江县=Majiang County\n麻涌镇=Mayong Town\n麻章区=Mazhang District\n麻阳苗族自治县=Mayang Miao Autonomous County\n黄冈市=Huanggang City\n黄圃镇=Huangpu Town\n黄埔区=Huangpu District\n黄山区=Huangshan District\n黄山市=Huangshan City\n黄岛区=Huangdao District\n黄岩区=Huangyan District\n黄州区=Huangzhou District\n黄平县=Huangping County\n黄梅县=Huangmei County\n黄江镇=Huangjiang Town\n黄浦区=Huangpu District\n黄石市=Huangshi City\n黄石港区=Huangshigang District\n黄陂区=Huangpi District\n黄陵县=Huangling County\n黄骅市=Huanghua City\n黄龙县=Huanglong County\n黎城县=Licheng County\n黎川县=Lichuan County\n黎平县=Liping County\n黑山县=Heishan County\n黑水县=Heishui County\n黑河市=Heihe City\n黔东南苗族侗族自治州=Qiandongnan Miao Dong Autonomous Prefecture\n黔南布依族苗族自治州=Qiannan Bouyei Miao Autonomous Prefecture\n黔江区=Qianjiang District\n黔西市=Qianxi City\n黟县=Yi County\n鼎城区=Dingcheng District\n鼎湖区=Dinghu District\n鼓楼区=Gulou District\n齐河县=Qihe County\n齐齐哈尔市=Qiqiha'er City\n龙井市=Longjing City\n龙亭区=Longting District\n龙凤区=Longfeng District\n龙华区=Longhua District\n龙南市=Longnan City\n龙口市=Longkou City\n龙城区=Longcheng District\n龙子湖区=Longzihu District\n龙安区=Long'an District\n龙山区=Longshan District\n龙山县=Longshan County\n龙岗区=Longgang District\n龙岩市=Longyan City\n龙川县=Longchuan County\n龙文区=Longwen District\n龙江县=Longjiang County\n龙沙区=Longsha District\n龙泉市=Longquan City\n龙泉驿区=Longquanyi District\n龙海区=Longhai District\n龙港区=Longgang District\n龙港市=Longgang City\n龙游县=Longyou County\n龙湖区=Longhu District\n龙湾区=Longwan District\n龙潭区=Longtan District\n龙胜各族自治县=Longsheng Various Ethnic Groups Autonomous County\n龙里县=Longli County\n龙门县=Longmen County\n龙马潭区=Longmatan District";
  var EXTRA_PLACES = {};
  (function () {
    var lines = PLACE_NAMES_RAW.split('\n');
    for (var i = 0; i < lines.length; i++) {
      var eq = lines[i].indexOf('=');
      if (eq > 0) EXTRA_PLACES[lines[i].slice(0, eq)] = lines[i].slice(eq + 1);
    }
  })();

  /* 更新公告英文翻译：按版本号索引；同一版本出现多条时用数组按顺序取。 */
  var CHANGELOG_EN = {
    '2.53.1': {
      title: 'Fix Brotli WASM module loading on static hosts with strict MIME handling',
      items: [
        'Some static hosts serve .mjs as binary/octet-stream with nosniff, so browsers reject the module import and Brotli decompression fails.',
        'The Brotli worker still tries a direct module import first; on failure it fetches the same-origin source and imports it as a blob module, while WASM bytes remain size/SHA-256 verified and passed explicitly.',
        'No point data or compressed publication assets changed; version bumped to 2.53.1.'
      ]
    },
    '2.53.0': {
      title: 'Basemap update: OSM light/dark and Google Maps light/dark; English names for cities and districts',
      items: [
        'The OSM basemap now uses tile.openstreetmap.org tiles with light and dark modes (dark uses the page\u2019s dark filter).',
        'Added Google Maps basemaps (light/dark); tiles follow the UI language: zh-CN uses hl=zh-CN&gl=cn, English uses hl=en&gl=us.',
        'In English mode, city and county selector options and detail popups show English names for prefecture-level cities and districts; the data report rows and search also support English names.',
        'No data changes: point counts, shards, coordinates and the publication pipeline remain untouched; version bumped to 2.53.0.'
      ]
    },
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
    return PLACES[name] || EXTRA_PLACES[name] || name;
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
