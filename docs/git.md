# Git

- [Git 官方文件](https://git-scm.com/doc)
- [GitHub](https://github.com/)

## 版本控制是什麼

寫程式時，我們很容易遇到這些困擾：改壞了想回到昨天的樣子、想嘗試新功能又怕弄亂原本能跑的程式、多人同時修改同一份檔案互相覆蓋。**版本控制（Version Control）** 就是用來解決這些問題：它會記錄每一次修改的內容、時間與原因，讓你隨時能回到任何一個過去的狀態。

### Git 與 GitHub 的差別

| | Git | GitHub |
| --- | --- | --- |
| 是什麼 | 安裝在你電腦上的**版本控制工具** | 放在網路上的**程式碼代管平台** |
| 負責什麼 | 記錄修改歷史、建立分支與合併 | 把 Git 倉庫放到雲端，方便備份、協作與分享 |
| 需要網路嗎 | 不需要，在本機就能完整使用 | 需要 |

簡單說：**Git 是工具，GitHub 是放 Git 倉庫的地方**。同類型的平台還有 GitLab、Bitbucket。

### 分散式的概念

Git 是「分散式」的版本控制：每個人的電腦上都有一份**完整的倉庫與歷史**，而不是只有雲端那一份。所以你可以離線 commit、建立分支，要分享時才與遠端同步。

## 核心概念

理解 Git 最重要的是搞清楚：**檔案會在四個地方之間流動**。

```txt
 工作目錄  Working Directory
    │  git add
    ▼
 暫存區    Staging Area
    │  git commit
    ▼
 本地倉庫  Local Repository
    │             ▲
    │ git push    │ git pull / git fetch
    ▼             │
 遠端倉庫  Remote（如 GitHub）
```

| 區域 | 意義 | 類比 |
| --- | --- | --- |
| 工作目錄 | 你正在編輯的檔案 | 書桌上攤開的稿子 |
| 暫存區（Index） | 挑出「這次要記錄」的修改 | 把要寄的文件放進信封 |
| 本地倉庫 | 已經存檔的歷史紀錄（commit） | 信封封好、蓋上郵戳存檔 |
| 遠端倉庫 | 放在 GitHub 的那一份 | 寄到雲端的備份 |

::: tip 為什麼要有「暫存區」？
因為一次的修改可能包含好幾件不相干的事。暫存區讓你可以**只挑其中一部分**放進這次的 commit，讓每個 commit 都只做一件事，日後回頭查看歷史會清楚很多。
:::

每一次 **commit** 就是專案的一張「快照」，並且會指向前一個 commit，串成一條歷史鏈：

```txt
A ── B ── C ── D   ← main（目前所在的分支）
                ↑
               HEAD（你現在的位置）
```

- **commit**：一個版本，有唯一的雜湊編號（如 `a1b2c3d`）、作者、時間與訊息。
- **HEAD**：目前所在的位置，通常指向目前分支的最新 commit。`HEAD^` 代表「HEAD 的上一個 commit」。
- **branch（分支）**：指向某個 commit 的名牌，會隨著新的 commit 向前移動。

## 先備知識：終端機基本指令

Git 主要在終端機（命令列）中操作。Windows 建議安裝 **Git Bash**，它不但包含 Git，還讓你能用 Linux／Mac 的指令。

```bash
pwd               # 目前在哪個資料夾
ls                # 列出目前資料夾的內容（cmd 是 dir）
cd 資料夾名稱      # 進入資料夾
cd ..             # 回到上一層（注意是兩個點）
mkdir myFolder    # 建立資料夾
touch readme.txt  # 建立空白檔案（cmd 用 type nul > 檔名）
clear             # 清除畫面（cmd 是 cls）
```

按下 `Ctrl + C` 可以強制中止正在執行的指令。

::: warning 注意
- Unix 指令（`ls`、`touch` 等）要在 Git Bash 內才能用，PowerShell 與 cmd 的指令不太一樣。
- `rmdir` 只能刪除**空的**資料夾。
:::

## 開始使用 Git

### 安裝與初次設定

安裝完成後，先確認版本，再設定你的身分。每一個 commit 都會記錄作者，所以第一次使用一定要設定：

```bash
git version                                   # 確認安裝成功並查詢版本

git config --global user.name "你的名字"       # 設定全域使用者名稱
git config --global user.email "你的email"     # 設定全域使用者 email

git config --list                             # 查詢目前所有設定
```

`--global` 代表這台電腦上所有倉庫都使用這組設定。

### 建立倉庫

要讓一個資料夾被 Git 管理，有兩種起點：

```bash
# 情況一：從零開始，把現有資料夾變成 Git 倉庫
cd myProject
git init

# 情況二：複製一個已經存在於遠端的倉庫
git clone 遠端倉庫網址
```

`git init` 會在資料夾內建立隱藏的 `.git` 目錄，所有歷史紀錄都存在這裡。

## 日常工作流程

這是每天都會重複的循環：**修改檔案 → 查看狀態 → 加入暫存 → 提交**。

### 一個完整的例子

```bash
git status                       # 1. 看看現在有哪些檔案被修改
git add main.js                  # 2. 把 main.js 加入暫存區
git commit -m "新增登入功能"       # 3. 把暫存區的內容提交成一個版本
git log                          # 4. 查看歷史紀錄
```

### 查看狀態與歷史

```bash
git status          # 目前狀態：哪些檔案已修改、哪些已暫存、哪些尚未被追蹤
git log             # 顯示完整的歷史紀錄
git log --oneline   # 每個 commit 只顯示一行，比較好讀
```

`git status` 是最常用的指令，也最值得養成習慣：**不確定現在狀況時，先下 `git status`**，它還會貼心地告訴你下一步可以用什麼指令。

### 加入與提交

```bash
git add main.js              # 只加入單一檔案
git add .                    # 加入目前資料夾底下全部的修改

git commit -m "更新訊息"      # 提交，並附上說明
```

::: tip 好的 commit 訊息
- 一個 commit 只做一件事，訊息說明「做了什麼、為什麼」。
- 例如「修正登入頁面在手機上跑版」，比「修改」或「update」有用得多。
:::

### 不想被追蹤的檔案：.gitignore

有些檔案不該放進版本控制，例如 `node_modules/`、編譯後的輸出、含有密碼的設定檔。在專案根目錄建立 `.gitignore`，把它們列進去，Git 就會忽略：

```txt
node_modules
dist
.env
```

## 後悔藥：還原與修正

寫程式難免出錯，Git 提供了各種「後悔」的方式。要選哪一個，取決於**錯誤發生在哪個階段**：

```txt
還沒 add          →  丟棄修改（git checkout 檔案）
已經 add，還沒 commit  →  取消暫存（git reset HEAD）
已經 commit         →  修改或刪除這個 commit（amend / reset）
```

### 情境一：改壞了檔案，想回到上次 commit 的樣子

```bash
git checkout main.js     # 把單一檔案恢復到最新 commit 的狀態
git reset --hard         # 把整個目錄與暫存區都還原到最後一次 commit
```

### 情境二：不小心 add 了不該加的檔案

```bash
git reset HEAD             # 全部檔案取消暫存
git reset HEAD main.js     # 只取消單一檔案的暫存
```

檔案內容不會被動到，只是從暫存區拿出來。

### 情境三：commit 的訊息寫錯，或漏了檔案

```bash
git add 漏掉的檔案
git commit --amend         # 把內容補進「最近一次」commit，也可以順便改訊息
```

### 情境四：想刪除最近一次 commit

```bash
git reset --soft HEAD^     # 刪除 commit，但保留修改內容（仍在暫存區）
git reset --hard HEAD^     # 刪除 commit，連修改內容也一起丟掉
```

| 指令 | commit | 暫存區 | 工作目錄的修改 |
| --- | --- | --- | --- |
| `reset --soft` | 刪除 | 保留 | 保留 |
| `reset --mixed`（預設） | 刪除 | 清空 | 保留 |
| `reset --hard` | 刪除 | 清空 | **丟棄** |

### 情境五：刪錯了，想救回來

```bash
git reset --hard ORIG_HEAD   # 還原到 reset 之前的位置
```

::: danger 小心 --hard
`git reset --hard` 會直接丟棄尚未 commit 的修改，**而且無法復原**。使用前先用 `git status` 確認，有疑慮就先 `git stash` 備份起來。
:::

::: info 新版的指令
Git 2.23 之後新增了 `git restore` 與 `git switch`，把 `git checkout` 一個指令身兼多職（還原檔案、切換分支）的情況拆開，語意更清楚。上面的寫法在所有版本都能使用；新版的對應如下：

```bash
git restore main.js             # 等同 git checkout main.js（丟棄修改）
git restore --staged main.js    # 等同 git reset HEAD main.js（取消暫存）
git switch dev                  # 等同 git checkout dev（切換分支）
```
:::

## 分支與合併

**分支（branch）** 讓你在不影響主線的前提下，獨立開發新功能或修 bug，做完再合併回來。這是 Git 最強大的功能。

### 為什麼需要分支

```txt
            ┌── D ── E        ← feature（新功能，在這條線上放心實驗）
            │
A ── B ── C ─── F ── G        ← main（主線保持穩定，持續可用）
```

主線永遠維持可以運作的狀態，新功能在自己的分支開發，完成並測試後才合併。

### 分支的基本操作

```bash
git branch                # 顯示所有本地分支（目前所在的前面有 *）
git branch dev            # 建立名為 dev 的新分支
git checkout dev          # 切換到 dev 分支
git checkout -b dev       # 建立並切換（上面兩行合併成一行）
git merge dev             # 把 dev 分支合併到「目前所在的分支」
git branch -d dev         # 刪除 dev 分支（已合併才能刪）
```

::: warning 合併的方向
`git merge dev` 是「把 dev **合併進目前所在的分支**」。所以要把功能合併回主線，要**先切換到 main，再執行 merge**。
:::

### 一個標準的分支流程

```bash
git checkout -b feature/login      # 1. 從主線開出新分支
# ... 修改、add、commit（可以多次）...
git checkout main                  # 2. 完成後切回主線
git merge feature/login            # 3. 把功能合併進來
git branch -d feature/login        # 4. 刪除用完的分支
```

### 兩種合併方式

當主線在你開分支之後**沒有新的 commit**，Git 只要把指標往前移動就好，稱為**快進合併（Fast-forward）**，歷史是一條直線，看不出曾經有分支。

如果你想**保留「這裡曾經合併過分支」的紀錄**，可以加上 `--no-ff`，Git 會多建立一個合併用的 commit：

```bash
git merge --no-ff -m "合併登入功能" feature/login
```

```txt
快進合併（預設）：A ── B ── C ── D ── E
不快進（--no-ff）：A ── B ───────────── M     ← M 是合併 commit，
                          └── D ── E ──┘        能看出 D、E 來自分支
```

### 衝突（Conflict）

如果兩個分支修改了**同一個檔案的同一處**，Git 無法自動決定要留哪一個，就會停下來要求你處理，檔案裡會出現標記：

```txt
<<<<<<< HEAD
目前分支的內容
=======
要合併進來的分支的內容
>>>>>>> dev
```

處理步驟：

1. 打開有衝突的檔案，決定要保留哪一邊（或兩邊都改），並**刪除** `<<<<<<<`、`=======`、`>>>>>>>` 這些標記。
2. `git add` 那個檔案，告訴 Git 衝突已解決。
3. `git commit` 完成這次合併。

## 與遠端協作

本地的 commit 只存在你的電腦上，要備份或與他人協作，就要和遠端倉庫（通常是 GitHub）同步。

### 連接遠端

```bash
git remote                         # 查詢目前連接的遠端（預設叫 origin）
git remote -v                      # 連同網址一起顯示
git remote add origin 遠端倉庫網址   # 把本地倉庫連到遠端
```

用 `git clone` 下載的倉庫，會自動設定好名為 `origin` 的遠端。

### 推送與拉取

```bash
git push origin main     # 把本地的 main 分支推送到遠端 origin 的 main
git pull                 # 拉取遠端的最新內容，並合併進目前的分支
```

第一次推送新分支時，加上 `-u` 可以記住對應關係，之後只要打 `git push` 與 `git pull` 就好：

```bash
git push -u origin main
```

::: tip git pull 其實是兩個動作
`git pull` = `git fetch`（把遠端的最新內容下載下來）+ `git merge`（合併進目前分支）。如果想先看看遠端有什麼變動再決定要不要合併，可以只執行 `git fetch`。
:::

### 在 GitHub 上協作的常見流程

```txt
1. git pull                       先同步遠端的最新進度
2. git checkout -b feature/xxx    開出自己的功能分支
3. 修改、add、commit               在分支上開發
4. git push -u origin feature/xxx 把分支推到 GitHub
5. 在 GitHub 上開 Pull Request     請同事檢查（Code Review）
6. 通過後合併進 main               功能完成
```

**Pull Request（PR）** 是 GitHub 的功能：請求把你的分支合併進主線，團隊可以在上面檢視修改內容、留言討論，確認沒問題後再合併。

## 其他實用功能

### 暫存工作 stash

正在開發到一半，臨時要切到別的分支修 bug，但現在的修改還不想 commit，這時可以先「藏起來」：

```bash
git stash          # 把目前的修改暫存起來，工作目錄回到乾淨的狀態
git stash list     # 瀏覽暫存清單
git stash pop      # 取出最新的暫存，並還原到工作目錄
git stash drop     # 刪除最新的一筆暫存
git stash clear    # 清除全部暫存
```

### 標籤 tag

標籤是替某個 commit 取一個好記的名字，常用來標記**版本發佈**（如 `v1.0`）。

```bash
git tag                          # 查詢所有標籤
git tag -n                       # 查詢標籤與其說明
git tag v1.0                     # 新增輕量標籤（只有名稱）
git tag -am "第一個正式版" v1.0   # 新增附註標籤（有說明、作者與時間）
git tag -d v1.0                  # 刪除標籤
```

## 指令速查表

| 階段 | 指令 | 說明 |
| --- | --- | --- |
| 設定 | `git version` | 查詢版本 |
| | `git config --global user.name "名字"` | 設定使用者名稱 |
| | `git config --global user.email "email"` | 設定使用者 email |
| 建立 | `git init` | 在目前資料夾建立倉庫 |
| | `git clone 網址` | 複製遠端倉庫 |
| 查看 | `git status` | 目前狀態 |
| | `git log` | 歷史紀錄 |
| 記錄 | `git add 檔案` / `git add .` | 加入暫存區 |
| | `git commit -m "訊息"` | 提交 |
| | `git commit --amend` | 補充到最近一次 commit |
| 還原 | `git checkout 檔案` | 丟棄單一檔案的修改 |
| | `git reset HEAD 檔案` | 取消暫存 |
| | `git reset --soft HEAD^` | 刪除最近的 commit，保留修改 |
| | `git reset --hard HEAD^` | 刪除最近的 commit，丟棄修改 |
| | `git reset --hard ORIG_HEAD` | 救回剛剛刪錯的 commit |
| 分支 | `git branch` | 列出分支 |
| | `git branch 名稱` | 建立分支 |
| | `git checkout 名稱` | 切換分支 |
| | `git merge 名稱` | 合併到目前分支 |
| | `git merge --no-ff -m "訊息" 名稱` | 不快進合併，保留合併紀錄 |
| | `git branch -d 名稱` | 刪除分支 |
| 遠端 | `git remote` | 查詢遠端 |
| | `git push 遠端 分支` | 推送 |
| | `git pull` | 拉取並合併 |
| 標籤 | `git tag` / `git tag 名稱` / `git tag -d 名稱` | 查詢、新增、刪除標籤 |
| 暫存 | `git stash` / `git stash pop` | 暫存／還原 |
