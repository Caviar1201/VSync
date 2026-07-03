/* ============================================================
   VTuber 同步监控室 — 应用逻辑  v41
   ============================================================ */

'use strict';

const MAX_STREAMS = 6;

/* ============================================================
   国际化 / i18n
   ============================================================ */
const i18n = {
  cn: {
    brandTitle: 'V台同步',
    brandSub: 'VTuber 联动 · 多视角墙钟对齐',
    urlPlaceholder: '粘贴 YouTube 直播链接或视频 ID…',
    addStream: '添加一路',
    autoAlign: '自动墙钟对齐',
    playAll: '全部播放',
    pauseAll: '全部暂停',
    unmuteOthers: '恢复音量',
    muteOthers: '静音其他',
    logBtn: '保存日志',
    apiKeyLabel: 'YouTube Data API Key',
    apiKeyPlaceholder: 'AIzaSy…（填入后添加视角时自动获取开播时间）',
    save: '保存',
    apiKeyHint: '在 Google Cloud Console → APIs & Services → Credentials 创建',
    favorites: '收藏夹',
    favoritesEmpty: '暂无收藏',
    favChipDelTitle: '删除这个收藏',
    master: '主视角',
    noneSelected: '未选定',
    favBtn: '☆ 收藏',
    startTime: '开播时间',
    fetch: '获取',
    fetching: '…',
    elapsed: '已播',
    wallClock: '现实时刻',
    relOffset: '相对基准',
    masterHint: '点画面右上角喇叭图标，设定一路为音频源后即可查看/编辑这一路的信息',
    emptyTitle: '监控墙是空的',
    emptyDesc: '粘贴一条 YouTube 直播链接开始。最多可同时监控 6 路视角，<br>用「自动墙钟对齐」把所有画面拨到同一现实时刻。',
    view: '视角',
    audioToggleTitle: '设为音频源（其余静音）',
    delay: '迟延',
    delayDec: '迟延 −0.1s',
    delayInc: '迟延 +0.1s',
    stopSync: '停止同步',
    resumeSync: '恢复同步',
    syncToggleTitle: '停止/恢复参与同步',
    remove: '移除',
    removeTitle: '移除这一路',
    fillStartTime: '填开播时间',
    loading: '加载中…',
    loadFailed: '加载失败',
    loadTimedOut: '加载超时',

    apiNotLoaded: 'YouTube 播放器接口未能加载，请检查网络连接，或浏览器扩展（如广告拦截插件）是否拦截了 www.youtube.com。',
    savedFav: (n) => `已收藏「${n}」。`,
    alreadyOnWallFav: (n) => `「${n}」已经在监控墙上了。`,
    addedFav: (n) => `已添加收藏「${n}」，请填写开播时间。`,
    apiKeySaved: 'API Key 已保存，下次添加视角时将自动获取开播时间。',
    apiKeyCleared: 'API Key 已清空。',
    maxStreams: (n) => `最多同时监控 ${n} 路。`,
    alreadyOnWallId: '这一路已经在监控墙上了。',
    badUrl: '无法识别链接，请粘贴 YouTube 直播链接或 11 位视频 ID。',
    fetchFailed: (i) => `视角 ${i} 获取开播时间失败：网络错误`,
    apiError: (m) => `API 错误：${m}`,
    apiErrorLog: (i, m) => `视角 ${i} 获取开播时间失败：${m}`,
    noLiveInfo: (i) => `视角 ${i}：未找到直播时间信息（该视频可能不是直播）。`,
    noLiveInfoLog: (i) => `视角 ${i} 无直播时间信息`,
    noTimeField: (i) => `视角 ${i}：API 返回的直播详情中无时间字段。`,
    noTimeFieldLog: (i) => `视角 ${i} API 返回无时间字段`,
    actualStart: '实际开播',
    scheduledStart: '预定开播',
    fetchedTime: (i, l, t2) => `视角 ${i} ${l}时间已自动获取：${t2}`,
    fetchedTimeLog: (i, l, t2) => `视角 ${i} ${l}时间：${t2}`,
    needApiKey: '请先在顶部填写 YouTube Data API Key 并保存。',
    loadTimeoutMsg: (i) => `视角 ${i} 加载超时：可能是网络问题，也可能该视频禁止嵌入或已下架，可尝试移除后重新添加。`,
    playerError: (i, m) => `视角 ${i} 加载失败：${m}`,
    playerErrorLog: (i, m) => `视角 ${i} 加载失败：${m}`,
    needTwoStreams: '至少需要两路已填「开播时间」且参与同步的视角才能自动对齐。',
    alignNoMaster: (t2) => `未选定音频源，已按「最落后」的一路对齐到现实时刻 ${t2}。`,
    alignNoMasterLog: (t2) => `无音频源，对齐到最落后一路 ${t2}`,
    alignManualLog: (i) => `手动对齐，基准视角 ${i}`,
    alignDone: (i, t2) => `已对齐到音频源（视角 ${i}）；全部同步到现实时刻 ${t2}。 如仍有偏差，用各路「迟延」滑块补偿。`,
    alignConstrained: (i, t2) => `已对齐到音频源（视角 ${i}）；因直播前沿限制已按最慢的一路统一对齐到 ${t2}。 如仍有偏差，用各路「迟延」滑块补偿。`,
    alignDoneLog: (t2) => `对齐完成 → ${t2}`,
    alignConstrainedLog: (t2) => `对齐完成（受限）→ ${t2}`,
    audioSourceLog: (i, n) => `音频源 → 视角 ${i}（${n}）`,
    allMutedLog: '全部静音',
    addStreamLog: (i, id, m) => `添加视角 ${i}：${id}${m ? '（主视角）' : ''}`,
    removeStreamLog: (i, id, m) => `移除视角 ${i}：${id}${m ? '（原主视角）' : ''}`,
    muteOthersLog: '静音非主视角',
    unmuteOthersLog: '恢复非主视角音量',
    stopSyncLog: (i) => `视角 ${i} 停止同步`,
    resumeSyncLog: (i) => `视角 ${i} 恢复同步`,
    favPrompt: '给这个频道起个名字（方便以后识别）：',
    deleteFavConfirm: (n) => `删除收藏「${n}」？此操作不可恢复。`,
    masterPanelTitle: (i, n) => `视角 ${i} · ${n}`,
    ytErr2: '视频 ID 无效',
    ytErr5: 'HTML5 播放器错误',
    ytErr100: '视频不存在、已被删除或设为私享',
    ytErr101: '视频所有者禁止在其他网站嵌入播放',
    ytErr150: '视频所有者禁止在其他网站嵌入播放',
  },

  jp: {
    brandTitle: 'Vシンク',
    brandSub: 'VTuber コラボ · 多視点ウォールクロック同期',
    urlPlaceholder: 'YouTube 配信 URL または動画 ID を貼り付け…',
    addStream: '追加',
    autoAlign: '自動ウォールクロック同期',
    playAll: '全て再生',
    pauseAll: '全て一時停止',
    unmuteOthers: '音量を戻す',
    muteOthers: '他をミュート',
    logBtn: 'ログ保存',
    apiKeyLabel: 'YouTube Data API Key',
    apiKeyPlaceholder: 'AIzaSy…（入力すると開始時刻を自動取得）',
    save: '保存',
    apiKeyHint: 'Google Cloud Console → APIs & Services → Credentials で作成',
    favorites: 'お気に入り',
    favoritesEmpty: 'お気に入りなし',
    favChipDelTitle: 'お気に入りを削除',
    master: 'メイン視点',
    noneSelected: '未設定',
    favBtn: '☆ お気に入り',
    startTime: '開始時刻',
    fetch: '取得',
    fetching: '…',
    elapsed: '経過時間',
    wallClock: '現実時刻',
    relOffset: '相対オフセット',
    masterHint: '右上のスピーカーアイコンをクリックしてメイン視点を設定してください',
    emptyTitle: '監視ウォールは空です',
    emptyDesc: 'YouTube 配信 URL を貼り付けて開始。最大 6 視点まで同時監視できます。<br>「自動ウォールクロック同期」で全画面を同じ現実時刻に合わせます。',
    view: '視点',
    audioToggleTitle: 'オーディオソースに設定（他はミュート）',
    delay: '遅延',
    delayDec: '遅延 −0.1s',
    delayInc: '遅延 +0.1s',
    stopSync: '同期停止',
    resumeSync: '同期再開',
    syncToggleTitle: '同期の停止/再開',
    remove: '削除',
    removeTitle: 'この視点を削除',
    fillStartTime: '開始時刻を入力',
    loading: '読み込み中…',
    loadFailed: '読み込み失敗',
    loadTimedOut: '読み込みタイムアウト',

    apiNotLoaded: 'YouTube プレーヤーが読み込めませんでした。ネットワーク接続や広告ブロッカーをご確認ください。',
    savedFav: (n) => `「${n}」をお気に入りに追加しました。`,
    alreadyOnWallFav: (n) => `「${n}」はすでに監視ウォールにあります。`,
    addedFav: (n) => `「${n}」を追加しました。開始時刻を入力してください。`,
    apiKeySaved: 'API Key を保存しました。次回の追加時に開始時刻を自動取得します。',
    apiKeyCleared: 'API Key をクリアしました。',
    maxStreams: (n) => `最大 ${n} 視点まで同時監視できます。`,
    alreadyOnWallId: 'この視点はすでに監視ウォールにあります。',
    badUrl: 'URL を認識できません。YouTube 配信 URL または 11 桁の動画 ID を貼り付けてください。',
    fetchFailed: (i) => `視点 ${i} の開始時刻取得失敗：ネットワークエラー`,
    apiError: (m) => `API エラー：${m}`,
    apiErrorLog: (i, m) => `視点 ${i} 開始時刻取得失敗：${m}`,
    noLiveInfo: (i) => `視点 ${i}：配信時刻情報が見つかりません（配信でない可能性があります）。`,
    noLiveInfoLog: (i) => `視点 ${i} 配信時刻情報なし`,
    noTimeField: (i) => `視点 ${i}：API レスポンスに時刻フィールドがありません。`,
    noTimeFieldLog: (i) => `視点 ${i} API に時刻フィールドなし`,
    actualStart: '実際の開始',
    scheduledStart: '予定開始',
    fetchedTime: (i, l, t2) => `視点 ${i} の${l}時刻を取得しました：${t2}`,
    fetchedTimeLog: (i, l, t2) => `視点 ${i} ${l}時刻：${t2}`,
    needApiKey: 'まず API Key を入力して保存してください。',
    loadTimeoutMsg: (i) => `視点 ${i} の読み込みがタイムアウトしました。ネットワークの問題か、埋め込み禁止の可能性があります。`,
    playerError: (i, m) => `視点 ${i} の読み込みに失敗しました：${m}`,
    playerErrorLog: (i, m) => `視点 ${i} 読み込み失敗：${m}`,
    needTwoStreams: '自動同期には開始時刻が設定された 2 視点以上が必要です。',
    alignNoMaster: (t2) => `オーディオソース未設定。最も遅れた視点に合わせて現実時刻 ${t2} に同期しました。`,
    alignNoMasterLog: (t2) => `オーディオソースなし、最遅視点 ${t2} に同期`,
    alignManualLog: (i) => `手動同期、基準視点 ${i}`,
    alignDone: (i, t2) => `オーディオソース（視点 ${i}）に同期。現実時刻 ${t2} に揃えました。ずれがある場合は遅延スライダーで調整してください。`,
    alignConstrained: (i, t2) => `オーディオソース（視点 ${i}）に同期。配信前線の制約により ${t2} に同期しました。`,
    alignDoneLog: (t2) => `同期完了 → ${t2}`,
    alignConstrainedLog: (t2) => `同期完了（制約あり）→ ${t2}`,
    audioSourceLog: (i, n) => `オーディオソース → 視点 ${i}（${n}）`,
    allMutedLog: '全てミュート',
    addStreamLog: (i, id, m) => `視点 ${i} 追加：${id}${m ? '（メイン）' : ''}`,
    removeStreamLog: (i, id, m) => `視点 ${i} 削除：${id}${m ? '（元メイン）' : ''}`,
    muteOthersLog: 'サブ視点をミュート',
    unmuteOthersLog: 'サブ視点の音量を戻す',
    stopSyncLog: (i) => `視点 ${i} 同期停止`,
    resumeSyncLog: (i) => `視点 ${i} 同期再開`,
    favPrompt: 'このチャンネルに名前を付けてください：',
    deleteFavConfirm: (n) => `「${n}」をお気に入りから削除しますか？この操作は元に戻せません。`,
    masterPanelTitle: (i, n) => `視点 ${i} · ${n}`,
    ytErr2: '動画 ID が無効です',
    ytErr5: 'HTML5 プレーヤーエラー',
    ytErr100: '動画が存在しないか削除または非公開です',
    ytErr101: '動画のオーナーが他サイトでの埋め込みを禁止しています',
    ytErr150: '動画のオーナーが他サイトでの埋め込みを禁止しています',
  },

  en: {
    brandTitle: 'VSync',
    brandSub: 'VTuber Collab · Multi-view Wall Clock Alignment',
    urlPlaceholder: 'Paste YouTube live URL or video ID…',
    addStream: 'Add Stream',
    autoAlign: 'Auto Align',
    playAll: 'Play All',
    pauseAll: 'Pause All',
    unmuteOthers: 'Unmute Others',
    muteOthers: 'Mute Others',
    logBtn: 'Save Log',
    apiKeyLabel: 'YouTube Data API Key',
    apiKeyPlaceholder: 'AIzaSy… (auto-fetches start time when adding streams)',
    save: 'Save',
    apiKeyHint: 'Create in Google Cloud Console → APIs & Services → Credentials',
    favorites: 'Favorites',
    favoritesEmpty: 'No favorites yet',
    favChipDelTitle: 'Remove favorite',
    master: 'Master',
    noneSelected: 'None',
    favBtn: '☆ Favorite',
    startTime: 'Start Time',
    fetch: 'Fetch',
    fetching: '…',
    elapsed: 'Elapsed',
    wallClock: 'Wall Clock',
    relOffset: 'Rel. Offset',
    masterHint: 'Click the speaker icon on a stream to set it as the master audio source',
    emptyTitle: 'Monitor wall is empty',
    emptyDesc: 'Paste a YouTube live URL to get started. Monitor up to 6 streams simultaneously.<br>Use "Auto Align" to sync all streams to the same real-world time.',
    view: 'View',
    audioToggleTitle: 'Set as audio source (mute others)',
    delay: 'Delay',
    delayDec: 'Delay −0.1s',
    delayInc: 'Delay +0.1s',
    stopSync: 'Stop Sync',
    resumeSync: 'Resume Sync',
    syncToggleTitle: 'Toggle sync participation',
    remove: 'Remove',
    removeTitle: 'Remove this stream',
    fillStartTime: 'Enter start time',
    loading: 'Loading…',
    loadFailed: 'Load failed',
    loadTimedOut: 'Load timeout',

    apiNotLoaded: 'YouTube player API failed to load. Check your internet connection or ad-blocker settings.',
    savedFav: (n) => `Saved "${n}" to favorites.`,
    alreadyOnWallFav: (n) => `"${n}" is already on the monitor wall.`,
    addedFav: (n) => `Added "${n}". Please set the start time.`,
    apiKeySaved: 'API Key saved. Start time will be auto-fetched next time you add a stream.',
    apiKeyCleared: 'API Key cleared.',
    maxStreams: (n) => `Maximum ${n} streams allowed.`,
    alreadyOnWallId: 'This stream is already on the monitor wall.',
    badUrl: 'Unrecognized URL. Please paste a YouTube live URL or 11-character video ID.',
    fetchFailed: (i) => `Stream ${i} failed to fetch start time: network error`,
    apiError: (m) => `API error: ${m}`,
    apiErrorLog: (i, m) => `Stream ${i} fetch failed: ${m}`,
    noLiveInfo: (i) => `Stream ${i}: No live streaming info found (may not be a live stream).`,
    noLiveInfoLog: (i) => `Stream ${i} no live info`,
    noTimeField: (i) => `Stream ${i}: API response missing time field.`,
    noTimeFieldLog: (i) => `Stream ${i} API missing time field`,
    actualStart: 'Actual start',
    scheduledStart: 'Scheduled start',
    fetchedTime: (i, l, t2) => `Stream ${i} ${l} time fetched: ${t2}`,
    fetchedTimeLog: (i, l, t2) => `Stream ${i} ${l}: ${t2}`,
    needApiKey: 'Please enter and save your YouTube Data API Key first.',
    loadTimeoutMsg: (i) => `Stream ${i} load timeout: check network or if the video allows embedding.`,
    playerError: (i, m) => `Stream ${i} failed to load: ${m}`,
    playerErrorLog: (i, m) => `Stream ${i} load error: ${m}`,
    needTwoStreams: 'Need at least 2 streams with start times and sync enabled to auto-align.',
    alignNoMaster: (t2) => `No audio source selected. Aligned to slowest stream at ${t2}.`,
    alignNoMasterLog: (t2) => `No master, aligned to slowest ${t2}`,
    alignManualLog: (i) => `Manual align, master stream ${i}`,
    alignDone: (i, t2) => `Aligned to master (stream ${i}); all synced to ${t2}. Use delay sliders for fine tuning.`,
    alignConstrained: (i, t2) => `Aligned to master (stream ${i}); constrained by live edge, synced to ${t2}.`,
    alignDoneLog: (t2) => `Aligned → ${t2}`,
    alignConstrainedLog: (t2) => `Aligned (constrained) → ${t2}`,
    audioSourceLog: (i, n) => `Audio source → stream ${i} (${n})`,
    allMutedLog: 'All muted',
    addStreamLog: (i, id, m) => `Added stream ${i}: ${id}${m ? ' (master)' : ''}`,
    removeStreamLog: (i, id, m) => `Removed stream ${i}: ${id}${m ? ' (was master)' : ''}`,
    muteOthersLog: 'Muted non-master streams',
    unmuteOthersLog: 'Unmuted non-master streams',
    stopSyncLog: (i) => `Stream ${i} sync stopped`,
    resumeSyncLog: (i) => `Stream ${i} sync resumed`,
    favPrompt: 'Name this channel (for future reference):',
    deleteFavConfirm: (n) => `Delete favorite "${n}"? This cannot be undone.`,
    masterPanelTitle: (i, n) => `Stream ${i} · ${n}`,
    ytErr2: 'Invalid video ID',
    ytErr5: 'HTML5 player error',
    ytErr100: 'Video not found, deleted, or private',
    ytErr101: 'Video owner has disabled embedding',
    ytErr150: 'Video owner has disabled embedding',
  },
};

