---
title: Day12 有人說下雨是老天爺在尿尿
date: 2026-06-10
excerpt: 建立基本後端程式
image: /images/imgDay12.webp
tags: [ Artificial Intelligence, AI agent, token, n8n  ]
---

最近一直下雨，感覺已經連續下了快三個禮拜。每天也都維持著學習與專案同步進行的節奏，並且盡量每個禮拜空出一天去練球。  
老實說，如果沒有金錢上的焦慮，其實我還蠻喜歡現在這樣的生活步調。每天持續學習，同時也能維持自己的生活節奏。  
和過去的生活相比，或許這樣更能細水長流，也更容易走得長遠一些。  
最近有一位內容創作者是我很喜歡的。他原本只是默默無名的創作者，不知道為什麼，演算法突然把他的影片推送到我的首頁。  
他是一位帶有些許「尷尬系」特質的創作者，最一開始，我是因為他的漫畫解說系列而開始關注他；而最近，他則因為一篇書評影片而爆紅。  
我很喜歡他在影片中分享的一段話：
「作家就像在挖一口井，你要不停地往下挖，一個人孤獨而痛苦地面對自己，持續探討自己的內心，最終找到一個屬於自己的水源。」
——村上春樹
而這位創作者也分享了另一段讓我很有感觸的話：
「有些人像是一口很淺的池塘，一眼就能望到底；但你卻能在那片水面之中，看見自己的倒影。」
——大尾油土伯
最近的生活，似乎也有點像是在挖井。每天重複著學習、做專案、維持運動習慣，看起來沒有什麼驚天動地的改變，但其實是在一點一滴地向下挖掘。或許，真正重要的從來不是挖得有多快，而是能不能持續地挖下去，並在這個過程中，更認識自己，也找到那個屬於自己的水源。

## 前置檢查

- [x] 基本 JS 語法
- [x] 確認終端機
- [x] 確認 Node.js 執行環境
- [x] 確認 npm 執行環境

## 從零開始理解 Node.js 後端

剛開始學後端的時候，我最大的疑問是：

> 「我只是想寫 API，為什麼一開始就要安裝 Node、NVM、npm，還有一堆套件？」

學了一陣子後才發現，這些工具不是故意把事情變複雜，而是各自在解決不同的問題。這篇就用我目前的理解，把它們的關係重新整理一次。

### 程式碼是怎麼被執行的？

我們寫的 JavaScript：

```js
console.log("Hello World")
```

CPU 並不能直接看懂，它最後需要的是機器指令。因此，程式碼中間需要經過「翻譯」。

以前常把語言簡單分成兩種：

- **編譯器（Compiler）**：先把程式碼轉換成可執行的內容，例如 C、C++。
- **直譯器（Interpreter）**：讀取程式碼並在執行時處理，例如早期的 JavaScript。

但現在的執行方式通常沒有這麼單純。Node.js 使用 V8 引擎，V8 會先解析 JavaScript，再透過 JIT（即時編譯）把需要執行的部分轉成機器碼，並在執行過程中持續最佳化。

```text
JavaScript
↓
Node.js
↓
V8 引擎解析與即時編譯
↓
CPU 執行
```

所以 Node.js 本身不是編譯器，而是一個讓 JavaScript 能夠執行的環境。

### Node.js 是什麼？

JavaScript 最早主要在瀏覽器裡執行，可以操作網頁上的內容，例如：

```js
document.querySelector()
alert()
```

Node.js 出現後，JavaScript 可以離開瀏覽器，在電腦或伺服器上執行。它除了使用 V8 引擎，也提供檔案系統、網路、作業系統等 API，因此我們可以用 JavaScript 讀寫檔案、建立伺服器，甚至開發後端 API。

```js
const http = require("http")

http.createServer(...)
```

簡單來說：

> **Node.js 是 JavaScript 的執行環境（Runtime）。**

### 為什麼需要 NVM？

不同專案使用的 Node.js 版本可能不一樣。例如舊專案使用 Node 18，新專案使用 Node 22，如果電腦只能保留一個版本，就很容易遇到相容性問題。

NVM（Node Version Manager）就是用來安裝與切換 Node.js 版本的工具：

```bash
nvm install 20
nvm install 22
nvm use 20
```

它不負責執行程式，也不負責安裝套件，只負責管理 Node.js 版本。需要維護不同時期的專案時，這件事就很重要。

### npm 是什麼？

npm（Node Package Manager）通常會跟著 Node.js 一起安裝，主要用途是管理專案需要的套件。

例如建立登入功能時，不一定要從頭處理每一件事，可以安裝現成套件：

```bash
npm install express bcrypt dotenv
```

- Express：協助建立 Web 應用與 API
- bcrypt：處理密碼雜湊
- dotenv：讀取環境變數

npm 解決的問題，就是幫我們下載、更新與管理這些工具。

### package.json、package-lock.json、node_modules

第一次看到這三個名稱時很容易混在一起。用購物來比喻的話：

- `package.json`：購物清單，記錄專案需要哪些套件，也可以放專案資訊與常用指令。
- `package-lock.json`：明細，記錄實際安裝的完整版本與相依關係，讓團隊安裝出較一致的結果。
- `node_modules`：商品本身，存放真正下載到電腦裡的套件。

例如 `package.json` 可能會記錄：

```json
{
  "dependencies": {
    "express": "^5.1.0",
    "bcrypt": "^6.0.0"
  }
}
```

其他人拿到專案後，只要執行：

```bash
npm install
```

就能依照清單與鎖定檔安裝套件：

```text
package.json
     +
package-lock.json
     ↓
  npm install
     ↓
node_modules
```

### Express 與 Postman

Node.js 原生就能建立伺服器，但直接處理路由、請求與回應會比較繁瑣。Express 是 Node.js 生態中常見的 Web 框架，它把這些操作整理得更簡單：

```js
app.get('/users', ...)
app.post('/todos', ...)
```

API 寫好後，還需要確認請求與回傳是否正確。Postman 可以幫我們送出 GET、POST 等請求，不需要先做前端畫面，也能測試後端功能。

例如送出登入請求後，可以直接查看回傳結果：

```json
{
  "token": "xxxx"
}
```

## 整體關係

```text
NVM
↓ 管理版本
Node.js
↓ 執行 JavaScript
npm
↓ 管理與安裝套件
Express
↓ 協助建立 API
Postman
↓ 發送請求、測試 API
```

## 我的理解

剛開始接觸後端時，看到這麼多工具真的很混亂，感覺只是想寫一個 API，卻要先記住一大堆名字。

後來才發現，每個工具其實都只負責其中一件事：

```text
NVM：管理 Node.js 版本
Node.js：讓 JavaScript 能在瀏覽器外執行
npm：管理專案套件
package.json：記錄專案需要什麼
Express：協助建立 Web 應用與 API
Postman：測試 API
```

當我開始理解「它解決什麼問題」，這些名詞就不再只是需要死背的工具，而是慢慢連成一條完整的後端開發流程。我也才真正知道，為什麼後端開發需要這些工具。

