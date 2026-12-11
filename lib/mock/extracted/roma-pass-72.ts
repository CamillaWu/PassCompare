import { PassSchema, type Pass } from "../../types/schema";

/**
 * Roma Pass 72h：AI 讀官方條款產生的合約資料
 *
 * 由 npm run extract:pipeline -- publish roma_pass_72 產生，不要手改：要更新就重跑 read → check → verify → publish。
 * 批次 .extract-runs/pipeline-roma_pass_72-2026-12-09T19-31-04；檢查結果在 vault 的 03 驗證/確認清單/【檢查】。
 * 由對話中的 Claude 讀、程式檢查通過、沒有 AI 核對（契約 v3.30，決定 66）。

 */
export const ROMA_PASS_72: Pass = PassSchema.parse({
  "id": "pass_ATT_ROM_RP72",
  "name": "72h",
  "category": "attraction",
  "price": 62.9,
  "validity": {
    "type": "continuous_hours",
    "hours": 72
  },
  "startTrigger": "first_use",
  "coverage": [
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Accademia Nazionale di San Luca",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ 寫這處本來就免費、不分身分，Roma Pass 的免費名額不用花在這裡"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Accademia Nazionale di San Luca"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Entry is always free to the following museums"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_museums",
          "quote": "Booking is compulsory."
        },
        {
          "sourceId": "rp_faq",
          "quote": "For Galleria Borghese reservation is required. We recommend to book at least 10 days in advance."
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Galleria Nazionale d’Arte Antica in Palazzo Barberini e Palazzo Corsini - Palazzo Barberini",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Galleria Nazionale d’Arte Antica in Palazzo Barberini e Palazzo Corsini - Palazzo Barberini"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Galleria Nazionale d’Arte Antica in Palazzo Barberini e Palazzo Corsini - Palazzo Corsini",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Galleria Nazionale d’Arte Antica in Palazzo Barberini e Palazzo Corsini - Palazzo Corsini"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Musei di Villa Torlonia - Casina delle Civette",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Musei di Villa Torlonia - Casina delle Civette"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Musei di Villa Torlonia - Casino Nobile",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Musei di Villa Torlonia - Casino Nobile"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Carlo Bilotti Aranciera di Villa Borghese",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ 寫這處本來就免費、不分身分，Roma Pass 的免費名額不用花在這裡"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Carlo Bilotti Aranciera di Villa Borghese"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Entry is always free to the following museums"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo della Repubblica Romana e della memoria garibaldina",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ 寫這處本來就免費、不分身分，Roma Pass 的免費名額不用花在這裡"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo della Repubblica Romana e della memoria garibaldina"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Entry is always free to the following museums"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo delle Mura",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ 寫這處本來就免費、不分身分，Roma Pass 的免費名額不用花在這裡"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo delle Mura"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Entry is always free to the following museums"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo di Casal de’ Pazzi",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ 寫這處本來就免費、不分身分，Roma Pass 的免費名額不用花在這裡"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo di Casal de’ Pazzi"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Entry is always free to the following museums"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo di Scultura Antica Giovanni Barracco",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ 寫這處本來就免費、不分身分，Roma Pass 的免費名額不用花在這裡"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo di Scultura Antica Giovanni Barracco"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Entry is always free to the following museums"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Napoleonico",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ 寫這處本來就免費、不分身分，Roma Pass 的免費名額不用花在這裡"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Napoleonico"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Entry is always free to the following museums"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Nazionale Romano - Palazzo Altemps",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano - Palazzo Altemps"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Nazionale Romano - Palazzo Massimo",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano - Palazzo Massimo"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Nazionale Romano - Terme di Diocleziano",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano - Terme di Diocleziano"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Museo Pietro Canonica a Villa Borghese",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ 寫這處本來就免費、不分身分，Roma Pass 的免費名額不用花在這裡"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Pietro Canonica a Villa Borghese"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Entry is always free to the following museums"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_museums",
          "quote": "Advance booking is mandatory for the Colosseum."
        },
        {
          "sourceId": "rp_faq",
          "quote": "The Roma Pass can be used for normal access to the monument (Arena, Underground and Belvedere excluded)."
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico dell'Appia Antica - Antiquarium Di Lucrezia Romana",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico dell'Appia Antica - Antiquarium Di Lucrezia Romana"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico dell'Appia Antica - Complesso di Capo di Bove",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico dell'Appia Antica - Complesso di Capo di Bove"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico dell'Appia Antica - Mausoleo di Cecilia Metella e Castrum Caetani",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico dell'Appia Antica - Mausoleo di Cecilia Metella e Castrum Caetani"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Parco Archeologico dell'Appia Antica - Villa dei Quintili e Santa Maria Nova",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ「combined entrance」：這一組用同一次入場參觀整組，可以分在卡的不同天。所以整組可能只佔一個免費名額；本站先照每處各佔一個算（保守）"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Parco Archeologico dell'Appia Antica - Villa dei Quintili e Santa Maria Nova"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Combined entry means the possibility to visit a circuit of museums and/or archaeological sites using a single entrance"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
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
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        }
      ]
    },
    {
      "mode": "quota",
      "quota": 2,
      "nameInTerms": "Villa di Massenzio e Mausoleo di Romolo",
      "conditions": [
        {
          "kind": "reservation_required",
          "note": "官網 FAQ 寫這處本來就免費、不分身分，Roma Pass 的免費名額不用花在這裡"
        }
      ],
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Villa di Massenzio e Mausoleo di Romolo"
        },
        {
          "sourceId": "rp_card",
          "quote": "Free entry: in 2 museums/archaeological sites/experiences included"
        },
        {
          "sourceId": "rp_faq",
          "quote": "The user can also choose to use the reduced admission before starting to use the free admission and in which of the museums and/or affiliated sites he wants to use the gratuity"
        },
        {
          "sourceId": "rp_faq",
          "quote": "Entry is always free to the following museums"
        }
      ]
    }
  ],
  "perks": [
    {
      "nameInTerms": "Museo Nazionale Romano - Palazzo Altemps",
      "offer": {
        "kind": "other",
        "text": "語音導覽特價 €4"
      },
      "note": "出示 Roma Pass",
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano - Palazzo Altemps — For Roma Pass holders special discount on audioguide: 4€."
        }
      ]
    },
    {
      "nameInTerms": "Museo Nazionale Romano - Palazzo Massimo",
      "offer": {
        "kind": "other",
        "text": "語音導覽特價 €4"
      },
      "note": "出示 Roma Pass",
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano - Palazzo Massimo — For Roma Pass holders special discount on audioguide: 4€."
        }
      ]
    },
    {
      "nameInTerms": "Museo Nazionale Romano - Terme di Diocleziano",
      "offer": {
        "kind": "other",
        "text": "語音導覽特價 €4、3D 虛擬實境眼鏡特價 €4"
      },
      "note": "出示 Roma Pass",
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Museo Nazionale Romano - Terme di Diocleziano — For Roma Pass holders special discount on audioguide: 4€, virtual reality viewer 3D: 4€."
        }
      ]
    },
    {
      "nameInTerms": "Terme di Caracalla",
      "offer": {
        "kind": "other",
        "text": "語音導覽特價 €4"
      },
      "note": "出示 Roma Pass",
      "evidence": [
        {
          "sourceId": "rp_museums",
          "quote": "Terme di Caracalla — For Roma Pass holders special discount on audioguide: 4€."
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
          "bus",
          "tram"
        ],
        "scope": {
          "kind": "all_lines"
        },
        "certainty": "stated",
        "evidence": [
          {
            "sourceId": "rp_card",
            "quote": "Public transport: unlimited access to the urban network for 72 hours"
          },
          {
            "sourceId": "rp_faq",
            "quote": "Roma Pass Public Transport (for access to Atac public transport)"
          },
          {
            "sourceId": "rp_card",
            "quote": "which must be shown at the Metro gates to open them, or to Atac staff for onboard checks on buses or trams"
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
    "paymentMethods": [
      "credit_card",
      "mobile_pay"
    ],
    "activationDeadline": {
      "monthsAfterPurchase": 6
    },
    "refund": {
      "kind": "non_refundable",
      "note": "不退款；買了超過 6 個月沒用也不退",
      "evidence": [
        {
          "sourceId": "rp_faq",
          "quote": "Zètema does not provide refunds of the Roma Pass purchased in case of cancellation by the customer"
        }
      ]
    },
    "note": "博物館與大眾運輸是兩張分開啟用的 QR 碼，各自起算效期：博物館第一次刷卡起算，交通要在 App 手動啟用。博物館免費名額可以自己挑要用在哪一館（不用是第一個，也可以先買優惠價再用免費）。科羅賽（含羅馬廣場、帕拉提諾）與波各塞美術館一定要預約。不含特展，部分特展要另付費。每月第一個週日國營博物館本來就免費。",
    "evidence": [
      {
        "sourceId": "rp_faq",
        "quote": "Once purchased, the card can be used immediately, within 6 months of purchase"
      },
      {
        "sourceId": "rp_faq",
        "quote": "The first Sunday of each month, the museums are free."
      },
      {
        "sourceId": "rp_faq",
        "quote": "Some temporary exhibitions may have an additional cost to the entrance fee for exempt visitors."
      }
    ]
  },
  "purchaseChannels": [
    {
      "kind": "official_site",
      "name": "Roma Pass Web Site",
      "url": "https://www.romapass.it/en/card-roma-pass",
      "obtain": "digital",
      "note": "買完會收到 PNR 碼，到 App 兌換成 QR 碼",
      "evidence": [
        {
          "sourceId": "rp_faq",
          "quote": "Roma Pass Web Site : Log in to the site, register an account and buy RomaPass directly"
        }
      ]
    },
    {
      "kind": "official_app",
      "name": "Roma Pass app",
      "obtain": "digital",
      "evidence": [
        {
          "sourceId": "rp_faq",
          "quote": "Roma Pass app: Download the App, register an account and buy directly the RomaPass"
        }
      ]
    },
    {
      "kind": "authorized_agent",
      "name": "Authorized dealers",
      "obtain": "digital",
      "note": "在銷售點買，會收到 PNR 碼，到 App 兌換",
      "evidence": [
        {
          "sourceId": "rp_faq",
          "quote": "Authorized dealers: Present yourself at the point of sale that suits you best"
        }
      ]
    }
  ],
  "provenance": {
    "source_name": "Roma Pass 介紹與價格（英文官網）",
    "source_url": "https://www.romapass.it/en/card-roma-pass",
    "fetched_at": "2026-12-09T11:30:00Z",
    "is_official": true
  },
  "sources": [
    {
      "id": "rp_card",
      "tier": "terms",
      "name": "Roma Pass 介紹與價格（英文官網）",
      "url": "https://www.romapass.it/en/card-roma-pass",
      "fetched_at": "2026-12-09T11:30:00Z"
    },
    {
      "id": "rp_museums",
      "tier": "terms",
      "name": "Roma Pass 博物館清單（英文官網）",
      "url": "https://www.romapass.it/en/passionsnav/51/museums?o=2",
      "fetched_at": "2026-12-09T11:30:00Z"
    },
    {
      "id": "rp_faq",
      "tier": "official_other",
      "name": "Roma Pass FAQ（英文官網）",
      "url": "https://www.romapass.it/en/faq",
      "fetched_at": "2026-12-09T11:30:00Z"
    },
    {
      "id": "atac24",
      "tier": "official_other",
      "name": "ATAC ROMA 24H（官網）",
      "url": "https://www.atac.roma.it/en/tickets-and-passes/roma24h",
      "fetched_at": "2026-12-09T11:30:00Z"
    }
  ],
  "flags": [],
  "groupName": "Roma Pass",
  "applicableArea": {
    "cities": [
      "羅馬"
    ]
  },
  "rawTerms": "由 AI 讀官方條款產生（claude-session/sonnet-5.5），經程式檢查與 AI 核對，每條規則附原文。羅馬 46 個博物館、遺址任選 2 個免費、其他打折，加 72 小時市區公車、電車、地鐵；競技場、博格賽要預約。",
  "review": {
    "model": "claude-session/sonnet-5.5",
    "checkedAt": "2026-12-10T10:35:29.591Z",
    "method": "autocheck+session_read"
  }
});
