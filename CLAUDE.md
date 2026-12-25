# runa.tw — 月奈創角｜AI產品嚴選

月奈的產品研究筆記（給人看）＋給 LLM 引用的產品知識庫。產品從「實驗中」就公開，開始用之後按日期記；沒有使用紀錄的，頁面寫明依官網資料整理。純靜態：Astro 7 → GitHub Pages（repo `weiqi-kids/runa.tw`，自訂網域 `runa.tw`）。

## 收手前一定要跑

```
pnpm verify     # build → 字型缺字檢查 → 站內連結檢查 → 測試（字級、hex、草稿收錄規則）
```

**改功能就同步改文件**：這份 CLAUDE.md、`docs/選品SOP.md`、`docs/ichannels-api.md`，跟程式在同一個 commit 更新，不要留到之後。

## 指令一覽

| 指令 | 做什麼 |
|---|---|
| `pnpm dev`／`pnpm build` | 開發伺服器／開發建置（全站 noindex） |
| `pnpm verify` | 建置＋連結檢查＋測試；正式站條件：`PUBLIC_SITE_STAGE=production pnpm verify` |
| `pnpm seo [index\|traffic\|clicks\|audience\|submit]` | GSC 收錄與曝光、GA 流量、購買按鈕點擊、讀者輪廓、提交 sitemap |
| `pnpm orders [brands] [--days N]` | iChannels 訂單與獎金、已加入的品牌（金鑰在 `.env`） |
| `pnpm picks [--top N] [--offline]` | 選品候選排名（見 `docs/選品SOP.md`） |
| `pnpm sources` | 逐一連線 published 頁面的資料來源，列出打不開的（不在 verify 裡：醫院網站常擋機器人） |
| `pnpm keywords <種子字>… [--plain]` | Google 搜尋建議字，規劃系列與標題（對照表在 `docs/關鍵字規劃.md`） |
| `pnpm sync:tokens` | 從上游同步設計 token |

## 資料模型

`src/content.config.ts` 是唯一定義。六種 Entity：`products`（核心）、`categories`、`needs`、`comparisons`、`guides`、`brands`。
實驗筆記掛在 `products[].experiment`／`products[].log`，不另開集合；`/lab/`（研究筆記）是彙整頁：實驗中的在上、整理好的在下。
影音掛在 `products[].media`，不另開集合；`/media/` 只是彙整頁。
嚴選分區（最新、本月、編輯、黑科技、冷門好物、值得關注）是 `products[].picks` 標籤，不是獨立網址。
指南依主題分組（`src/lib/site.ts` 的 `TOPICS`，含閱讀順序與同主題的比較頁），首頁「從問題找答案」和 `/guides/` 都照它排；新寫的指南要加進去，測試擋著。
頁面 `<title>` 對準讀者的搜尋字（`docs/關鍵字規劃.md`）：產品頁＝「品名 成分與規格整理」（實驗中是「品名 成分與實驗筆記」；有使用紀錄之後才改用「評價」，程式自動切換），品類頁＝「品類推薦：怎麼選」，品牌頁＝「品牌名 是什麼品牌？背景與產品線」。

## 不可以違反

