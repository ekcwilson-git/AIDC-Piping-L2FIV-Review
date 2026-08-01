window.PIPE_DATA = {
  "generated": "2026-08-01",
  "source": "QA與QC/HVAC_L1-L3範本區/通用型管線安裝檢查表.md",
  "stage": "L2／FIV",
  "coverFields": [
    "工程名稱",
    "表單編號",
    "棟別／區域／樓層",
    "查驗日期",
    "系統名稱／編號",
    "查驗階段",
    "設備名稱／編號",
    "管線編號／迴路編號",
    "管線類別",
    "設備群組",
    "施工圖號／版次",
    "規範／送審文件編號",
    "施工承包商",
    "分包商／施工班組",
    "檢查範圍說明",
    "天候／環境條件"
  ],
  "conclusions": [
    "本次查驗合格，可進入後續測試或封閉工序。",
    "有條件合格；未完成／缺失項目不影響安全及後續測試，須依期限改善。",
    "不合格；完成改善及複驗前不得進入後續測試或封閉工序。"
  ],
  "signoffs": [
    "施工承包商自檢",
    "專業分包商",
    "監造／顧問",
    "CxA／試運轉管理代表",
    "業主代表"
  ],
  "equipments": [
    {
      "id": "Common",
      "title": "共通安裝檢查",
      "label": "共通",
      "meta": {
        "系統類型": "共通安裝（全管線類別適用）",
        "適用階段": "L2／FIV 安裝完成與施工品質查驗",
        "來源": "通用型管線安裝檢查表 §3–§4",
        "說明": "風管／水管／電管／儀控共用之前置文件與共通安裝項"
      },
      "equipmentGroups": [],
      "precheck": [
        {
          "index": "P-01",
          "check": "最新核准施工圖及施工詳圖可供查驗",
          "group": "",
          "subsection": "查驗前文件",
          "standard": "",
          "note_hint": "",
          "phase": "precheck",
          "kind": "precheck",
          "id": "Common|precheck|P-01||最新核准施工圖及施工詳圖可供查驗"
        },
        {
          "index": "P-02",
          "check": "材料、設備及配件送審已核准",
          "group": "",
          "subsection": "查驗前文件",
          "standard": "",
          "note_hint": "",
          "phase": "precheck",
          "kind": "precheck",
          "id": "Common|precheck|P-02||材料、設備及配件送審已核准"
        },
        {
          "index": "P-03",
          "check": "施工方法、品質計畫及必要測試程序已核准",
          "group": "",
          "subsection": "查驗前文件",
          "standard": "",
          "note_hint": "",
          "phase": "precheck",
          "kind": "precheck",
          "id": "Common|precheck|P-03||施工方法、品質計畫及必要測試程序已核准"
        },
        {
          "index": "P-04",
          "check": "相關設備安裝手冊及製造商要求可供查驗",
          "group": "",
          "subsection": "查驗前文件",
          "standard": "",
          "note_hint": "",
          "phase": "precheck",
          "kind": "precheck",
          "id": "Common|precheck|P-04||相關設備安裝手冊及製造商要求可供查驗"
        },
        {
          "index": "P-05",
          "check": "前置工項、隱蔽查驗及介面工項已完成或具備條件",
          "group": "",
          "subsection": "查驗前文件",
          "standard": "",
          "note_hint": "",
          "phase": "precheck",
          "kind": "precheck",
          "id": "Common|precheck|P-05||前置工項、隱蔽查驗及介面工項已完成或具備條件"
        },
        {
          "index": "P-06",
          "check": "量測儀器在有效校正期限內",
          "group": "",
          "subsection": "查驗前文件",
          "standard": "",
          "note_hint": "",
          "phase": "precheck",
          "kind": "precheck",
          "id": "Common|precheck|P-06||量測儀器在有效校正期限內"
        }
      ],
      "general": [
        {
          "index": "C-01",
          "check": "材料、尺寸、等級、配件及外觀與核准送審文件相符，無破損、變形或鏽蝕",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-01||材料、尺寸、等級、配件及外觀與核准送審文件相符，無破損、變形或鏽蝕"
        },
        {
          "index": "C-02",
          "check": "管線位置、標高、方向、路徑及服務範圍符合核准圖說",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-02||管線位置、標高、方向、路徑及服務範圍符合核准圖說"
        },
        {
          "index": "C-03",
          "check": "與建築、結構及其他機電系統之介面已協調，無碰撞或不當穿越",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-03||與建築、結構及其他機電系統之介面已協調，無碰撞或不當穿越"
        },
        {
          "index": "C-04",
          "check": "設備操作、抽換、檢修、清潔及測試所需淨空未受阻礙",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-04||設備操作、抽換、檢修、清潔及測試所需淨空未受阻礙"
        },
        {
          "index": "C-05",
          "check": "穿牆、穿樓板套管之材質、尺寸、位置及突出長度符合要求",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-05||穿牆、穿樓板套管之材質、尺寸、位置及突出長度符合要求"
        },
        {
          "index": "C-06",
          "check": "防火區劃、氣密、水密或防水套管之封堵方式與核准系統相符",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-06||防火區劃、氣密、水密或防水套管之封堵方式與核准系統相符"
        },
        {
          "index": "C-07",
          "check": "支吊架型式、材質、間距、錨定及承載方式符合圖說與規範",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-07||支吊架型式、材質、間距、錨定及承載方式符合圖說與規範"
        },
        {
          "index": "C-08",
          "check": "支吊架未固定於非結構性構件或其他管線，且無不當共架",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-08||支吊架未固定於非結構性構件或其他管線，且無不當共架"
        },
        {
          "index": "C-09",
          "check": "伸縮、沉陷、振動及熱位移之補償、導向與固定點配置適當",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-09||伸縮、沉陷、振動及熱位移之補償、導向與固定點配置適當"
        },
        {
          "index": "C-10",
          "check": "異種金屬接觸、戶外、潮濕或腐蝕環境之隔離與防蝕處理完整",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-10||異種金屬接觸、戶外、潮濕或腐蝕環境之隔離與防蝕處理完整"
        },
        {
          "index": "C-11",
          "check": "管線及配件之塗裝、鍍層或保護層完整，施工損傷已修補",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-11||管線及配件之塗裝、鍍層或保護層完整，施工損傷已修補"
        },
        {
          "index": "C-12",
          "check": "設備接口無強迫對位，管線重量、扭矩或振動未傳遞至設備",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-12||設備接口無強迫對位，管線重量、扭矩或振動未傳遞至設備"
        },
        {
          "index": "C-13",
          "check": "管線名稱、流向、迴路、用途及危害標示清楚、正確且永久固定",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-13||管線名稱、流向、迴路、用途及危害標示清楚、正確且永久固定"
        },
        {
          "index": "C-14",
          "check": "隱蔽前檢查、施工照片、材料證明及必要測試紀錄齊全",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-14||隱蔽前檢查、施工照片、材料證明及必要測試紀錄齊全"
        },
        {
          "index": "C-15",
          "check": "管內、管外及設備接口清潔，臨時封蓋與異物防護適當",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-15||管內、管外及設備接口清潔，臨時封蓋與異物防護適當"
        },
        {
          "index": "C-16",
          "check": "施工完成度足以安全進行後續測試，未完成項目已識別且不影響測試",
          "group": "",
          "subsection": "共通安裝",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Common|general|C-16||施工完成度足以安全進行後續測試，未完成項目已識別且不影響測試"
        }
      ],
      "equipment": [],
      "counts": {
        "precheck": 6,
        "general": 16,
        "equipment": 0
      }
    },
    {
      "id": "Duct",
      "title": "風管安裝檢查",
      "label": "風管",
      "meta": {
        "系統類型": "風管安裝檢查",
        "適用階段": "L2／FIV",
        "來源": "通用型管線安裝檢查表 §5",
        "設備群組數": "4"
      },
      "equipmentGroups": [
        "空調箱／送回風機／排風機",
        "VAV／CAV／風量控制設備",
        "風口／風閥／防火與防煙設備",
        "一般送風／回風／排風／新風管路"
      ],
      "precheck": [],
      "general": [
        {
          "index": "D-01",
          "check": "風管材質、板厚、斷面尺寸、壓力等級及製作方式符合核准文件",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-01||風管材質、板厚、斷面尺寸、壓力等級及製作方式符合核准文件"
        },
        {
          "index": "D-02",
          "check": "法蘭、接縫、轉角、咬口、墊片及密封膠連續完整，無可見漏縫",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-02||法蘭、接縫、轉角、咬口、墊片及密封膠連續完整，無可見漏縫"
        },
        {
          "index": "D-03",
          "check": "大尺寸風管之補強、拉桿及防凹變措施符合規範",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-03||大尺寸風管之補強、拉桿及防凹變措施符合規範"
        },
        {
          "index": "D-04",
          "check": "彎頭、變徑、分歧及導流葉片之方向與幾何尺寸適當，無突縮或逆向安裝",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-04||彎頭、變徑、分歧及導流葉片之方向與幾何尺寸適當，無突縮或逆向安裝"
        },
        {
          "index": "D-05",
          "check": "吊架、橫擔、吊桿與防晃措施完整，未使風管變形或破壞保溫",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-05||吊架、橫擔、吊桿與防晃措施完整，未使風管變形或破壞保溫"
        },
        {
          "index": "D-06",
          "check": "風管與牆、樓板或設備接口之軟接、防振及封閉處理完整",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-06||風管與牆、樓板或設備接口之軟接、防振及封閉處理完整"
        },
        {
          "index": "D-07",
          "check": "保溫材厚度、密度、接縫、固定、外護層及防潮層符合要求",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-07||保溫材厚度、密度、接縫、固定、外護層及防潮層符合要求"
        },
        {
          "index": "D-08",
          "check": "冷風管防潮層連續，吊架、穿越處及法蘭無冷橋或凝結水風險",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-08||冷風管防潮層連續，吊架、穿越處及法蘭無冷橋或凝結水風險"
        },
        {
          "index": "D-09",
          "check": "風管內部清潔，開口於施工期間封閉，無積水、油污及施工異物",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-09||風管內部清潔，開口於施工期間封閉，無積水、油污及施工異物"
        },
        {
          "index": "D-10",
          "check": "測試孔、清潔口及檢修口位置可接近，尺寸與數量符合要求",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-10||測試孔、清潔口及檢修口位置可接近，尺寸與數量符合要求"
        },
        {
          "index": "D-11",
          "check": "室外風管之防水、排水坡度、耐候外護層及接縫收頭完整",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-11||室外風管之防水、排水坡度、耐候外護層及接縫收頭完整"
        },
        {
          "index": "D-12",
          "check": "要求氣密測試之區段已識別，測試範圍與紀錄可追溯",
          "group": "",
          "subsection": "5.2 一般風管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Duct|general|D-12||要求氣密測試之區段已識別，測試範圍與紀錄可追溯"
        }
      ],
      "equipment": [
        {
          "index": "DE-01",
          "check": "進出口軟接未拉扯、鬆垮或阻塞有效斷面，且固定與密封完整",
          "group": "空調箱／風機",
          "subsection": "5.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Duct|equipment|DE-01|空調箱／風機|進出口軟接未拉扯、鬆垮或阻塞有效斷面，且固定與密封完整"
        },
        {
          "index": "DE-02",
          "check": "風管未將重量或偏心力施加於設備，設備檢修門與抽換路徑未受阻",
          "group": "空調箱／風機",
          "subsection": "5.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Duct|equipment|DE-02|空調箱／風機|風管未將重量或偏心力施加於設備，設備檢修門與抽換路徑未受阻"
        },
        {
          "index": "DE-03",
          "check": "箱體安裝方向、前後直管段及氣流方向符合製造商要求",
          "group": "VAV／CAV",
          "subsection": "5.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Duct|equipment|DE-03|VAV／CAV|箱體安裝方向、前後直管段及氣流方向符合製造商要求"
        },
        {
          "index": "DE-04",
          "check": "流量感測管、取壓管及控制配線完整，無折損、漏接或阻塞",
          "group": "VAV／CAV",
          "subsection": "5.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Duct|equipment|DE-04|VAV／CAV|流量感測管、取壓管及控制配線完整，無折損、漏接或阻塞"
        },
        {
          "index": "DE-05",
          "check": "箱體、致動器及再熱元件具備檢查、校正與拆換空間",
          "group": "VAV／CAV",
          "subsection": "5.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Duct|equipment|DE-05|VAV／CAV|箱體、致動器及再熱元件具備檢查、校正與拆換空間"
        },
        {
          "index": "DE-06",
          "check": "風口位置、型式、頸徑、固定及與天花收邊符合圖說",
          "group": "風口／風閥",
          "subsection": "5.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Duct|equipment|DE-06|風口／風閥|風口位置、型式、頸徑、固定及與天花收邊符合圖說"
        },
        {
          "index": "DE-07",
          "check": "風量調整閥之葉片、軸、連桿與操作把手方向正確且可操作",
          "group": "風口／風閥",
          "subsection": "5.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Duct|equipment|DE-07|風口／風閥|風量調整閥之葉片、軸、連桿與操作把手方向正確且可操作"
        },
        {
          "index": "DE-08",
          "check": "防火閥、防煙閥安裝方向、額定、固定框、熔片／致動器及檢修口符合核准詳圖",
          "group": "防火／防煙設備",
          "subsection": "5.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Duct|equipment|DE-08|防火／防煙設備|防火閥、防煙閥安裝方向、額定、固定框、熔片／致動器及檢修口符合核准詳圖"
        },
        {
          "index": "DE-09",
          "check": "穿越防火區劃之風管、套框及封堵完整，未以保溫材料取代核准防火系統",
          "group": "防火／防煙設備",
          "subsection": "5.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Duct|equipment|DE-09|防火／防煙設備|穿越防火區劃之風管、套框及封堵完整，未以保溫材料取代核准防火系統"
        }
      ],
      "counts": {
        "precheck": 0,
        "general": 12,
        "equipment": 9
      }
    },
    {
      "id": "Water",
      "title": "水管安裝檢查",
      "label": "水管",
      "meta": {
        "系統類型": "水管安裝檢查",
        "適用階段": "L2／FIV",
        "來源": "通用型管線安裝檢查表 §6",
        "設備群組數": "6"
      },
      "equipmentGroups": [
        "冰水主機／鍋爐／熱交換器",
        "冰水泵／冷卻水泵／熱水泵／加壓泵",
        "冷卻水塔",
        "水箱／熱水器",
        "空調箱盤管／FCU／末端設備",
        "一般冰水／冷卻水／熱水／給排水配管"
      ],
      "precheck": [],
      "general": [
        {
          "index": "W-01",
          "check": "管材、管徑、厚度／等級、壓力等級及用途符合核准文件",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-01||管材、管徑、厚度／等級、壓力等級及用途符合核准文件"
        },
        {
          "index": "W-02",
          "check": "配管坡度、標高及流向符合圖說，排水管無倒坡或積水風險",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-02||配管坡度、標高及流向符合圖說，排水管無倒坡或積水風險"
        },
        {
          "index": "W-03",
          "check": "焊接、溝槽、法蘭、熔接、黏接或牙口接合方式符合材料與規範要求",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-03||焊接、溝槽、法蘭、熔接、黏接或牙口接合方式符合材料與規範要求"
        },
        {
          "index": "W-04",
          "check": "接頭對正、墊片、螺栓、焊道及防蝕修補完整，無滲漏跡象",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-04||接頭對正、墊片、螺栓、焊道及防蝕修補完整，無滲漏跡象"
        },
        {
          "index": "W-05",
          "check": "閥件型式、口徑、壓力等級、流向及常態位置符合圖說",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-05||閥件型式、口徑、壓力等級、流向及常態位置符合圖說"
        },
        {
          "index": "W-06",
          "check": "閥桿、手輪、電動／氣動致動器及濾網抽取方向具操作與維修空間",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-06||閥桿、手輪、電動／氣動致動器及濾網抽取方向具操作與維修空間"
        },
        {
          "index": "W-07",
          "check": "系統高點設排氣、低點設排水，排放位置安全且可接近",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-07||系統高點設排氣、低點設排水，排放位置安全且可接近"
        },
        {
          "index": "W-08",
          "check": "壓力表、溫度計、流量計、測試塞及取壓口位置與量程符合要求",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-08||壓力表、溫度計、流量計、測試塞及取壓口位置與量程符合要求"
        },
        {
          "index": "W-09",
          "check": "支吊架、管夾、鞍座、導向與固定點符合規範，未直接破壞保溫層",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-09||支吊架、管夾、鞍座、導向與固定點符合規範，未直接破壞保溫層"
        },
        {
          "index": "W-10",
          "check": "伸縮接頭、伸縮環、軟接頭及防振接頭之方向、限位與預留量適當",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-10||伸縮接頭、伸縮環、軟接頭及防振接頭之方向、限位與預留量適當"
        },
        {
          "index": "W-11",
          "check": "保溫材厚度、防潮層、接縫、閥件／法蘭可拆式保溫及外護層完整",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-11||保溫材厚度、防潮層、接縫、閥件／法蘭可拆式保溫及外護層完整"
        },
        {
          "index": "W-12",
          "check": "冷水管支撐、穿越及配件處隔熱連續，無冷橋或凝結水風險",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-12||冷水管支撐、穿越及配件處隔熱連續，無冷橋或凝結水風險"
        },
        {
          "index": "W-13",
          "check": "管路沖洗、清潔、消毒或水質處理之接口、排放點及隔離措施已設置",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-13||管路沖洗、清潔、消毒或水質處理之接口、排放點及隔離措施已設置"
        },
        {
          "index": "W-14",
          "check": "壓力／洩漏測試範圍、測試壓力、持壓時間與結果已依核准程序記錄",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-14||壓力／洩漏測試範圍、測試壓力、持壓時間與結果已依核准程序記錄"
        },
        {
          "index": "W-15",
          "check": "管線識別、流向、閥件編號及系統色碼清楚且與圖說一致",
          "group": "",
          "subsection": "6.2 一般水管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Water|general|W-15||管線識別、流向、閥件編號及系統色碼清楚且與圖說一致"
        }
      ],
      "equipment": [
        {
          "index": "WE-01",
          "check": "供回水、旁通、排水及排氣接口正確，流向與設備標示一致",
          "group": "主機／熱交換器",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-01|主機／熱交換器|供回水、旁通、排水及排氣接口正確，流向與設備標示一致"
        },
        {
          "index": "WE-02",
          "check": "隔離閥、濾網、平衡／控制閥、壓溫測點及軟接配置符合圖說",
          "group": "主機／熱交換器",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-02|主機／熱交換器|隔離閥、濾網、平衡／控制閥、壓溫測點及軟接配置符合圖說"
        },
        {
          "index": "WE-03",
          "check": "管路不妨礙端蓋、管束、板片或其他維修部件拆卸",
          "group": "主機／熱交換器",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-03|主機／熱交換器|管路不妨礙端蓋、管束、板片或其他維修部件拆卸"
        },
        {
          "index": "WE-04",
          "check": "吸入與吐出方向、偏心異徑管方向及直管段符合圖說與製造商要求",
          "group": "水泵",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-04|水泵|吸入與吐出方向、偏心異徑管方向及直管段符合圖說與製造商要求"
        },
        {
          "index": "WE-05",
          "check": "隔離閥、逆止閥、濾網、壓力表、軟接及防振配置完整",
          "group": "水泵",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-05|水泵|隔離閥、逆止閥、濾網、壓力表、軟接及防振配置完整"
        },
        {
          "index": "WE-06",
          "check": "配管已獨立支撐且對心，未對泵體或法蘭施加應力",
          "group": "水泵",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-06|水泵|配管已獨立支撐且對心，未對泵體或法蘭施加應力"
        },
        {
          "index": "WE-07",
          "check": "進出水、補給水、溢流、排水及均衡管接續與流向正確",
          "group": "冷卻水塔",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-07|冷卻水塔|進出水、補給水、溢流、排水及均衡管接續與流向正確"
        },
        {
          "index": "WE-08",
          "check": "配管支撐、伸縮、防振及戶外防蝕／防凍措施符合要求",
          "group": "冷卻水塔",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-08|冷卻水塔|配管支撐、伸縮、防振及戶外防蝕／防凍措施符合要求"
        },
        {
          "index": "WE-09",
          "check": "進出水、排水、溢流、通氣、安全閥及膨脹相關管路接續正確",
          "group": "水箱／熱水器",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-09|水箱／熱水器|進出水、排水、溢流、通氣、安全閥及膨脹相關管路接續正確"
        },
        {
          "index": "WE-10",
          "check": "安全閥排放管獨立、無閥件阻隔，出口位置安全且可目視",
          "group": "水箱／熱水器",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-10|水箱／熱水器|安全閥排放管獨立、無閥件阻隔，出口位置安全且可目視"
        },
        {
          "index": "WE-11",
          "check": "供回水方向、控制閥、平衡閥、濾網、排氣排水及軟接配置完整",
          "group": "末端設備",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-11|末端設備|供回水方向、控制閥、平衡閥、濾網、排氣排水及軟接配置完整"
        },
        {
          "index": "WE-12",
          "check": "凝結水盤及排水管坡度、存水彎、通氣與清潔口符合要求",
          "group": "末端設備",
          "subsection": "6.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Water|equipment|WE-12|末端設備|凝結水盤及排水管坡度、存水彎、通氣與清潔口符合要求"
        }
      ],
      "counts": {
        "precheck": 0,
        "general": 15,
        "equipment": 12
      }
    },
    {
      "id": "Conduit",
      "title": "電管安裝檢查",
      "label": "電管",
      "meta": {
        "系統類型": "電管安裝檢查",
        "適用階段": "L2／FIV",
        "來源": "通用型管線安裝檢查表 §7",
        "設備群組數": "4"
      },
      "equipmentGroups": [
        "配電盤／控制盤／接線箱",
        "馬達／泵浦／風機／主機等動力設備",
        "開關／插座／照明／末端裝置",
        "一般電力／照明／接地導管"
      ],
      "precheck": [],
      "general": [
        {
          "index": "E-01",
          "check": "導管材質、管徑、用途及使用環境符合圖說、規範與核准送審",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-01||導管材質、管徑、用途及使用環境符合圖說、規範與核准送審"
        },
        {
          "index": "E-02",
          "check": "導管路徑、排列及標高整齊，未占用設備維修或其他系統所需空間",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-02||導管路徑、排列及標高整齊，未占用設備維修或其他系統所需空間"
        },
        {
          "index": "E-03",
          "check": "彎曲半徑、兩拉線點間彎曲總量及管口處理符合規範，無壓扁或毛邊",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-03||彎曲半徑、兩拉線點間彎曲總量及管口處理符合規範，無壓扁或毛邊"
        },
        {
          "index": "E-04",
          "check": "接頭、管接、護口、鎖母、接線盒及伸縮配件完整且鎖固",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-04||接頭、管接、護口、鎖母、接線盒及伸縮配件完整且鎖固"
        },
        {
          "index": "E-05",
          "check": "導管固定間距、盒體附近固定及防晃措施符合規範",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-05||導管固定間距、盒體附近固定及防晃措施符合規範"
        },
        {
          "index": "E-06",
          "check": "拉線盒、接線盒之尺寸、位置及數量符合要求，盒蓋可開啟維修",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-06||拉線盒、接線盒之尺寸、位置及數量符合要求，盒蓋可開啟維修"
        },
        {
          "index": "E-07",
          "check": "潮濕、戶外、沖水或腐蝕環境使用適當防水、防蝕接頭與盒體",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-07||潮濕、戶外、沖水或腐蝕環境使用適當防水、防蝕接頭與盒體"
        },
        {
          "index": "E-08",
          "check": "導管排水、防凝結、低點洩水或密封措施符合環境與規範要求",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-08||導管排水、防凝結、低點洩水或密封措施符合環境與規範要求"
        },
        {
          "index": "E-09",
          "check": "電力、緊急電源、弱電及儀控線路依圖說與規範分隔",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-09||電力、緊急電源、弱電及儀控線路依圖說與規範分隔"
        },
        {
          "index": "E-10",
          "check": "金屬導管、盒體、設備及可撓接頭之接地連續性與跨接完整",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-10||金屬導管、盒體、設備及可撓接頭之接地連續性與跨接完整"
        },
        {
          "index": "E-11",
          "check": "穿越防火區劃之套管、導管群與開口採核准防火系統封堵",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-11||穿越防火區劃之套管、導管群與開口採核准防火系統封堵"
        },
        {
          "index": "E-12",
          "check": "管內清潔乾燥、穿線前已通管，預留導線具標示且端部妥善固定",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-12||管內清潔乾燥、穿線前已通管，預留導線具標示且端部妥善固定"
        },
        {
          "index": "E-13",
          "check": "導管及盒體標示可辨識電源、系統、盤號、迴路或服務設備",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-13||導管及盒體標示可辨識電源、系統、盤號、迴路或服務設備"
        },
        {
          "index": "E-14",
          "check": "隱蔽工程、接地連續性及必要絕緣測試紀錄齊全且可追溯",
          "group": "",
          "subsection": "7.2 一般電管與配件",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Conduit|general|E-14||隱蔽工程、接地連續性及必要絕緣測試紀錄齊全且可追溯"
        }
      ],
      "equipment": [
        {
          "index": "EE-01",
          "check": "導管進出位置符合盤體配置，未影響母排、端子、門板及維修空間",
          "group": "盤體／控制箱",
          "subsection": "7.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Conduit|equipment|EE-01|盤體／控制箱|導管進出位置符合盤體配置，未影響母排、端子、門板及維修空間"
        },
        {
          "index": "EE-02",
          "check": "開孔平整並設護口／接頭，未使用未封閉或未核准之敲落孔",
          "group": "盤體／控制箱",
          "subsection": "7.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Conduit|equipment|EE-02|盤體／控制箱|開孔平整並設護口／接頭，未使用未封閉或未核准之敲落孔"
        },
        {
          "index": "EE-03",
          "check": "盤體接地、門板跨接及導管接地連續性完整",
          "group": "盤體／控制箱",
          "subsection": "7.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Conduit|equipment|EE-03|盤體／控制箱|盤體接地、門板跨接及導管接地連續性完整"
        },
        {
          "index": "EE-04",
          "check": "設備末端可撓管之型式、長度、彎曲及固定符合環境與製造商要求",
          "group": "動力設備",
          "subsection": "7.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Conduit|equipment|EE-04|動力設備|設備末端可撓管之型式、長度、彎曲及固定符合環境與製造商要求"
        },
        {
          "index": "EE-05",
          "check": "防水接頭、應力消除與振動隔離完整，導管未承受設備振動",
          "group": "動力設備",
          "subsection": "7.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Conduit|equipment|EE-05|動力設備|防水接頭、應力消除與振動隔離完整，導管未承受設備振動"
        },
        {
          "index": "EE-06",
          "check": "電源與控制導管接口、隔離開關位置及設備接地符合核准圖說",
          "group": "動力設備",
          "subsection": "7.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Conduit|equipment|EE-06|動力設備|電源與控制導管接口、隔離開關位置及設備接地符合核准圖說"
        },
        {
          "index": "EE-07",
          "check": "盒體位置、深度、方向及收邊配合建築完成面，裝置安裝平整牢固",
          "group": "末端裝置",
          "subsection": "7.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Conduit|equipment|EE-07|末端裝置|盒體位置、深度、方向及收邊配合建築完成面，裝置安裝平整牢固"
        },
        {
          "index": "EE-08",
          "check": "戶外、潮濕或特殊場所之防護等級、墊片與防水蓋完整",
          "group": "末端裝置",
          "subsection": "7.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Conduit|equipment|EE-08|末端裝置|戶外、潮濕或特殊場所之防護等級、墊片與防水蓋完整"
        }
      ],
      "counts": {
        "precheck": 0,
        "general": 14,
        "equipment": 8
      }
    },
    {
      "id": "Instrumentation",
      "title": "儀控管線安裝檢查",
      "label": "儀控",
      "meta": {
        "系統類型": "儀控管線安裝檢查",
        "適用階段": "L2／FIV",
        "來源": "通用型管線安裝檢查表 §8",
        "設備群組數": "5"
      },
      "equipmentGroups": [
        "BAS 控制盤／DDC／遠端 I/O",
        "感測器／傳送器／開關",
        "控制閥／風門／致動器",
        "空調、給排水或電力設備控制接口",
        "BAS／通訊網路"
      ],
      "precheck": [],
      "general": [
        {
          "index": "I-01",
          "check": "儀控導管、線槽、電纜及配件之型式、尺寸與環境等級符合核准文件",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-01||儀控導管、線槽、電纜及配件之型式、尺寸與環境等級符合核准文件"
        },
        {
          "index": "I-02",
          "check": "類比、數位、通訊、電源及高干擾線路依規範分隔或屏蔽",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-02||類比、數位、通訊、電源及高干擾線路依規範分隔或屏蔽"
        },
        {
          "index": "I-03",
          "check": "儀控管線與熱源、變頻器、動力電纜及電磁干擾源保持規定距離",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-03||儀控管線與熱源、變頻器、動力電纜及電磁干擾源保持規定距離"
        },
        {
          "index": "I-04",
          "check": "屏蔽層之接地端、排流線及接地方式符合設計，無不當多點接地",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-04||屏蔽層之接地端、排流線及接地方式符合設計，無不當多點接地"
        },
        {
          "index": "I-05",
          "check": "電纜彎曲半徑、拉力、固定及預留長度適當，外被無破損",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-05||電纜彎曲半徑、拉力、固定及預留長度適當，外被無破損"
        },
        {
          "index": "I-06",
          "check": "線號、端子號、點位名稱、設備編號與核准控制圖及點表一致",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-06||線號、端子號、點位名稱、設備編號與核准控制圖及點表一致"
        },
        {
          "index": "I-07",
          "check": "端接壓著、扭力、極性、共用端與接地正確，無鬆脫或裸銅外露",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-07||端接壓著、扭力、極性、共用端與接地正確，無鬆脫或裸銅外露"
        },
        {
          "index": "I-08",
          "check": "接線盒、控制箱、導管入口及電纜固定具防塵、防水與應力消除措施",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-08||接線盒、控制箱、導管入口及電纜固定具防塵、防水與應力消除措施"
        },
        {
          "index": "I-09",
          "check": "導壓管、毛細管或氣源管材質、管徑、坡度、固定及防折損符合要求",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-09||導壓管、毛細管或氣源管材質、管徑、坡度、固定及防折損符合要求"
        },
        {
          "index": "I-10",
          "check": "導壓／氣源管接頭緊密，隔離、洩壓、排氣、排水及測試接口可操作",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-10||導壓／氣源管接頭緊密，隔離、洩壓、排氣、排水及測試接口可操作"
        },
        {
          "index": "I-11",
          "check": "控制與監測元件位置可代表被測條件，未受局部熱源、亂流或障礙影響",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-11||控制與監測元件位置可代表被測條件，未受局部熱源、亂流或障礙影響"
        },
        {
          "index": "I-12",
          "check": "元件、端子箱及致動器具足夠操作、校正、拆換與檢修空間",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-12||元件、端子箱及致動器具足夠操作、校正、拆換與檢修空間"
        },
        {
          "index": "I-13",
          "check": "點對點核對、線路連續性、絕緣及必要接地測試紀錄完整",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-13||點對點核對、線路連續性、絕緣及必要接地測試紀錄完整"
        },
        {
          "index": "I-14",
          "check": "感測器、傳送器及致動器校正資料、量測標準與調整結果可追溯",
          "group": "",
          "subsection": "8.2 一般儀控管線與配線",
          "standard": "",
          "note_hint": "",
          "phase": "general",
          "kind": "general",
          "id": "Instrumentation|general|I-14||感測器、傳送器及致動器校正資料、量測標準與調整結果可追溯"
        }
      ],
      "equipment": [
        {
          "index": "IE-01",
          "check": "盤體位置、固定、防護等級、散熱、工作空間與電源隔離符合要求",
          "group": "控制盤／DDC",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-01|控制盤／DDC|盤體位置、固定、防護等級、散熱、工作空間與電源隔離符合要求"
        },
        {
          "index": "IE-02",
          "check": "電源、通訊、I/O 與接地端子分區清楚，盤內線路整齊並有永久標示",
          "group": "控制盤／DDC",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-02|控制盤／DDC|電源、通訊、I/O 與接地端子分區清楚，盤內線路整齊並有永久標示"
        },
        {
          "index": "IE-03",
          "check": "盤體、門板及屏蔽接地完整，備用端子與擴充空間符合核准文件",
          "group": "控制盤／DDC",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-03|控制盤／DDC|盤體、門板及屏蔽接地完整，備用端子與擴充空間符合核准文件"
        },
        {
          "index": "IE-04",
          "check": "型式、量程、精度、安裝方向、插入深度及取樣位置符合核准文件",
          "group": "感測器／傳送器",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-04|感測器／傳送器|型式、量程、精度、安裝方向、插入深度及取樣位置符合核准文件"
        },
        {
          "index": "IE-05",
          "check": "感測元件與套管、導壓管、取壓口或取樣管之接合與密封完整",
          "group": "感測器／傳送器",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-05|感測器／傳送器|感測元件與套管、導壓管、取壓口或取樣管之接合與密封完整"
        },
        {
          "index": "IE-06",
          "check": "現場顯示值、傳送訊號與 BAS 點位可對應，校正標籤及日期完整",
          "group": "感測器／傳送器",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-06|感測器／傳送器|現場顯示值、傳送訊號與 BAS 點位可對應，校正標籤及日期完整"
        },
        {
          "index": "IE-07",
          "check": "閥體／風門方向、失效位置、致動器行程及連桿方向符合控制序列",
          "group": "控制閥／致動器",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-07|控制閥／致動器|閥體／風門方向、失效位置、致動器行程及連桿方向符合控制序列"
        },
        {
          "index": "IE-08",
          "check": "全行程無卡滯，手動操作、拆換、校正及閥桿／連桿活動空間足夠",
          "group": "控制閥／致動器",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-08|控制閥／致動器|全行程無卡滯，手動操作、拆換、校正及閥桿／連桿活動空間足夠"
        },
        {
          "index": "IE-09",
          "check": "啟停、狀態、警報、連鎖及類比訊號端點與設備接線圖一致",
          "group": "設備控制接口",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-09|設備控制接口|啟停、狀態、警報、連鎖及類比訊號端點與設備接線圖一致"
        },
        {
          "index": "IE-10",
          "check": "介面責任界面清楚，乾接點／電壓訊號型式與隔離方式相容",
          "group": "設備控制接口",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-10|設備控制接口|介面責任界面清楚，乾接點／電壓訊號型式與隔離方式相容"
        },
        {
          "index": "IE-11",
          "check": "網路拓撲、線材、極性、終端電阻、接地及節點位址符合核准架構",
          "group": "通訊網路",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-11|通訊網路|網路拓撲、線材、極性、終端電阻、接地及節點位址符合核准架構"
        },
        {
          "index": "IE-12",
          "check": "中繼、分歧與接頭數量符合協定限制，線路與節點標示可追溯",
          "group": "通訊網路",
          "subsection": "8.3 設備群組差異項目",
          "standard": "",
          "note_hint": "",
          "phase": "equipment",
          "kind": "equipment",
          "id": "Instrumentation|equipment|IE-12|通訊網路|中繼、分歧與接頭數量符合協定限制，線路與節點標示可追溯"
        }
      ],
      "counts": {
        "precheck": 0,
        "general": 14,
        "equipment": 12
      }
    }
  ]
};
window.L2L3_DATA = { generated: window.PIPE_DATA.generated, equipments: window.PIPE_DATA.equipments, coverFields: window.PIPE_DATA.coverFields, conclusions: window.PIPE_DATA.conclusions, signoffs: window.PIPE_DATA.signoffs, source: window.PIPE_DATA.source, stage: window.PIPE_DATA.stage };
