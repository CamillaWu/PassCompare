import { PassSchema, type Pass } from "../../types/schema";

/**
 * OMNIA Card 72H：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish omnia_72h 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-omnia_72h-2026-12-09T19-31-04；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const OMNIA_72H: Pass = PassSchema.parse({
  "id": "pass_ATT_ROM_OMNIA72",
  "name": "72H",
  "category": "attraction",
  "price": 149,
  "validity": {
    "type": "continuous_hours",
    "hours": 72,
    "lastDate": "2027-06-30"
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "full",
      "nameInTerms": "Vatican Museums and Sistine Chapel",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "梵蒂岡博物館要先訂入場時段；若同一天要取卡，至少在入場前 1 小時到取卡點"
        }
      ],
      "evidence": [
        {
          "sourceId": "omnia",
          "quote": "Vatican Museums and Sistine Chapel - entrance ticket according to opening dates"
        },
        {
          "sourceId": "omnia",
          "quote": "If you have booked entry to the Vatican Museums on the same day you plan to collect your OMNIA Card, you must go to one of our Collection Points AT LEAST one hour before the entry time."
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Open bus tour of Rome downtown",
      "conditions": [
        {
          "kind": "other",
          "text": "2027-01-01 起使用的卡不含這項（Open Bus）；另外 Colosseo 站暫停服務"
        }
      ],
      "evidence": [
        {
          "sourceId": "omnia",
          "quote": "Open bus tour of Rome downtown - hop-on hop-off ticket"
        },
        {
          "sourceId": "omnia",
          "quote": "Please note: for cards used from 1 January 2027, the Open Bus service will not be included"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Cloister and Basilica of St. John Lateran",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "omnia",
          "quote": "Cloister and Basilica of St. John Lateran - entrance ticket and audio guide. The Cloister is closed on Sundays and public holidays"
        }
      ]
    },
    {
      "mode": "full",
      "nameInTerms": "Mamertine Prison (or Carcer Tullianum)",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "omnia",
          "quote": "Mamertine Prison (or Carcer Tullianum) - entrance ticket and audio guide"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Accademia Nazionale di San Luca",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Accademia Nazionale di San Luca"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Area Sacra di Largo Argentina",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先上網預約（romapass.vivaticket.it）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Area Sacra di Largo Argentina"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        },
        {
          "sourceId": "rp_museums",
          "quote": "Booking required online with Roma Pass at romapass.vivaticket.it"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Circo Massimo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Circo Massimo"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Galleria Borghese",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "一定要預約（建議至少提早 10 天；旺季 20 天）；官網 ticketone 預約每張另收 €2 手續費，寫信預約免手續費"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Galleria Borghese"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        },
        {
          "sourceId": "rp_museums",
          "quote": "Booking is compulsory."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Galleria d’Arte Moderna di Roma Capitale",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Galleria d’Arte Moderna di Roma Capitale"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Galleria Nazionale d’Arte Antica in Palazzo Barberini e Palazzo Corsini - Palazzo Barberini",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Galleria Nazionale d’Arte Antica in Palazzo Barberini e Palazzo Corsini - Palazzo Barberini"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Galleria Nazionale d’Arte Antica in Palazzo Barberini e Palazzo Corsini - Palazzo Corsini",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Galleria Nazionale d’Arte Antica in Palazzo Barberini e Palazzo Corsini - Palazzo Corsini"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Galleria Nazionale d’Arte Moderna e Contemporanea",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Galleria Nazionale d’Arte Moderna e Contemporanea"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Galleria Spada",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Galleria Spada"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "MAXXI - Museo nazionale delle arti del XXI secolo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "MAXXI - Museo nazionale delle arti del XXI secolo"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Mercati di Traiano - Museo dei Fori Imperiali",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Mercati di Traiano - Museo dei Fori Imperiali"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Musei Capitolini",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Musei Capitolini"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Musei Capitolini - Centrale Montemartini",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Musei Capitolini - Centrale Montemartini"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Musei di Villa Torlonia",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Musei di Villa Torlonia"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Musei di Villa Torlonia - Casina delle Civette",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Musei di Villa Torlonia - Casina delle Civette"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Musei di Villa Torlonia - Casino Nobile",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Musei di Villa Torlonia - Casino Nobile"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Musei di Villa Torlonia – Serra Moresca",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Musei di Villa Torlonia – Serra Moresca"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Carlo Bilotti Aranciera di Villa Borghese",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Carlo Bilotti Aranciera di Villa Borghese"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Civico di Zoologia",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Civico di Zoologia"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo dell’Ara Pacis",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo dell’Ara Pacis"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo della Repubblica Romana e della memoria garibaldina",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo della Repubblica Romana e della memoria garibaldina"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo delle Mura",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo delle Mura"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo di Casal de’ Pazzi",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo di Casal de’ Pazzi"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo di Roma",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo di Roma"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo di Roma in Trastevere",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo di Roma in Trastevere"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo di Scultura Antica Giovanni Barracco",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo di Scultura Antica Giovanni Barracco"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Napoleonico",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Napoleonico"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Nazionale di Castel Sant’Angelo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale di Castel Sant’Angelo"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Nazionale Etrusco di Villa Giulia",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Etrusco di Villa Giulia"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Nazionale Romano",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Nazionale Romano - Palazzo Altemps",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano - Palazzo Altemps"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Nazionale Romano - Palazzo Massimo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano - Palazzo Massimo"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Nazionale Romano - Terme di Diocleziano",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano - Terme di Diocleziano"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Pietro Canonica a Villa Borghese",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Pietro Canonica a Villa Borghese"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museum of Civilisations",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museum of Civilisations"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Palazzo Valentini - Archaeological Area of the Domus Romane",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Palazzo Valentini - Archaeological Area of the Domus Romane"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico del Celio e Museo della Forma Urbis",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "要先上網預約（romapass.vivaticket.it）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico del Celio e Museo della Forma Urbis"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        },
        {
          "sourceId": "rp_museums",
          "quote": "Booking required online with Roma Pass at romapass.vivaticket.it"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco archeologico del Colosseo, Foro Romano & Palatino",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "一定要先上網預約，用 Roma Pass App 首頁的「Book Colosseum」按鈕預約；預約後就算沒去也會扣掉一個免費名額；不含競技場地板、地下層與觀景台"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco archeologico del Colosseo, Foro Romano & Palatino"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        },
        {
          "sourceId": "rp_museums",
          "quote": "Advance booking is mandatory for the Colosseum."
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico dell'Appia Antica",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico dell'Appia Antica"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico dell'Appia Antica - Antiquarium Di Lucrezia Romana",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico dell'Appia Antica - Antiquarium Di Lucrezia Romana"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico dell'Appia Antica - Complesso di Capo di Bove",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico dell'Appia Antica - Complesso di Capo di Bove"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico dell'Appia Antica - Mausoleo di Cecilia Metella e Castrum Caetani",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico dell'Appia Antica - Mausoleo di Cecilia Metella e Castrum Caetani"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico dell'Appia Antica - Villa dei Quintili e Santa Maria Nova",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico dell'Appia Antica - Villa dei Quintili e Santa Maria Nova"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico di Ostia Antica",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico di Ostia Antica"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Terme di Caracalla",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Terme di Caracalla"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Villa di Massenzio e Mausoleo di Romolo",
      "conditions": [],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Villa di Massenzio e Mausoleo di Romolo"
        },
        {
          "sourceId": "omnia",
          "quote": "2 free admissions at your choice among more than 45 museums and archaeological sites which are part of the Roma Pass circuit"
        }
      ]
    }
  ],
  "transportCoverage": {
    "rules": [
      {
        "operators": [
          {
            "nameInTerms": "Atac"
          }
        ],
        "modes": [
          "subway",
          "bus"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "omnia",
            "quote": "72 hours of fares-free access to Rome's subway and Atac city buses"
          }
        ]
      }
    ],
    "exclusions": [
      {
        "nameInTerms": "Cotral special connection Roma Tiburtina/Termini-Fiumicino Airport",
        "kind": "not_covered",
        "note": "引用 ATAC ROMA 24H 官網頁的「不適用」：Roma Pass 官網只寫 Atac 市區網路，沒單獨列機場線；這裡把 ATAC 頁列的兩條往 Fiumicino 機場專線當作也不含",
        "evidence": [
          {
            "sourceId": "atac24",
            "quote": "Cotral special connection Roma Tiburtina/Termini-Fiumicino Airport"
          }
        ]
      },
      {
        "nameInTerms": "Trenitalia \"no stop\" connection Roma Termini-Fiumicino Airport",
        "kind": "not_covered",
        "note": "同上，引用 ATAC ROMA 24H 頁：Leonardo Express 這條不停站的機場直達車不含",
        "evidence": [
          {
            "sourceId": "atac24",
            "quote": "Trenitalia \"no stop\" connection Roma Termini-Fiumicino Airport"
          }
        ]
      }
    ]
  },
  "purchaseNotes": {
    "activationDeadline": {
      "latestStartDate": "2027-06-30"
    },
    "note": "價格 €149 是 18 歲以上（+18）原價；網頁頁首有「12 月 31 日前 9 折」促銷價，這裡用原價。6～17 歲 €69。網路買了要到羅馬的 ORP 辦公室出示購買確認信取卡，不能直接用。卡裡的兩張票（OMNIA 與 Roma Pass）都是 72 小時，但可以在不同時間啟用、到期時間不同。Roma Pass 那部分只給成年人，含 2 次免費入場（任選）。2027-01-01 起使用的卡不含觀光巴士。Colosseo 站暫停服務。",
    "evidence": [
      {
        "sourceId": "omnia",
        "quote": "If you purchased the OMNIA Card package on our website, collect it at one of the ORP offices in Rome by showing the purchase confirmation email."
      },
      {
        "sourceId": "omnia",
        "quote": "The two Passes contained in the OMNIA Card package have a duration of 72 consecutive hours, but can be activated at different times and have different expiries."
      },
      {
        "sourceId": "omnia",
        "quote": "Roma Pass is a service provided by the Municipality of Rome to adult travelers only"
      },
      {
        "sourceId": "omnia",
        "quote": "IMPORTANT: the Colosseo stop is suspended until further notice."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "omniavaticanrome.org",
      "url": "https://www.omniavaticanrome.org/en/cards/omnia-card-72h",
      "obtain": "exchange_required",
      "note": "網路買後要到 ORP 辦公室取卡",
      "evidence": [
        {
          "sourceId": "omnia",
          "quote": "If you purchased the OMNIA Card package on our website, collect it at one of the ORP offices in Rome by showing the purchase confirmation email."
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "OMNIA Card 72H（官網）",
    "source_url": "https://www.omniavaticanrome.org/en/cards/omnia-card-72h",
    "fetched_at": "2026-12-09T12:10:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "omnia",
      "tier": "terms",
      "name": "OMNIA Card 72H（官網）",
      "url": "https://www.omniavaticanrome.org/en/cards/omnia-card-72h",
      "fetched_at": "2026-12-09T12:10:00Z"
    },
    {
      "id": "rp_museums",
      "tier": "official_other",
      "name": "Roma Pass 博物館清單（英文官網）",
      "url": "https://www.romapass.it/en/passionsnav/51/museums?o=2",
      "fetched_at": "2026-12-09T12:10:00Z"
    },
    {
      "id": "atac24",
      "tier": "official_other",
      "name": "ATAC ROMA 24H（官網）",
      "url": "https://www.atac.roma.it/en/tickets-and-passes/roma24h",
      "fetched_at": "2026-12-09T12:10:00Z"
    }
  ],
  "flags": [],
  "groupName": "OMNIA Card",
  "applicableArea": {
    "cities": [
      "羅馬"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。梵蒂岡博物館、拉特朗大殿等各一次，加 Roma Pass 72h（任選 2 館免費＋市區交通）；要先到 ORP 辦公室取卡。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:35:33.059Z",
    "method": "autocheck+session_read"
  }
});
