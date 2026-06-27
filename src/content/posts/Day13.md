---
title: DAY 13 總會撥雲見日
date: 2026-06-17
excerpt: 又有新工具了 ORM 物件關聯對映
image: /images/imgDay13.webp
tags: [sort() ,filter(), Compare Function, charCodeAt(), charAt()]
---

最近終於放晴了。經歷了連續下雨的一個月後，才發現人果然還是要親身體驗過世間上的人事物，才會知道自己的喜好。對我來說，果然還是喜歡天空萬里無雲的樣子。
每次只要像這樣連續下好一陣子的雨，就會想起范仲淹的《岳陽樓記》：
「不以物喜，不以己悲；居廟堂之高則憂其民，處江湖之遠則憂其君。」
我大概記得它的意思是：不要因為外在環境的變化，而影響自己的心境。
但有時候我也會懷疑，這些古代文人是不是各個都在裝逼？是不是單純太閒，所以才寫出這些文章，害我們後人還要考試、背誦？
到底會有誰享受連續下雨一個月啊？
以他的心情來看，肯定也是因為當官被貶，心情受到影響，才創作出這篇文章。說來也真是諷刺。況且當時他應該還是在當官、有工作的狀態，卻還說什麼「先天下之憂而憂，後天下之樂而樂」。不好好工作，在那邊寫這些有的沒的。
八成是寫給長官看的文章吧。因為被貶到鳥不生蛋的地方，所以想刷一下存在感，讓自己看起來煞有介事地忙碌著。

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
```
customerId: integer('customer_id').references(() => 
customers.id,{ onDelete: 'set null' })
```
## 9. 如果欄位是時間的話
要先 import timestamp

```
createAt: timestamp('create_at', 
{ withTimezone: true }).notNull().defaultNow()

```
練習新增order_items表
欄位|型別|限制 
|---|---|---|
id|自動遞增|PK
order_id|數字|不能是空值(對應到orders.id)
drink_id|數字|不能是空值(對應到drinks.id) 
qty|數字|不能是空值

## 10. 刪除有指向的資料的話
EX: 
orders -> customs (SET NULL) 當刪除客戶資料時，訂單的 customer 欄位會變成 null

order_items -> orders (SET CASCADE) 當刪除訂單時，兩邊資料都一併刪除

order_items -> drinks (SET RESTRICT) 當刪除飲料時，不能刪，會出現警告

## 11. 當有一個表是多對多的情況
例如跟一個以上的表有關聯，像是

order_items <-> order_item_toppings <-> toppings

```
export const orderItemToppings = pgTable('order_item_toppings', {
  orderItemId: integer('order_item_id').notNull().references(() => orderItems.id, { onDelete: 'cascade' }),
  toppingId: integer('topping_id').notNull().references(() => toppings.id, { onDelete: 'restrict' })
}, (t) => [primaryKey({ columns: [t.orderItemId, t.toppingId] })])

```

