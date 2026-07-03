# VSync

[中文](#中文) · [日本語](#日本語) · [English](#english)

---

## 中文

VTuber 联动多视角墙钟同步监控工具。同时打开多路直播，以「现实时刻」为基准自动对齐所有画面，让联动的每个视角始终处于同一时间点。

### 快速启动

双击 **`VSync.bat`**，浏览器会自动打开 `http://localhost:8000/`。

> 后台会启动一个本地 PowerShell HTTP 服务器（`server.ps1`），关闭浏览器标签页不会停止服务器，需要时在任务管理器里结束 `powershell` 进程即可。

### 功能

**多视角管理**
- 粘贴 YouTube 直播链接或视频 ID，最多同时监控 **6 路**
- 第一路自动成为主视角（音频源），其余默认静音
- 点击视角右上角的喇叭图标切换音频源；再次点击同一路取消，全部静音

**墙钟对齐**

每路直播的「现实时刻」= 开播时间 + 已播秒数 + 手动迟延补偿。

| 操作 | 说明 |
|------|------|
| 填写开播时间 | 在主视角控制台手动输入，或点「获取」自动拉取（需 API Key） |
| 自动墙钟对齐 | 两步对齐：先 seek 到主视角时刻，1.5 秒后以最落后的一路为基准再对齐一次 |
| 迟延滑块 | 每路独立，补偿直播 DVR 零点漂移或 seek 残差，范围 ±20 秒 |
| 漂移自动修正 | 后台每 3 秒检测，偏差超过 1 秒自动静默触发一次对齐（对齐后 5 秒冷却） |

**其他**
- 每路可单独「停止同步」，不参与自动对齐（虚线边框提示）
- 常看频道可收藏，下次一键添加到监控墙
- 所有操作记录在内存中，点「保存日志」下载为 `.log` 文件
- 顶栏右侧支持切换 **中文 / 日本語 / English**

### YouTube Data API Key（可选）

填写后，添加视角时自动获取直播开播时间，无需手动输入。

1. 打开 [Google Cloud Console](https://console.cloud.google.com/)
2. 创建项目 → 启用 **YouTube Data API v3**
3. 创建 API 密钥，粘贴到顶栏「API Key」栏并保存

### 文件结构

```
VSync/
├── index.html      # 页面结构
├── app.js          # 核心逻辑（墙钟对齐、播放器管理、i18n）
├── style.css       # 樱花粉主题样式
├── server.ps1      # 本地 HTTP 服务器（PowerShell）
└── VSync.bat       # 一键启动脚本
```

---

## 日本語

VTuber コラボの多視点ウォールクロック同期ツール。複数の配信を同時に開き、「現実時刻」を基準に全画面を自動同期することで、コラボの各視点を常に同じ時間軸で視聴できます。

### 起動方法

**`VSync.bat`** をダブルクリックすると、ブラウザが自動で `http://localhost:8000/` を開きます。

> バックグラウンドでローカル PowerShell HTTP サーバー（`server.ps1`）が起動します。ブラウザのタブを閉じてもサーバーは停止しません。終了する場合はタスクマネージャーから `powershell` プロセスを終了してください。

### 機能

**多視点管理**
- YouTube 配信 URL または動画 ID を貼り付けて追加、最大 **6 視点** まで同時監視
- 最初の視点が自動的にメイン視点（オーディオソース）になり、他はデフォルトでミュート
- 右上のスピーカーアイコンでオーディオソースを切り替え、同じ視点を再クリックで全ミュート

**ウォールクロック同期**

各配信の「現実時刻」= 開始時刻 + 経過秒数 + 手動遅延補正。

| 操作 | 説明 |
|------|------|
| 開始時刻の入力 | メイン視点パネルに手動入力、または「取得」ボタンで自動取得（API Key 必要） |
| 自動ウォールクロック同期 | 2 段階同期：まずメイン視点の時刻に seek、1.5 秒後に最も遅れた視点を基準に再同期 |
| 遅延スライダー | 各視点独立、DVR ゼロ点ずれや seek 残差を補正、範囲 ±20 秒 |
| 自動ドリフト修正 | バックグラウンドで 3 秒ごとに検出、1 秒超のずれで自動同期（同期後 5 秒クールダウン） |

**その他**
- 各視点ごとに「同期停止」が可能（点線枠で表示）
- よく見るチャンネルをお気に入り登録、ワンクリックで監視ウォールに追加
- 全操作をメモリに記録、「ログ保存」ボタンで `.log` ファイルをダウンロード
- トップバー右側で **中文 / 日本語 / English** に切り替え可能

### YouTube Data API Key（任意）

設定すると視点追加時に配信開始時刻を自動取得します。

1. [Google Cloud Console](https://console.cloud.google.com/) を開く
2. プロジェクトを作成 → **YouTube Data API v3** を有効化
3. API キーを作成し、トップバーの「API Key」欄に貼り付けて保存

### ファイル構成

```
VSync/
├── index.html      # ページ構造
├── app.js          # コアロジック（ウォールクロック同期・プレーヤー管理・i18n）
├── style.css       # 桜ピンクテーマ
├── server.ps1      # ローカル HTTP サーバー（PowerShell）
└── VSync.bat       # ワンクリック起動スクリプト
```

---

## English

A multi-stream wall clock sync tool for VTuber collabs. Open multiple live streams simultaneously and automatically align all views to the same real-world timestamp, keeping every perspective in perfect sync.

### Getting Started

Double-click **`VSync.bat`** — your browser will open `http://localhost:8000/` automatically.

> A local PowerShell HTTP server (`server.ps1`) runs in the background. Closing the browser tab does not stop the server. To shut it down, end the `powershell` process in Task Manager.

### Features

**Multi-stream Management**
- Paste a YouTube live URL or video ID to add a stream — up to **6 streams** at once
- The first stream automatically becomes the master (audio source); others are muted by default
- Click the speaker icon on any stream to switch the audio source; click the active one again to mute all

**Wall Clock Alignment**

Each stream's "wall clock" = stream start time + elapsed seconds + manual delay offset.

| Action | Description |
|--------|-------------|
| Set start time | Enter manually in the master panel, or click "Fetch" to auto-retrieve (requires API Key) |
| Auto Align | Two-step: first seeks all streams to the master's wall clock, then 1.5 s later re-aligns to the slowest stream |
| Delay slider | Per-stream fine tuning to compensate for DVR drift or seek residuals, range ±20 s |
| Auto drift correction | Background check every 3 s; silently triggers alignment when drift exceeds 1 s (5 s cooldown after each align) |

**Other**
- Each stream can individually "stop sync" to opt out of auto-alignment (shown with a dashed border)
- Favorite frequently-watched channels for one-click re-adding to the monitor wall
- All events are logged in memory; click "Save Log" to download as a `.log` file
- Switch between **中文 / 日本語 / English** from the top bar

### YouTube Data API Key (optional)

When configured, start times are fetched automatically when adding a stream — no manual entry needed.

1. Open [Google Cloud Console](https://console.cloud.google.com/)
2. Create a project → enable **YouTube Data API v3**
3. Create an API key, paste it into the "API Key" field in the top bar, and save

### File Structure

```
VSync/
├── index.html      # Page structure
├── app.js          # Core logic (wall clock alignment, player management, i18n)
├── style.css       # Sakura pink theme
├── server.ps1      # Local HTTP server (PowerShell)
└── VSync.bat       # One-click launcher
```
