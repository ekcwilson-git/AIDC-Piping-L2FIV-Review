# AIDC 管線 L2／FIV 審查網頁

依 `QA與QC/HVAC_L1-L3範本區/通用型管線安裝檢查表.md` 建立的安裝查驗範本審查工作台；介面格式對齊 `AIDC_HVAC_L2L3審查網頁`。

## 線上審查

| 平台 | URL |
|------|-----|
| **Vercel（建議）** | https://aidc-piping-l2fiv-review.vercel.app |
| GitHub Pages | https://ekcwilson-git.github.io/AIDC-Piping-L2FIV-Review/ |

Vercel 已串接 GitHub repo：`main` 推送後會自動重新部署。  
儀表板：https://vercel.com/ekc1/aidc-piping-l2fiv-review

## 本機開啟

```bash
cd AIDC-Piping-L2FIV-Review
python -m http.server 8770
```

瀏覽器開啟 `http://localhost:8770`。

## 功能

- 頂部晶片切換系統：**共通／風管／水管／電管／儀控**
- 左側階段：基本資料、前置文件、一般安裝、設備群組、僅意見
- 設備群組頁可依群組篩選（如水泵、VAV、控制盤）
- 每項可選：同意／須修改／NA，並填寫修改意見
- 意見自動存 `localStorage`
- 匯出 Markdown／CSV／JSON；可預覽與匯入 JSON

## 更新資料

來源 MD 有變更時，對齊路徑後執行：

```bash
python build-data.py
```

再提交更新後的 `equipment-data.js`。

## 檔案

| 檔案 | 說明 |
|------|------|
| `index.html` | 審查介面 |
| `equipment-data.js` | 結構化檢查項 |
| `build-data.py` | 自 MD 重建資料 |
| `README.md` | 本說明 |