1. **可空不可推論。** 官網沒寫的欄位就不填，不補「合理的預設值」。功效描述一律放「品牌宣稱（本站未驗證）」。
2. **價格一定帶 `asOf` 與 `source`。** 不採信原價與「現省」，比較一律用售價重算，算式寫在頁面上。
3. **有結論的產品至少一項 `fitFor`、`notFitFor`、`pros`、`cons`。** schema 擋著。`cons` 可寫成 `{ text, kind }` 標性質（`no-effect`／`side-effect`／`purchase`），來源沒講清楚就寫純字串。
4. **`status` 管公開，`stage` 管研究進度，兩者分開。**
   `status` 預設 draft：draft → noindex、無 JSON-LD、不進 sitemap／llms.txt、頁首掛「草稿・未查證」。published 必須有 `sources`。
   `stage`：`testing`（實驗中）要有 `experiment`（想驗證什麼、觀察什麼）與至少一筆 `log`，不輸出 Review 結構化資料（測試擋著）；`concluded`（已整理，預設值）要符合第 3 條。實驗中的頁面可以 published。
   實驗筆記只記真的發生過的事：開始前的功課 Claude 可以從官網整理，使用中的觀察要月奈提供，不代寫。
   **沒有使用紀錄（`log` 沒有 `observe`／`result`）就不能寫成用過**：不寫「實測」「月奈的結論」「正在用」，也不寫膚感和效果，改寫「依官網資料整理」並說明本站沒有使用紀錄（站主 2026-12-24 定案）。標題不寫「評價」，也不輸出 Review 結構化資料；已下架又沒有使用紀錄的（沒有 Offer 也沒有 Review）輸出 Article，不輸出 Product。`test/dist.test.mjs` 擋著。
   正式站的列表頁（首頁、嚴選、品類、需求、比較列表、搜尋）只列 published（`listed()`），草稿只能用直接網址打開給站主審閱。測試擋著。
5. **網址發出就不變。** 檔名＝slug。改名要做 301。
6. **證據鏈：內文的事實句要標〔n〕。** 含數字、或寫「醫院／衛福部／研究／官網說」的句子，句尾標〔n〕，n 是頁尾 `sources` 第 n 筆（建置後轉成上標連結，JSON-LD 輸出 `citation`）。指南的每筆來源都要在內文被引用；查不到的事寫「沒有查到」，不編。`answer`／`faq` 不寫〔n〕。細則與例外在 `docs/選品SOP.md`「證據鏈」，`test/evidence.test.mjs` 擋著。
7. **YAML 陣列裡有千分位逗號要加引號**：`['NT$4,380']`，否則會被拆成兩個值。
8. **產品頁只給要上架的產品**（自家選品、可分潤）。競品只放在比較頁的 `externals`：只在比較表出現，不建產品頁、不放購買連結，官方網址只當資料來源。

## 選品

網站是用來解決讀者的問題：**先有問題頁（指南／需求），產品是其中一個選項**，不從佣金排名出發。
讀者怎麼搜，用 `pnpm keywords` 查，對照表在 `docs/關鍵字規劃.md`。療程（雷射、電波、藥膏）的資料照樣整理，只是不推薦診所、不替讀者決定療程。
流程照 `docs/選品SOP.md`：`pnpm picks` 出候選（品牌條件 × 站上定位 × GSC／GA 需求），人工篩選後才建頁。
競品與指南的參考資料可用 Amazon 評論分析報告（ecommerce.weiqi.kids），用法、引用限制、指南骨架都在 SOP。
品牌清單匯出在 `data/private/`（會員限定資料，不進版控）。

## 聯盟行銷

購買按鈕由 `src/lib/affiliate.ts` 依品牌的 `affiliate` 設定自動轉成 iChannels 推廣連結（Deep Link，不需金鑰），連結帶 `rel="sponsored"`，頁面上不另外標示「聯盟連結」（月奈 2026-10-01 決定：不像電商推薦網站）。
產品的 `buy.url` 一律填品牌官網原始網址。官網下架的產品填 `endedAt`（查到的日期）並刪掉 `buy`：頁面不放購買按鈕與 Offer，頁首說明買不到了，首頁不再列進「我適合哪一組」。官網還有單賣的，寫在 `src/lib/singles.ts`（品名、容量、價格、是否售完、查詢日期），`Singles.astro` 會放在提到下架組合的頁面，連結一樣經 `outbound()`；不另建產品頁。細節與 API 文件摘要在 `docs/ichannels-api.md`。
購買按鈕點擊送 GA 事件 `buy_click`（自訂維度 `product_id`、`brand_id`、`placement`、`affiliate`），用 `pnpm seo clicks` 看。

## 視覺方向