let currentLang = localStorage.getItem('vtuberLang') || 'cn';

function t(key, ...args) {
  const dict = i18n[currentLang] || i18n.cn;
  const val = dict[key] !== undefined ? dict[key] : (i18n.cn[key] || key);
  return typeof val === 'function' ? val(...args) : val;
}

function applyTranslations() {
  const langLabels = { cn: '中文', jp: '日本語', en: 'English' };
  langBtn.textContent = langLabels[currentLang];
  document.querySelectorAll('.lang-option').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });

  // Generic text/placeholder/title sweeps
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });

  // State-driven buttons (override the generic sweep)
  playPauseAllBtn.textContent = allPlaying ? t('pauseAll') : t('playAll');
  muteOthersBtn.textContent = othersUnmuted ? t('muteOthers') : t('unmuteOthers');

  // Per-tile updates (corrects sync toggle text based on stream.synced state)
  streams.forEach(updateTileTranslations);

  // Master panel and favorites use t() internally
  updateMasterPanel();
  renderFavorites();
}

/** Update all translatable text inside a single tile */
function updateTileTranslations(stream) {
  const el = stream.el;
  const viewLabel = el.querySelector('.tile-view-label');
  if (viewLabel) viewLabel.textContent = t('view');

  const audioToggle = el.querySelector('.audio-toggle');
  if (audioToggle) audioToggle.title = t('audioToggleTitle');

  const delayLabel = el.querySelector('.tile-finetune-row label');
  if (delayLabel) delayLabel.textContent = t('delay');

  const decBtn = el.querySelector('.btn-delay-dec');
  if (decBtn) decBtn.title = t('delayDec');
  const incBtn = el.querySelector('.btn-delay-inc');
  if (incBtn) incBtn.title = t('delayInc');

  const removeBtn = el.querySelector('.btn-remove');
  if (removeBtn) { removeBtn.textContent = t('remove'); removeBtn.title = t('removeTitle'); }

  updateSyncUI(stream);
}

