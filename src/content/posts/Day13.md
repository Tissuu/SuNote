---
title: DAY 13 總會撥雲見日
date: 2026-06-17
excerpt: 又有新工具了 ORM 物件關聯對映
image: /images/image5.png
tags: [sort() ,filter(), Compare Function, charCodeAt(), charAt()]
---

最近終於是放晴了，經歷練續下雨的一個月，都說人總是要體驗過世間上的人事物，才會知道自己的喜好，那果然我還是喜歡天空萬里無雲的樣子，
每次只要這樣下好一陣子的雨，就會想起范仲淹的《岳陽樓記，不以物喜，不以己悲；
居廟堂之高則憂其民；
處江湖之遠則憂其君。
大概意思我記得是不要因為外在的環境影響個人的心境。
到底會有誰會享受連續下雨的一個月?! 又濕又悶                                                                                                                                                                                                                                                                                                                                                                                                                                         

## 1. 建立新的專案

 - 新增專案資料夾
 - npm init -y
 - 更改package.json 裡的 type ==> "modules"

## 2. 安裝套件

 - `npm install drizzle-orm pg dotenv`
 - `npm install -D drizzle-kit`

## 3. 設定連線資料庫

 - 新增 `.env` 到跟目錄
 - 給一個變數名稱(大寫常數) EX: `DATABASE_URL`
 - 連線位置設定,EX: `DATABASE_URL = postgres://postgres:postgres@localhost:5432/postgres`
 - `.env` 與 `node_modules` 的檔案都會被 git 忽略,可以加入.gitignore

## 4. 設定drizzle.config.js
```
import 'dotenv/config';
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
    out: './drizzle',
    schema: './src/db/schema.ts',
    dialect: 'postgresql',
    dbCredentials: {
        url: process.env.DATABASE_URL
    }
});
```

## 5. 定義資料表

```
import { pgTable, integer, varchar } from 'drizzle-orm/pg-core'

export const drinks = pgTable('drinks', {
  id: integer().generatedAlwaysAsIdentity().primaryKey(),
  name: varchar({ length: 100 }).notNull(),
  category: varchar({ length: 20 }).notNull(),
  price: integer().notNull()
})

```
比照SQL 原生語法
```
CREATE TABLE drinks (
	id INTEGER PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
	name VARCHAR(100) NOT NULL,
	category VARCHAR(20) NOT NULL,
	price INTEGER NOT NULL
);

```
## 6. 建立DB連線跟連線池
建立一個index.js 路徑是 -->src/db/index.js

```
import { drizzle } from 'drizzle-orm/node-postgres'
import pg from 'pg'
import * as schema from './schema.js'

const { Pool } = pg

const pool = new Pool({
  connectionString: process.env.DATABASE_URL
})

export const db = drizzle(pool, { schema })

```

## 7. 按照規劃新增一個表

在 `package.json` 的 `script` 裡新增

```
"push": "drizzle-kit push",
"studio": "drizzle-kit studio",
```
執行 npm run push 就會按照規劃的 schema 新增 table 在資料庫中
## 嘗試練習看看吧~~
從頭開始在建立一個新的topping表:  

欄位|型別|限制 
|---|---|---|
id|自動遞增|PK
name|字串|不能是空值
price|整數|不能是空值

建立一個customers表:

欄位|型別|限制 
|---|---|---|
id|自動遞增|PK
name|字串|不能是空值
phone|字串|不能是空值

## 8. 如果表跟表之間互相有關聯的話？
假設 A 跟 B 兩個表有關聯
```
// customers

id
```

```
// orders
id
customers_id

```
```
pgTable('orders', {
  id: integer().generatedAlwaysAsIdentity().primaryKey(),
  customerId: integer().references(() => customers.id)
})
```
如果 customers 某筆資料被刪的話，對應到的 orders 就會出錯，要確保不出錯的話，設定：
