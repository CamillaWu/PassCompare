import { PassSchema, type Pass } from "../../types/schema";

/**
 * Bayern-Ticket（2. Klasse，1 人）：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish muc_bayern_ticket 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-muc_bayern_ticket-2027-01-01T09-48-37；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。
 *   - 標不確定：業者：Eisenbahnunternehmen｜鐵路、地鐵、路面電車、巴士｜依範圍判斷（巴伐利亞全州
 *   - 售價與查詢日期：巴伐利亞邦鐵路公司寫 1 人 35 歐、每多 1 人 12 歐（舊價 34、10；BRB、VGN 官網一樣）。DB 官網擋機器人，改看這一頁
 * 2026-12-30 補：DB Fernverkehr。條款原文的寫法跟路線資料對不上，ICE 會被說成可能再省。
 */
export const BAYERN_TICKET: Pass = PassSchema.parse({
  "id": "pass_RAIL_BAV_BYT",
  "name": "1 人（二等）",
  "category": "transport",
  "price": 35,
  "validity": {
    "type": "calendar_days",
    "days": 1
  },
  "startTrigger": "specified_date",
  "coverage": [],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Eisenbahnunternehmen"
          }
        ],
        "modes": [
          "rail",
          "subway",
          "tram",
          "bus"
        ],
        "scope": {
          "kind": "map_area",
          "note": "巴伐利亞全州的區域列車（RE、RB 與私鐵）、各交通聯盟內的 S-Bahn、U-Bahn、電車、公車與幾乎所有路線巴士；另有效到奧地利 Außerfern、Kufstein、Salzburg Hbf、Ulm Hbf、Sonneberg 與三段指定路線"
        },
        "certainty": "unclear",
        "certaintyNote": "原文只寫「所有鐵路公司的區域列車」與「聯盟內所有交通工具」，沒有列業者或路線；有幾條路線與公車不承認（有 PDF 清單，沒存）。引擎沒辦法判斷行程的某一段能不能搭，所以標沒寫清楚",
        "evidence": [
          {
            "sourceId": "by",
            "quote": "Alle Nahverkehrszüge aller Eisenbahnunternehmen (z.B. RE, RB, Privatbahnen)."
          },
          {
            "sourceId": "by",
            "quote": "Alle Verkehrsmittel im Verbund (S-Bahn, U-Bahn, Straßenbahn, Bus)."
          },
          {
            "sourceId": "by",
            "quote": "bis Kufstein, Salzburg Hbf, Ulm Hbf, Sonneberg"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Fernverkehrszügen (ICE, IC)",
        "kind": "not_covered",
        "note": "長途列車（ICE、IC）不能搭",
        "evidence": [
          {
            "sourceId": "by",
            "quote": "gilt nicht in Fernverkehrszügen (ICE, IC)"
          }
        ]
      },
      {
        "nameInTerms": "Stadtverkehr (Busse) in Salzburg",
        "kind": "not_covered",
        "note": "薩爾斯堡市區公車不含",
        "evidence": [
          {
            "sourceId": "by",
            "quote": "Der Stadtverkehr (Busse) in Salzburg ist jedoch nicht enthalten."
          }
        ]
      },
      {
        "nameInTerms": "DB Fernverkehr",
        "kind": "not_covered",
        "note": "DB 長途列車（ICE、IC）的營運公司，查到的路線寫這個名字",
        "evidence": [
          {
            "sourceId": "by",
            "quote": "gilt nicht in Fernverkehrszügen (ICE, IC)"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "note": "價格是在售票機或網路買的 1 人價；DB 櫃檯買要加 2 歐。每多一人加 10 歐（最多 5 人），最多 3 位 6～14 歲兒童免費同行。平日（週一到週五，非假日）效期是所選日 9:00 到隔天 3:00；週末、假日與 12/24、12/31 是 0:00 到隔天 3:00。這裡只讀日間票 2. Klasse 的 1 人價，頁面另有 1. Klasse 與夜間票（Nacht）、2～5 人價沒讀。頁面標示 2026 年 11 月的價格。",
    "evidence": [
      {
        "sourceId": "by",
        "quote": "Wie viel kosten die Bayern-Tickets? (Automat/online; am DB-Schalter +2 EUR)"
      },
      {
        "sourceId": "by",
        "quote": "jede weitere zahlt 10 Euro extra"
      },
      {
        "sourceId": "by",
        "quote": "Bis zu 3 Kinder im Alter zwischen 6 bis einschließlich 14 Jahren fahren kostenfrei mit."
      },
      {
        "sourceId": "by",
        "quote": "An Wochenenden, Feiertagen (inklusive Mariä Himmelfahrt) sowie am 24. und 31. Dezember von 0 bis 3 Uhr des nächsten Tages."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "online",
      "evidence": [
        {
          "sourceId": "by",
          "quote": "(Automat/online; am DB-Schalter +2 EUR)"
        }
      ]
    },
    {
      "kind": "ticket_machine",
      "name": "Automat",
      "evidence": [
        {
          "sourceId": "by",
          "quote": "(Automat/online; am DB-Schalter +2 EUR)"
        }
      ]
    },
    {
      "kind": "counter",
      "name": "DB-Schalter",
      "note": "櫃檯買加收 2 歐",
      "evidence": [
        {
          "sourceId": "by",
          "quote": "(Automat/online; am DB-Schalter +2 EUR)"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Bayern-Ticket｜DB Regio",
    "source_url": "https://regional.bahn.de/regionen/bayern/tickets/bayern-ticket",
    "fetched_at": "2026-12-09T00:00:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "by",
      "tier": "terms",
      "name": "Bayern-Ticket｜DB Regio",
      "url": "https://regional.bahn.de/regionen/bayern/tickets/bayern-ticket",
      "fetched_at": "2026-12-09T00:00:00Z",
      "source_updated_at": "2026-11-01T00:00:00.000Z"
    },
    {
      "id": "bahnland_bayern",
      "name": "巴伐利亞鐵路公司（邦政府）：Bayern-Ticket 價格",
      "url": "https://bahnland-bayern.de/de/tickets/freizeit-und-tourismus/ticket/bayern-ticket",
      "tier": "official_other",
      "fetched_at": "2027-01-01T10:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Bayern-Ticket",
  "dayBoundary": "03:00",
  "hoursOfUse": [
    {
      "from": "09:00",
      "weekdays": [
        1,
        2,
        3,
        4,
        5
      ],
      "evidence": [
        {
          "sourceId": "by",
          "quote": "An einem Tag Ihrer Wahl von 9 Uhr bis 3 Uhr des nächsten Tages."
        }
      ]
    },
    {
      "evidence": [
        {
          "sourceId": "by",
          "quote": "An Wochenenden, Feiertagen (inklusive Mariä Himmelfahrt) sowie am 24. und 31. Dezember von 0 bis 3 Uhr des nächsten Tages."
        }
      ]
    }
  ],
  "applicableArea": {
    "cities": [
      "慕尼黑",
      "福森"
    ],
    "region": "巴伐利亞"
  },
  "rawTerms": "由對話中的 Claude 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查（尚無 AI 獨立核對），每條規則附原文。巴伐利亞全州區域火車、市區交通一天無限搭（可到薩爾斯堡車站），平日 9:00 起、到隔天 3:00；不含 ICE、IC。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2027-01-01T09:48:56.091Z",
    "method": "autocheck+session_read"
  }
});