/* ============================================================
   状态 / streams
   ============================================================ */
const streams = [];
let apiReady = false;
let pendingBoot = [];

// Toggle button state variables (replaces string-based state detection)
let allPlaying = false;
let othersUnmuted = false;

/* ---------- YouTube IFrame API 就绪回调 ---------- */
let apiReadyWarnShown = false;

function onYtApiReady() {
  apiReady = true;
  if (apiReadyWarnShown) statusBar.hidden = true;
  pendingBoot.forEach((fn) => fn());
  pendingBoot = [];
}

if (window._ytReady) {
  onYtApiReady();
} else {
  window._ytQueue.push(onYtApiReady);
}

setTimeout(() => {
  if (!apiReady) {
    apiReadyWarnShown = true;
    setStatus(t('apiNotLoaded'), 'warn');
  }
}, 15000);

/* ---------- DOM 引用 ---------- */
const grid        = document.getElementById('grid');
const emptyState  = document.getElementById('emptyState');
const urlInput    = document.getElementById('urlInput');
const addBtn      = document.getElementById('addBtn');
const alignBtn    = document.getElementById('alignBtn');
const playPauseAllBtn  = document.getElementById('playPauseAllBtn');
const muteOthersBtn    = document.getElementById('muteOthersBtn');
const slotCount   = document.getElementById('slotCount');
const statusBar   = document.getElementById('statusBar');
const statusText  = document.getElementById('statusText');
const tileTemplate= document.getElementById('tileTemplate');
const apiKeyInput = document.getElementById('apiKeyInput');
const apiKeySave  = document.getElementById('apiKeySave');
const logSaveBtn  = document.getElementById('logSaveBtn');
const favoritesList = document.getElementById('favoritesList');
const masterTitle          = document.getElementById('masterTitle');
const masterFavBtn         = document.getElementById('masterFavBtn');
const masterStartTimeInput = document.getElementById('masterStartTimeInput');
const masterFetchTimeBtn   = document.getElementById('masterFetchTimeBtn');
const masterDataCurrent    = document.getElementById('masterDataCurrent');
const masterDataWall       = document.getElementById('masterDataWall');
const masterDataOffset     = document.getElementById('masterDataOffset');
const masterHint           = document.getElementById('masterHint');
const langBtn    = document.getElementById('langBtn');
const langMenu   = document.getElementById('langMenu');

