# TOP GUIDE 第一版

這一版先只做「網站架構」，不急著塞細部內容。

## 目前包含

### 會員
- 國際會員申請
- 國際會員實體卡申請
- 日本會員申請
- 日本會員實體卡申請

### 活動
- PRE-STUDIO 2026 巡迴活動
- 香港
- 台北
- 雅加達
- 吉隆坡
- 東京
- 高雄

## 怎麼試看

直接雙擊 `index.html`。

## 之後怎麼維護

日常只需要改：

`site-data.js`

### 更新 Coming Soon 城市

找到例如：

```js
{ city: "台北", flag: "🇹🇼", url: "", status: "soon", statusText: "Coming Soon" }
```

改成：

```js
{
  city: "台北",
  flag: "🇹🇼",
  url: "貼上官方公告網址",
  status: "available",
  statusText: "官方資訊"
}
```

### 修改會員狀態

例如恢復販售時，把：

```js
status: "paused",
statusText: "暫停銷售"
```

改成：

```js
status: "available",
statusText: "官方資訊"
```

## 上傳到 GitHub

把這個資料夾裡的檔案全部上傳到：

https://github.com/minruru1210/topsx

這一版先確認：
- 網站名稱
- 版面方向
- 分類方式
- 卡片層級

細部教學頁之後再逐一加入。
