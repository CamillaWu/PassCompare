import type { Metadata } from "next";
import { LegalPage, Section, Ext } from "@/components/features/legal/legal-page";
import { CONTACT_EMAIL } from "@/lib/site-info";

export const metadata: Metadata = { title: "隱私權聲明｜票券通卡比價王" };

/**
 * 隱私權聲明（2026-12-08 Camilla 開題）。
 * 照程式「實際」怎麼做來寫，不寫範本套話：改了收資料的方式（lib/limits.ts、lib/track.ts、lib/failure-log.ts、
 * app/api/* 送出的外部服務），這頁要一起改，並更新 lib/site-info.ts 的日期。
 * 依個資法第 8 條要告知的事排段落：誰、為什麼、收什麼、給誰、留多久、你的權利、不提供會怎樣
 *
 * 外部服務一律寫「目前」＋第二節開頭說明可能更換（2026-12-11 Camilla 同意）：AI、路線、主機都可能為了費用換掉，
 * 但個資法要告知「交給誰」，所以名字照寫、不改成籠統的「第三方」。
 * AI 那條照「最寬的條款」寫（2026-12-11 Camilla 選甲）：網站有時用 Gemini 付費、有時用免費金鑰，之後也可能換 Claude，
 * 免費方案的條款允許拿內容改進產品並人工審閱，所以不能再寫「依付費條款不會拿來訓練」
 * 2026-12-16 讀行程改用 Claude（Camilla 選甲，lib/paste/read.ts），額度用完退回 Gemini，AI 那條寫出兩家；改回 Gemini 時這裡一起改
 * 第三節「每次讀成行程的數字紀錄」：上線監控（2026-12-11 Camilla 選乙，lib/paste-monitor.ts），欄位改了這裡要一起改
 */