/* ---------- 语言选择器 ---------- */
langBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  langMenu.hidden = !langMenu.hidden;
});

langMenu.addEventListener('click', (e) => {
  const btn = e.target.closest('.lang-option');
  if (!btn) return;
  currentLang = btn.dataset.lang;
  localStorage.setItem('vtuberLang', currentLang);
  langMenu.hidden = true;
  applyTranslations();
});

document.addEventListener('click', () => { langMenu.hidden = true; });

/* ---------- 事件日志（内存记录 + 文件下载） ---------- */
const logEntries = [];

function addLog(msg, type) {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  const date = `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
  const time = `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
  logEntries.push({ date, time, msg, type: type || '' });
  if (logEntries.length > 2000) logEntries.shift();
}

function downloadLog() {
  if (logEntries.length === 0) return;
  const lines = logEntries.map((e) => {
    const tag = e.type ? `[${e.type.toUpperCase()}] ` : '';
    return `${e.date} ${e.time}  ${tag}${e.msg}`;
  });
  const content = lines.join('\n');
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  a.download = `vsync-${now.getFullYear()}${pad(now.getMonth()+1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}.log`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

logSaveBtn.addEventListener('click', downloadLog);

/* ---------- 收藏夹 ---------- */
let favorites = [];
try {
  favorites = JSON.parse(localStorage.getItem('vtuberFavorites') || '[]');
} catch (e) {
  favorites = [];
}

function persistFavorites() {
  localStorage.setItem('vtuberFavorites', JSON.stringify(favorites));
}

function renderFavorites() {
  favoritesList.innerHTML = '';
  if (favorites.length === 0) {
    const hint = document.createElement('span');
    hint.className = 'favorites-empty-hint';
    hint.textContent = t('favoritesEmpty');
    favoritesList.appendChild(hint);
    return;
  }
  favorites.forEach((fav) => {
    const chip = document.createElement('span');
    chip.className = 'fav-chip';

    const loadBtn = document.createElement('button');
    loadBtn.type = 'button';
    loadBtn.className = 'fav-chip-load';
    loadBtn.textContent = fav.name;
    loadBtn.title = `${fav.videoId} · ${new Date(fav.savedAt).toLocaleString()}`;
    loadBtn.addEventListener('click', () => addFavoriteToWall(fav.id));

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'fav-chip-del';
    delBtn.textContent = '×';
    delBtn.title = t('favChipDelTitle');
    delBtn.addEventListener('click', () => deleteFavorite(fav.id));

    chip.appendChild(loadBtn);
    chip.appendChild(delBtn);
    favoritesList.appendChild(chip);
  });
}

function saveStreamAsFavorite(stream) {
  const title = stream._titleFromYT ? stream.title : '';
  const defaultName = title || stream.videoId;

  const existing = favorites.find((f) => f.videoId === stream.videoId);
  const name = window.prompt(t('favPrompt'), existing ? existing.name : defaultName);
  if (name === null) return;
  const finalName = name.trim() || defaultName;

  if (existing) {
    existing.name = finalName;
  } else {
    favorites.push({
      id: 'fav-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6),
      name: finalName,
      videoId: stream.videoId,
      savedAt: Date.now(),
    });
  }
  persistFavorites();
  renderFavorites();
  setStatus(t('savedFav', finalName), 'ok');
}

function addFavoriteToWall(id) {
  const fav = favorites.find((f) => f.id === id);
  if (!fav) return;
  if (streams.some((s) => s.videoId === fav.videoId)) {
    setStatus(t('alreadyOnWallFav', fav.name), 'warn');
    return;
  }
  addStream(fav.videoId);
  setStatus(t('addedFav', fav.name), 'ok');
}

function deleteFavorite(id) {
  const idx = favorites.findIndex((f) => f.id === id);
  if (idx === -1) return;
  const fav = favorites[idx];
  const ok = window.confirm(t('deleteFavConfirm', fav.name));
  if (!ok) return;
  favorites.splice(idx, 1);
  persistFavorites();
  renderFavorites();
}

renderFavorites();

/* ---------- YouTube Data API Key ---------- */
let ytApiKey = localStorage.getItem('ytApiKey') || '';
if (ytApiKey) apiKeyInput.value = ytApiKey;

const apiKeyBar    = document.getElementById('apiKeyBar');
const apiKeyToggle = document.getElementById('apiKeyToggle');

function toggleApiKeyBar() {
  apiKeyBar.hidden = !apiKeyBar.hidden;
  apiKeyToggle.classList.toggle('btn-ghost', apiKeyBar.hidden);
  apiKeyToggle.classList.toggle('active-toggle', !apiKeyBar.hidden);
}
apiKeyToggle.addEventListener('click', toggleApiKeyBar);

apiKeySave.addEventListener('click', () => {
  ytApiKey = apiKeyInput.value.trim();
  localStorage.setItem('ytApiKey', ytApiKey);
  setStatus(ytApiKey ? t('apiKeySaved') : t('apiKeyCleared'), 'ok');
  updateMasterPanel();
});

/* ---------- 工具函数 ---------- */
function toLocalDatetimeInputValue(ms) {
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` +
         `T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

/** 获取视频显示标题（loading/error 时返回对应语言的提示文字） */
function displayTitle(stream) {
  if (stream._titleFromYT) return stream.title;
  if (stream.title === '__loading__') return t('loading');
  if (stream.title === '__failed__')  return t('loadFailed');
  if (stream.title === '__timeout__') return t('loadTimedOut');
  return stream.videoId;
}

async function fetchStartTime(stream) {
  if (!ytApiKey) return;
  const isMaster = currentAudioSource() === stream;
  if (isMaster) { masterFetchTimeBtn.textContent = t('fetching'); masterFetchTimeBtn.disabled = true; }

  let data;
  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/videos?part=liveStreamingDetails&id=${stream.videoId}&key=${ytApiKey}`
    );
    data = await res.json();
  } catch {
    if (isMaster) { masterFetchTimeBtn.textContent = t('fetch'); masterFetchTimeBtn.disabled = false; }
    addLog(t('fetchFailed', stream.index), 'warn');
    return;
  }

  if (isMaster) { masterFetchTimeBtn.textContent = t('fetch'); masterFetchTimeBtn.disabled = false; }

  if (data.error) {
    setStatus(t('apiError', data.error.message), 'warn');
    addLog(t('apiErrorLog', stream.index, data.error.message), 'warn');
    return;
  }

  const details = data.items?.[0]?.liveStreamingDetails;
  if (!details) {
    setStatus(t('noLiveInfo', stream.index), 'warn');
    addLog(t('noLiveInfoLog', stream.index), 'warn');
    return;
  }

  const iso = details.actualStartTime || details.scheduledStartTime;
  if (!iso) {
    setStatus(t('noTimeField', stream.index), 'warn');
    addLog(t('noTimeFieldLog', stream.index), 'warn');
    return;
  }

  stream.startTimeMs = new Date(iso).getTime();
  updateMasterPanel();

  const label = details.actualStartTime ? t('actualStart') : t('scheduledStart');
  setStatus(t('fetchedTime', stream.index, label, fmtWallClock(stream.startTimeMs)), 'ok');
  addLog(t('fetchedTimeLog', stream.index, label, fmtWallClock(stream.startTimeMs)), 'ok');

  autoAlign({ quiet: true });
}

function parseVideoId(raw) {
  const s = raw.trim();
  if (!s) return null;
  if (/^[a-zA-Z0-9_-]{11}$/.test(s)) return s;
  const patterns = [
    /[?&]v=([a-zA-Z0-9_-]{11})/,
    /youtu\.be\/([a-zA-Z0-9_-]{11})/,
    /live\/([a-zA-Z0-9_-]{11})/,
    /embed\/([a-zA-Z0-9_-]{11})/,
  ];
  for (const p of patterns) {
    const m = s.match(p);
    if (m) return m[1];
  }
  return null;
}

function fmtDuration(sec) {
  if (sec == null || isNaN(sec)) return '–';
  const s = Math.floor(sec % 60);
  const m = Math.floor(sec / 60) % 60;
  const h = Math.floor(sec / 3600);
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

function fmtWallClock(ms) {
  if (ms == null || isNaN(ms)) return '–';
  const d = new Date(ms);
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

function setStatus(msg, kind) {
  statusBar.hidden = false;
  statusBar.className = 'status-bar' + (kind ? ' ' + kind : '');
  statusText.textContent = msg;
}

function wallClockOf(stream) {
  if (!stream.ready || stream.startTimeMs == null) return null;
  let played = 0;
  try { played = stream.player.getCurrentTime() || 0; } catch (e) { return null; }
  return stream.startTimeMs + (played + stream.fineOffset) * 1000;
}

/* ============================================================
   自动墙钟对齐
   ============================================================ */
function alignToBase(usable, base) {
  usable.forEach((s) => {
    const wc = wallClockOf(s);
    if (wc == null) return;
    const diffSec = (wc - base) / 1000;
    if (Math.abs(diffSec) < 0.05) return;
    let target = 0;
    try { target = s.player.getCurrentTime() - diffSec; } catch (e) { return; }
    if (target < 0) target = 0;
    try {
      s.player.seekTo(target, true);
      s.player.playVideo();
    } catch (e) {}
  });
}

function maxDriftSec(usable) {
  if (usable.length < 2) return 0;
  const clocks = usable.map((s) => wallClockOf(s));
  return (Math.max(...clocks) - Math.min(...clocks)) / 1000;
}

let aligning = false;
let lastAlignAt = 0;

function autoAlign(opts = {}) {
  const quiet = !!opts.quiet;
  if (aligning) return;

  const usable = streams.filter((s) => s.synced && wallClockOf(s) != null);
  if (usable.length < 2) {
    if (!quiet) setStatus(t('needTwoStreams'), 'warn');
    return;
  }

  aligning = true;
  lastAlignAt = Date.now();
  const master = usable.find((s) => !s.muted);

  if (!master) {
    const base = Math.min(...usable.map((s) => wallClockOf(s)));
    alignToBase(usable, base);
    setStatus(t('alignNoMaster', fmtWallClock(base)), 'ok');
    addLog(t('alignNoMasterLog', fmtWallClock(base)), 'ok');
    aligning = false;
    return;
  }

  if (!quiet) addLog(t('alignManualLog', master.index));

  const masterWC = wallClockOf(master);
  alignToBase(usable, masterWC);

  setTimeout(() => {
    const stillUsable = usable.filter((s) => wallClockOf(s) != null);
    if (stillUsable.length < 2) { aligning = false; return; }
    const base = Math.min(...stillUsable.map((s) => wallClockOf(s)));
    alignToBase(stillUsable, base);
    const constrained = Math.abs(base - masterWC) > 1000;
    setStatus(
      constrained
        ? t('alignConstrained', master.index, fmtWallClock(base))
        : t('alignDone', master.index, fmtWallClock(base)),
      'ok'
    );
    addLog(
      constrained
        ? t('alignConstrainedLog', fmtWallClock(base))
        : t('alignDoneLog', fmtWallClock(base)),
      'ok'
    );
    aligning = false;
  }, 1500);
}

setInterval(() => {
  if (Date.now() - lastAlignAt < 5000) return;
  const usable = streams.filter((s) => s.synced && wallClockOf(s) != null);
  if (maxDriftSec(usable) > 1) {
    autoAlign({ quiet: true });
  }
}, 3000);

/* ============================================================
   布局
   ============================================================ */
function updateGridLayout() {
  const master = currentAudioSource();
  const others = streams.filter((s) => s !== master);

  if (!master || others.length === 0) {
    grid.style.gridTemplateColumns = '';
    grid.style.gridTemplateRows = '';
    streams.forEach((s) => {
      s.el.style.gridColumn = '';
      s.el.style.gridRow = '';
    });
    return;
  }

  if (others.length <= 2) {
    grid.style.gridTemplateColumns = '1fr 1fr';
    grid.style.gridTemplateRows = `repeat(${others.length}, 1fr)`;
    master.el.style.gridColumn = '1';
    master.el.style.gridRow = `1 / span ${others.length}`;
    others.forEach((s, i) => {
      s.el.style.gridColumn = '2';
      s.el.style.gridRow = String(i + 1);
    });
  } else {
    const rows = Math.ceil(others.length / 2);
    grid.style.gridTemplateColumns = '2fr 1fr 1fr';
    grid.style.gridTemplateRows = `repeat(${rows}, 1fr)`;
    master.el.style.gridColumn = '1';
    master.el.style.gridRow = `1 / span ${rows}`;
    others.forEach((s, i) => {
      const isLastAlone = i === others.length - 1 && others.length % 2 !== 0;
      s.el.style.gridColumn = isLastAlone ? '2 / span 2' : String(2 + (i % 2));
      s.el.style.gridRow = String(Math.floor(i / 2) + 1);
    });
  }
}

/* ============================================================
   音频单选
   ============================================================ */
function updateSyncUI(stream) {
  stream.el.dataset.synced = String(stream.synced);
  const btn = stream.el.querySelector('.btn-sync-toggle');
  if (btn) {
    btn.textContent = stream.synced ? t('stopSync') : t('resumeSync');
    btn.title = t('syncToggleTitle');
  }
}

function setAudioSource(targetId) {
  streams.forEach((s) => {
    const isTarget = s.id === targetId;
    const wasMaster = !s.muted;
    const shouldUnmute = isTarget && s.muted;
    s.muted = !shouldUnmute;
    const isMaster = !s.muted;

    if (isMaster && !wasMaster) {
      s.syncedBeforeMaster = s.synced;
      s.synced = true;
      updateSyncUI(s);
    } else if (!isMaster && wasMaster) {
      s.synced = s.syncedBeforeMaster;
      updateSyncUI(s);
    }

    if (!s.ready) return;
    try {
      if (s.muted) { s.player.mute(); }
      else { s.player.unMute(); s.player.setVolume(100); }
    } catch (e) {}
    s.el.dataset.muted = String(s.muted);
  });
  const newMaster = currentAudioSource();
  if (newMaster) addLog(t('audioSourceLog', newMaster.index, displayTitle(newMaster)));
  else addLog(t('allMutedLog'));
  updateMasterPanel();
  updateGridLayout();
}

function currentAudioSource() {
  return streams.find((s) => !s.muted) || null;
}

function updateMasterPanel() {
  const master = currentAudioSource();
  if (!master) {
    masterHint.hidden = false;
    masterTitle.textContent = t('noneSelected');
    masterFavBtn.disabled = true;
    masterStartTimeInput.disabled = true;
    masterStartTimeInput.value = '';
    masterFetchTimeBtn.disabled = true;
    return;
  }
  masterHint.hidden = true;
  masterTitle.textContent = t('masterPanelTitle', master.index, displayTitle(master));
  masterFavBtn.disabled = false;
  masterStartTimeInput.disabled = false;
  masterStartTimeInput.value = master.startTimeMs != null ? toLocalDatetimeInputValue(master.startTimeMs) : '';
  masterFetchTimeBtn.disabled = !ytApiKey;
}

masterFavBtn.addEventListener('click', () => {
  const master = currentAudioSource();
  if (!master) return;
  saveStreamAsFavorite(master);
});

masterStartTimeInput.addEventListener('change', () => {
  const master = currentAudioSource();
  if (!master) return;
  const v = masterStartTimeInput.value;
  master.startTimeMs = v ? new Date(v).getTime() : null;
  if (master.startTimeMs != null) autoAlign({ quiet: true });
});

masterFetchTimeBtn.addEventListener('click', () => {
  const master = currentAudioSource();
  if (!master) return;
  if (!ytApiKey) {
    setStatus(t('needApiKey'), 'warn');
    return;
  }
  fetchStartTime(master);
});

/* ============================================================
   添加 / 移除视角
   ============================================================ */
function renumberStreams() {
  streams.forEach((s, i) => {
    s.index = i + 1;
    s.el.querySelector('.tile-index').textContent = i + 1;
  });
}

function addStream(videoId) {
  if (streams.length >= MAX_STREAMS) {
    setStatus(t('maxStreams', MAX_STREAMS), 'warn');
    return;
  }

  const id = 'stream-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);

  const frag = tileTemplate.content.cloneNode(true);
  const el = frag.querySelector('.tile');
  el.dataset.streamId = id;

  const host = el.querySelector('.player-host');
  host.id = 'host-' + id;

  const stream = {
    id, videoId, index: 0, el,
    player: null, ready: false,
    startTimeMs: null,
    fineOffset: 0,
    muted: true,
    synced: false,
    syncedBeforeMaster: false,
    title: '__loading__',
    _titleFromYT: false,
  };
  streams.push(stream);

  const becomesMaster = !currentAudioSource();
  if (becomesMaster) {
    stream.muted = false;
    el.dataset.muted = 'false';
    stream.syncedBeforeMaster = stream.synced;
    stream.synced = true;
  }

  if (emptyState.parentNode) emptyState.parentNode.removeChild(emptyState);
  grid.appendChild(el);
  renumberStreams();
  updateGridMeta();
  wireTileControls(stream);
  updateGridLayout();
  addLog(t('addStreamLog', stream.index, videoId, becomesMaster), 'ok');

  const boot = () => createPlayer(stream, host.id);
  if (apiReady) boot(); else pendingBoot.push(boot);

  fetchStartTime(stream);
}

const YT_ERROR_KEYS = {
  2: 'ytErr2', 5: 'ytErr5', 100: 'ytErr100', 101: 'ytErr101', 150: 'ytErr150',
};

function createPlayer(stream, hostId) {
  const loadTimeout = setTimeout(() => {
    if (!stream.ready) {
      stream.title = '__timeout__';
      setStatus(t('loadTimeoutMsg', stream.index), 'warn');
    }
  }, 12000);

  stream.player = new YT.Player(hostId, {
    videoId: stream.videoId,
    playerVars: {
      autoplay: 1,
      mute: 1,
      controls: 1,
      rel: 0,
      modestbranding: 1,
    },
    events: {
      onReady: (e) => {
        clearTimeout(loadTimeout);
        stream.ready = true;
        if (stream.muted) { e.target.mute(); }
        else { e.target.unMute(); e.target.setVolume(100); }
        try {
          const data = e.target.getVideoData();
          if (data && data.title) {
            stream.title = data.title;
            stream._titleFromYT = true;
          } else {
            stream.title = stream.videoId;
          }
        } catch (err) {
          stream.title = stream.videoId;
        }
        updateMasterPanel();
        if (stream.startTimeMs != null) autoAlign({ quiet: true });
      },
      onError: (e) => {
        clearTimeout(loadTimeout);
        const key = YT_ERROR_KEYS[e.data];
        const msg = key ? t(key) : `unknown error (code ${e.data})`;
        stream.title = '__failed__';
        setStatus(t('playerError', stream.index, msg), 'warn');
        addLog(t('playerErrorLog', stream.index, msg), 'warn');
      },
    },
  });
}

function removeStream(id) {
  const i = streams.findIndex((s) => s.id === id);
  if (i === -1) return;
  const stream = streams[i];
  const wasMaster = !stream.muted;
  addLog(t('removeStreamLog', stream.index, stream.videoId, wasMaster));
  try { stream.player && stream.player.destroy(); } catch (e) {}
  stream.el.remove();
  streams.splice(i, 1);
  renumberStreams();
  updateGridMeta();
  if (wasMaster && streams.length > 0) {
    setAudioSource(streams[0].id);
  } else {
    updateMasterPanel();
  }
  if (streams.length === 0) {
    grid.appendChild(emptyState);
  }
  updateGridLayout();
}

/* ---------- 绑定单个视角的控件 ---------- */
function wireTileControls(stream) {
  const el = stream.el;

  el.querySelector('.audio-toggle').addEventListener('click', () => {
    setAudioSource(stream.id);
  });

  el.querySelector('.btn-remove').addEventListener('click', () => {
    removeStream(stream.id);
  });

  const fineSlider = el.querySelector('.tile-fine-slider');
  const fineValue  = el.querySelector('.tile-fine-value');

  function updateFineDisplay() {
    fineSlider.value = stream.fineOffset;
    fineValue.textContent = (stream.fineOffset >= 0 ? '+' : '') + stream.fineOffset.toFixed(1) + 's';
  }

  fineSlider.addEventListener('input', () => {
    stream.fineOffset = parseFloat(fineSlider.value);
    fineValue.textContent = (stream.fineOffset >= 0 ? '+' : '') + stream.fineOffset.toFixed(1) + 's';
  });
  fineSlider.addEventListener('change', () => {
    autoAlign({ quiet: true });
  });

  const syncToggleBtn = el.querySelector('.btn-sync-toggle');
  updateSyncUI(stream);
  syncToggleBtn.addEventListener('click', () => {
    stream.synced = !stream.synced;
    updateSyncUI(stream);
    addLog(stream.synced ? t('resumeSyncLog', stream.index) : t('stopSyncLog', stream.index));
  });

  el.querySelector('.btn-delay-dec').addEventListener('click', () => {
    stream.fineOffset = Math.max(-20, parseFloat((stream.fineOffset - 0.1).toFixed(1)));
    updateFineDisplay();
    autoAlign({ quiet: true });
  });
  el.querySelector('.btn-delay-inc').addEventListener('click', () => {
    stream.fineOffset = Math.min(20, parseFloat((stream.fineOffset + 0.1).toFixed(1)));
    updateFineDisplay();
    autoAlign({ quiet: true });
  });

  // Apply current language to the new tile
  updateTileTranslations(stream);
}

/* ---------- 网格计数 / 按钮可用性 ---------- */
function updateGridMeta() {
  const n = streams.length;
  grid.dataset.count = String(n);
  slotCount.textContent = `${n} / ${MAX_STREAMS}`;
  addBtn.disabled = n >= MAX_STREAMS;
  alignBtn.disabled = n < 2;
  playPauseAllBtn.disabled = n < 1;
  muteOthersBtn.disabled = n < 1;
}

/* ============================================================
   实时刷新时间数据面板
   ============================================================ */
function refreshData() {
  const clocks = streams
    .map((s) => ({ s, wc: wallClockOf(s) }))
    .filter((c) => c.wc != null);
  const base = clocks.length ? Math.min(...clocks.map((c) => c.wc)) : null;

  const master = currentAudioSource();
  if (!master || !master.ready) {
    masterDataCurrent.textContent = '–';
    masterDataWall.textContent = '–';
    masterDataOffset.textContent = '–';
    masterDataOffset.className = 'data-offset';
    return;
  }

  let cur = null;
  try { cur = master.player.getCurrentTime(); } catch (e) {}
  masterDataCurrent.textContent = fmtDuration(cur);

  const wc = wallClockOf(master);
  masterDataWall.textContent = fmtWallClock(wc);

  if (wc != null && base != null) {
    const diff = (wc - base) / 1000;
    masterDataOffset.textContent = (diff >= 0 ? '+' : '') + diff.toFixed(1) + 's';
    masterDataOffset.className = 'data-offset ' + (Math.abs(diff) <= 1 ? 'sync' : 'drift');
  } else {
    masterDataOffset.textContent = t('fillStartTime');
    masterDataOffset.className = 'data-offset';
  }
}
setInterval(refreshData, 500);

/* ============================================================
   全局事件
   ============================================================ */
function handleAdd() {
  const id = parseVideoId(urlInput.value);
  if (!id) {
    setStatus(t('badUrl'), 'warn');
    return;
  }
  if (streams.some((s) => s.videoId === id)) {
    setStatus(t('alreadyOnWallId'), 'warn');
    return;
  }
  addStream(id);
  urlInput.value = '';
  statusBar.hidden = true;
}

addBtn.addEventListener('click', handleAdd);
urlInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') handleAdd(); });
alignBtn.addEventListener('click', autoAlign);

muteOthersBtn.addEventListener('click', () => {
  const master = currentAudioSource();
  streams.forEach((s) => {
    if (s === master) return;
    if (!s.ready) return;
    try {
      if (othersUnmuted) { s.player.mute(); }
      else { s.player.unMute(); s.player.setVolume(100); }
    } catch (e) {}
  });
  othersUnmuted = !othersUnmuted;
  muteOthersBtn.textContent = othersUnmuted ? t('muteOthers') : t('unmuteOthers');
  addLog(othersUnmuted ? t('unmuteOthersLog') : t('muteOthersLog'));
});

playPauseAllBtn.addEventListener('click', () => {
  if (!allPlaying) {
    streams.forEach((s) => { try { s.ready && s.player.playVideo(); } catch (e) {} });
    allPlaying = true;
  } else {
    streams.forEach((s) => { try { s.ready && s.player.pauseVideo(); } catch (e) {} });
    allPlaying = false;
  }
  playPauseAllBtn.textContent = allPlaying ? t('pauseAll') : t('playAll');
});

/* ---------- 初始化翻译 ---------- */
applyTranslations();
