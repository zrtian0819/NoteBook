# 開發設定與工具

## 設定

設計架構與開發時會用到的設定。

### 管理資料庫結構變更

**類別：資料庫**

C# 用 **Migration（遷移）** 來管理資料庫結構的變更。

- [EF Core 移轉總覽（Microsoft Learn）](https://learn.microsoft.com/zh-tw/ef/core/managing-schemas/migrations/)

## 解碼工具

### ILSpy（反組譯工具）

開源的 .NET 組件反組譯工具，可以把 `.dll`、`.exe` 還原成 C# 程式碼來閱讀。

- [icsharpcode/ILSpy Releases](https://github.com/icsharpcode/ILSpy/releases)

### Obfuscar（混淆工具）

開源的 .NET 混淆工具（Obfuscator），把組件裡的名稱改得難以閱讀，提高被反組譯後理解程式的難度。

- [obfuscar/obfuscar](https://github.com/obfuscar/obfuscar)

::: tip 混淆不是加密
混淆後的程式照樣可以被 ILSpy 之類的工具反組譯，只是比較難看懂。密碼、金鑰等機密不能靠混淆保護，不要寫死在程式裡。
:::

## 參考資料

### The Will Will Web

保哥的網路學習心得與科技分享。

- [C# 分類文章](https://blog.miniasp.com/archive#cat-C)

### 深入淺出 .NET 10 併發程式設計

- [線上閱讀（繁體中文）](https://dotnetconcurrency.huanlin.cc/zh-tw/)