export default function PrivacyPage() {
  return (
    <LegalPage title="隱私權聲明">
      <p>
        票券通卡比價王（以下稱「本站」）是個人開發的網站，幫你比較通票、交通卡與單買門票哪種比較省。
        本站盡量少收資料：<strong>不用註冊、沒有帳號、沒有廣告、沒有第三方分析工具</strong>。這頁說明本站會碰到哪些資料、交給誰、留多久。
      </p>

      <Section title="一、你的行程存在你自己的瀏覽器">
        <p>你加入的地點、排好的天數、存下來的行程，都只存在你這台裝置的瀏覽器（localStorage、sessionStorage），不會上傳到本站的伺服器（唯一的例外是你回報問題時自己勾選「附上這份行程」，見第三節）。清除瀏覽器的網站資料，就會一起刪掉。換一台裝置或換瀏覽器就看不到。</p>
        <p>按「分享」時，整份行程（天數、地點名稱與 Google 地點 ID、住宿、自訂項目）會壓縮後放進連結本身（網址 # 後面），同樣不會上傳到本站的伺服器。拿到連結的人都看得到這份行程，請只傳給你想給的人。連結裡不放 Google 的座標，也不放你貼上行程時的原文。</p>
      </Section>

      <Section title="二、為了算出結果，會送到外部服務的資料">
        <p>本站自己不存這些資料，但要算出結果，必須把部分內容送給下面的服務處理。它們依各自的隱私權政策處理資料。本站可能為了費用、穩定或品質更換下列服務，更換時會更新本頁與上方日期。</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>貼上的行程文字、上傳的截圖與 PDF → 第三方 AI 服務</strong>：你按下「讀成行程」時，貼上的整段文字、上傳的截圖、照片與 PDF 會送給第三方 AI 服務（目前為 Anthropic Claude；Claude 暫時無法使用時改用 Google Gemini），讀出天數與地點名稱。
            截圖與照片在送出前，會先在你的瀏覽器裡縮小、重新存成 JPEG，照片裡的拍攝地點等資訊（EXIF）會一併去掉。
            有文字的 PDF 會先在你的瀏覽器裡取出文字，只送出文字、不送檔案本身；掃描的 PDF 沒有文字可取，才會送出整份檔案。
            本站伺服器不保存這些文字與檔案，只記數字（字數級距、檔案數量、讀出幾個地點、用量），見第三節。
            本站會視用量與費用，採用不同的 AI 服務及方案，無法事先指定。部分服務方案的條款允許服務提供者將送出的內容用於改進其產品與服務，並可能經人工審閱。由於無法事先得知採用哪一種服務，請一律以此情況評估，送出前移除個人資料。
            文字送出前，會先在你的瀏覽器裡自動遮掉有固定格式的個資：電話、email、護照與身分證號碼、卡號、訂位代號；AI 讀完的結果也會再遮一次。
            姓名沒有固定格式，程式無法自動遮掉；截圖與 PDF 裡的字也無法事先遮掉，會原樣交給 AI 讀。AI 只會取出天數與地點名稱，不會把姓名寫進你的行程。
            如果在意，截圖與訂單 PDF 請先裁掉姓名、護照號碼等部分。
            （目前使用的服務條款：<Ext href="https://ai.google.dev/gemini-api/terms">Gemini API 條款</Ext>、<Ext href="https://www.anthropic.com/legal/commercial-terms">Anthropic 商業條款</Ext>）
          </li>
          <li>
            <strong>貼上的行程網址 → 那個網站</strong>：如果你只貼一個網址（例如 Funliday、Google 文件），本站伺服器會去讀那一頁一次，
            取出天數與地點名稱（行程網站只取地點名稱，不取地址、電話），放回輸入框，再照上一條送給 AI 服務。只讀公開的頁面；本站不保存網址與頁面內容。
            那一頁上看得到的東西（例如作者暱稱）可能一起被讀到。
          </li>
          <li>
            <strong>地點名稱、座標 → 地圖服務（目前為 Google 地圖平台）</strong>：搜尋地點、找地點位置、估算兩地之間的交通時間與車資。
            （<Ext href="https://policies.google.com/privacy">Google 隱私權政策</Ext>）
          </li>
          <li>
            <strong>日本的起訖站與座標 → 日本路線服務（目前為 NAVITIME，經 RapidAPI）</strong>：估算日本的電車路線與車資。
          </li>
        </ul>
        <p>匯率資料是本站向台灣中央銀行等公開來源抓取，不會帶上你的任何資料。</p>
      </Section>

      <Section title="三、本站伺服器記下的東西">
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>次數上限用的編號</strong>：為了防止有人把免費額度用光，「讀成行程」每人每天有次數上限。
            本站用你的 IP 位址算出一串雜湊編號來計數，<strong>不保存 IP 本身</strong>，編號在 2 天後自動刪除。
          </li>
          <li>
            <strong>使用次數統計</strong>：只記「某一天、某個步驟（例如開了首頁、看到比價結果）發生了幾次」，以及外部服務出錯的次數。
            不記是誰、不記 IP、不記行程內容與地點。統計保存 120 天，出錯紀錄保存 8 天。
          </li>
          <li>
            <strong>每次「讀成行程」的數字紀錄</strong>：為了知道讀行程的功能準不準，每讀一次，本站記一筆只有數字與種類的紀錄：
            送的是文字、連結（只記是哪一類網站）、截圖還是 PDF，字數的範圍，讀出幾天、幾個地點、幾個要你確認，用了哪個 AI 模型與花費、花了幾秒；
            以及之後在同一個分頁裡，你確認、換掉、刪掉了幾個讀出來的地點，自己又加了幾個，有沒有按「復原」、有沒有看到比價結果。
            <strong>不記行程內容、地點名稱、網址、檔名與 IP</strong>。每筆配一個這次讀行程專用的隨機編號，跟你是誰、跟上面的 IP 雜湊編號都沒有關係。保存 90 天後自動刪除。
          </li>
          <li>
            <strong>你主動送出的「回報問題」</strong>：在比價結果下方按「回報問題」送出時，本站會存下你選的問題類型、你寫的說明、
            這次的比價結果（買法名稱與金額），以及你選填的 Email。<strong>只有你勾選「附上這份行程」時</strong>，才會一起存下每天的地點名稱與順序（不含住宿、座標和貼上的原文）。
            這些內容只有站長看得到，用來修正錯誤；有留 Email 才會回信給你。保存 90 天後自動刪除。為了防止灌爆，每天送出次數用上面同一種 IP 雜湊編號計數，編號不跟回報內容存在一起。
          </li>
          <li>
            <strong>主機紀錄</strong>：本站目前架在 Vercel 上，資料存在 Upstash。這兩家服務在正常運作中可能短期記錄連線資訊（例如 IP、瀏覽器種類），依各自的政策處理。
            （<Ext href="https://vercel.com/legal/privacy-policy">Vercel 隱私權政策</Ext>、<Ext href="https://upstash.com/trust/privacy.pdf">Upstash 隱私權政策</Ext>）
          </li>
        </ul>
      </Section>

      <Section title="四、Cookie">
        <p>一般使用者不會被放任何 cookie。只有網站管理者登入後台時會用一個 cookie 記住登入狀態。</p>
      </Section>

      <Section title="五、蒐集的目的與不提供的影響">
        <p>上面這些資料只用來算出比價結果、防止濫用、改善網站，不會賣給任何人，也不用來打廣告。</p>
        <p>你可以完全不用「貼上行程」：改用搜尋框一個一個加地點，行程文字與檔案就不會送給 AI。</p>
      </Section>

      <Section title="六、你的權利">
        <p>
          依個人資料保護法，你可以查詢、閱覽、要求補充更正、停止蒐集利用或刪除你的個人資料。
          因為本站幾乎不保存能認出你是誰的資料，多數情況下伺服器上沒有可以查的東西；你的行程在你自己的瀏覽器裡，你隨時可以自己刪除。
          有疑問請寫信到 <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline">{CONTACT_EMAIL}</a>。
        </p>
      </Section>

      <Section title="七、這份聲明的修改">
        <p>本站收資料的方式或使用的外部服務改變時會更新這頁，並修改上方的日期。</p>
      </Section>
    </LegalPage>
  );
}