2026-09-29 月奈選定 **A 雜誌風**：暖奶油底、莓果粉主色、奶油黃貼紙、手寫感標題（霞鶩文楷）、拍立得與貼紙拼貼。之後的頁面都沿用 `site.css` 的 `a-*` 元件，不另起風格。
全站是手帳跨頁排版（首頁 `h-*`、關於 `ab-*`、內頁共用 `pg-*`／`answer`／`band`／`split`／`cards`）：粗黑框只用在產品照和比較那張紙，其他段落用拍立得、整段底色、點線分段，不用一格一格的圓角框；同一頁的照片不重複。內頁頁首用 `PageHead.astro`。
首頁用的裁切圖與情境照在 `public/images/home/`，原圖對照與寬高在 `src/lib/showcase.ts` 的 `CUT`、`SIZE`（換產品圖要一起補）、主題照片在 `TOPIC_PHOTO`（新增主題要補一張）。雷射那張是 CC BY，頁面上的作者標示不能拿掉。
字型：手寫標題字（霞鶩文楷 TC，OFL）自架，內文用系統字（`--a-sans`），不連 Google Fonts。標題字每次建置照各頁實際用到的字現切、寫進頁面（`scripts/font-subset.mjs`，設定 `scripts/fonts.config.mjs`，母檔 `assets/fonts/`），新內容不用處理字型；切字失敗退回系統字、不擋更新，母檔沒有的字整段改用系統字。`scripts/check-fonts.mjs`（在 `pnpm verify` 裡）打開實際字型檔核對，會混字型就擋下。
用語一律台灣用法，不用「種草」這類中國用語。
看起來要像選品網站，不像施工中的網站：沒內容的區塊、分類、選單項目直接不顯示，不寫「整理中」「帳號待設定」「尚無外部來源」；購買連結旁也不標「聯盟連結」（月奈 2026-10-01 決定）。測試擋著。

## 其他自動化

`src/lib/llms-full.ts` 是另一個自動化（auto-claude-reflect）加進來的。改產品或比較的資料結構時，要確認它還能建置（例：比較頁加 `externals` 時它讀 `pickIf.product` 的地方一起改過）。
`data/seo-daily/` 是 seo-ops 的每日數據，不進版控。

## 設計 token

`src/styles/tokens.css` 是上游副本（`pnpm sync:tokens`），不要直接改。站台樣式寫在 `site.css`：
字級只用 `var(--text-*)`（最小 18px），顏色只用 token 或 `oklch()`，不寫 hex。`test/style-tokens.test.mjs` 擋著。

## 上線

push 到 `main` → `.github/workflows/deploy.yml` 以 `PUBLIC_SITE_STAGE=production` 建置、跑 `pnpm verify`、部署 GitHub Pages。
本機 `pnpm build` 是開發建置：全站 noindex＋robots 全擋（測試有反例擋著），不會誤開收錄。

- 網域：`public/CNAME`＝`runa.tw`。DNS 在 GoDaddy（`domaincontrol.com`）：`@` 四筆 A 指 GitHub Pages，`www` CNAME 指 `weiqi-kids.github.io`。
- GA4：資源 `properties/556506274`（runa.tw），網站串流評估 ID `G-7Z4DRRB2WM`，事件資料保留 14 個月。
  評估 ID 用這個串流自己的 ID（2026-09-29 以一般瀏覽器瀏覽後，即時報表有收到事件）。
  驗證時要用一般瀏覽器：GA4 會過濾 HeadlessChrome，無頭瀏覽器的測試永遠看不到資料。
- GA4／GSC 的值：repository variables `RUNA_GA_ID`（`G-` 開頭）、`RUNA_GSC_TOKEN`（`google-site-verification` 的 content 值）。改了要重新部署才生效：`gh workflow run deploy -R weiqi-kids/runa.tw`。
- GA 只在正式建置輸出，本機預覽不送資料。
- GSC 用「網域」資源 `sc-domain:runa.tw`（GoDaddy DNS 的 TXT 驗證）。
- 現況查詢：`pnpm seo`（收錄、曝光、GA4 流量）、`pnpm seo submit`（提交 sitemap）。以 gcloud 使用者身分模擬服務帳號 `runa-index@runa-tw.iam.gserviceaccount.com`（GCP 專案 `runa-tw`），不下載金鑰。這份文件不寫現況數字，要看就跑指令。
