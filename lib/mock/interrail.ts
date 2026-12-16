/**
 * Interrail 全國鐵路通票（2026-12-16，Camilla 選乙：區域型通票補到歐洲全國鐵路通票）。
 * 2026-09-10 起 Eurail 併入 Interrail，非歐洲居民也在 interrail.com 買（選 Outside Europe）。
 * 價格是成人二等、EUR；高速車訂位費寫在排除的 fee（契約 v3.34，決定 73）。
 * 不收 Great Britain、Switzerland 的 One Country Pass：條款 4.4.3 限歐洲居民，台灣旅客不能用；倫敦、瑞士只掛 Global Pass。
 * Global Pass 掛在每個歐洲地區：同一張票跨國時，多地區會合成一段比（lib/multi-region.ts）。
 */
import { IR_AT_3 } from "./extracted/interrail-austria-3";
import { IR_AT_4 } from "./extracted/interrail-austria-4";
import { IR_AT_5 } from "./extracted/interrail-austria-5";
import { IR_AT_6 } from "./extracted/interrail-austria-6";
import { IR_AT_8 } from "./extracted/interrail-austria-8";
import { IR_BNL_3 } from "./extracted/interrail-benelux-3";
import { IR_BNL_4 } from "./extracted/interrail-benelux-4";
import { IR_BNL_5 } from "./extracted/interrail-benelux-5";
import { IR_BNL_6 } from "./extracted/interrail-benelux-6";
import { IR_BNL_8 } from "./extracted/interrail-benelux-8";
import { IR_CZ_3 } from "./extracted/interrail-czechia-3";
import { IR_CZ_4 } from "./extracted/interrail-czechia-4";
import { IR_CZ_5 } from "./extracted/interrail-czechia-5";
import { IR_CZ_6 } from "./extracted/interrail-czechia-6";
import { IR_CZ_8 } from "./extracted/interrail-czechia-8";
import { IR_FR_3 } from "./extracted/interrail-france-3";
import { IR_FR_4 } from "./extracted/interrail-france-4";
import { IR_FR_5 } from "./extracted/interrail-france-5";
import { IR_FR_6 } from "./extracted/interrail-france-6";
import { IR_FR_7 } from "./extracted/interrail-france-7";
import { IR_FR_8 } from "./extracted/interrail-france-8";
import { IR_DE_3 } from "./extracted/interrail-germany-3";
import { IR_DE_4 } from "./extracted/interrail-germany-4";
import { IR_DE_5 } from "./extracted/interrail-germany-5";
import { IR_DE_7 } from "./extracted/interrail-germany-7";
import { IR_DE_10 } from "./extracted/interrail-germany-10";
import { IR_DE_15 } from "./extracted/interrail-germany-15";
import { IR_HU_3 } from "./extracted/interrail-hungary-3";
import { IR_HU_4 } from "./extracted/interrail-hungary-4";
import { IR_HU_5 } from "./extracted/interrail-hungary-5";
import { IR_HU_6 } from "./extracted/interrail-hungary-6";
import { IR_HU_8 } from "./extracted/interrail-hungary-8";
import { IR_IT_3 } from "./extracted/interrail-italy-3";
import { IR_IT_4 } from "./extracted/interrail-italy-4";
import { IR_IT_5 } from "./extracted/interrail-italy-5";
import { IR_IT_6 } from "./extracted/interrail-italy-6";
import { IR_IT_8 } from "./extracted/interrail-italy-8";
import { IR_ES_3 } from "./extracted/interrail-spain-3";
import { IR_ES_4 } from "./extracted/interrail-spain-4";
import { IR_ES_5 } from "./extracted/interrail-spain-5";
import { IR_ES_6 } from "./extracted/interrail-spain-6";
import { IR_ES_8 } from "./extracted/interrail-spain-8";
import { IR_GL_4 } from "./extracted/interrail-global-4";
import { IR_GL_5 } from "./extracted/interrail-global-5";
import { IR_GL_7 } from "./extracted/interrail-global-7";
import { IR_GL_15C } from "./extracted/interrail-global-15c";

export const INTERRAIL_AT = [IR_AT_3, IR_AT_4, IR_AT_5, IR_AT_6, IR_AT_8];
export const INTERRAIL_BNL = [IR_BNL_3, IR_BNL_4, IR_BNL_5, IR_BNL_6, IR_BNL_8];
export const INTERRAIL_CZ = [IR_CZ_3, IR_CZ_4, IR_CZ_5, IR_CZ_6, IR_CZ_8];
export const INTERRAIL_FR = [IR_FR_3, IR_FR_4, IR_FR_5, IR_FR_6, IR_FR_7, IR_FR_8];
export const INTERRAIL_DE = [IR_DE_3, IR_DE_4, IR_DE_5, IR_DE_7, IR_DE_10, IR_DE_15];
export const INTERRAIL_HU = [IR_HU_3, IR_HU_4, IR_HU_5, IR_HU_6, IR_HU_8];
export const INTERRAIL_IT = [IR_IT_3, IR_IT_4, IR_IT_5, IR_IT_6, IR_IT_8];
export const INTERRAIL_ES = [IR_ES_3, IR_ES_4, IR_ES_5, IR_ES_6, IR_ES_8];
export const INTERRAIL_GLOBAL = [IR_GL_4, IR_GL_5, IR_GL_7, IR_GL_15C];
