import type { Metadata } from "next";
import Link from "next/link";
import { Ext, LegalPage, Section } from "@/components/features/legal/legal-page";
import { CONTACT_EMAIL, ISSUES_URL } from "@/lib/site-info";

export const metadata: Metadata = { title: "使用條款｜票券通卡比價王" };

/**
 * 使用條款與免責（2026-12-08 Camilla 開題）。
 * 重點是「價格可能過期、AI 可能讀錯、結果僅供參考」：這些是比價王本來就會發生的事（CLAUDE.md 規則 3 也要求
 * 算不準的地方要讓使用者看得到），條款只是把網站上分散的說明集中寫一次
 */
export default function TermsPage() {
  return (
    <LegalPage title="使用條款">
      <p>使用票券通卡比價王（以下稱「本站」）即表示你同意以下條款。本站免費提供，由個人開發與維護。</p>

      <Section title="一、比價結果僅供參考">
        <ul className="list-disc space-y-2 pl-5">
          <li>票價、通票涵蓋範圍與使用規則，是本站從各官方網站整理而來。官方可能隨時調整，本站資料可能過期或有誤。<strong>購買前請以官方網站公告為準。</strong></li>
          <li>交通時間與車資是依地圖服務估算，實際路線、票價可能不同。</li>
          {/* OSM 的 ODbL 授權要求標示出處並讓人找得到授權（osmfoundation.org/wiki/Attribution）；
              不是地圖畫面，所以放在容易找到的條款頁就夠，主畫面不加字（2026-12-09 Camilla 選甲） */}
          <li>首爾車站位置資料來自 <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer" className="text-primary underline">© OpenStreetMap 貢獻者</a>，以開放資料庫授權（ODbL）提供。</li>
          <li>本站有些規則刻意不算或算不準，會在結果旁標出並寫進「計算前提」，請一併閱讀。</li>
          <li>因依賴本站結果而產生的任何損失（例如買錯票、多花的錢），本站不負賠償責任。</li>
        </ul>
      </Section>

      <Section title="二、AI 讀行程">
        <p>「貼上行程」由 AI 讀出天數與地點，可能讀錯、漏掉或對到錯的地點。讀完請自己核對一次。貼上或上傳的內容（包括截圖、PDF）請不要包含姓名、護照號碼、電話、訂位代號等個人資料（詳見<Link href="/privacy" className="text-primary underline">隱私權聲明</Link>）。</p>
      </Section>

      <Section title="三、外部網站">
        <p>本站的「前往」「官網」「來源」連結會開到第三方網站。本站不是代理商，不經手購買與付款，目前也沒有從購買連結抽取佣金。購買、退票等問題請洽該網站。</p>
      </Section>

      <Section title="四、使用限制">
        <ul className="list-disc space-y-2 pl-5">
          <li>部分功能（例如讀行程）每人每天有次數上限，全站每天也有總上限，用完隔天再試。</li>
          <li>請不要用程式自動、大量呼叫本站，也不要試圖繞過次數上限或干擾網站運作。</li>
        </ul>
      </Section>

      <Section title="五、服務變動">
        <p>本站可能隨時修改、暫停或停止部分功能，也可能修改這份條款；修改後會更新上方的日期。</p>
      </Section>

      <Section title="六、準據法與聯絡">
        <p>本條款依中華民國法律解釋。有任何問題請寫信到 <a href={`mailto:${CONTACT_EMAIL}`} className="text-primary underline">{CONTACT_EMAIL}</a>。</p>
        <p>發現價格或規則算錯，也可以到 <a href={ISSUES_URL} target="_blank" rel="noopener noreferrer" className="text-primary underline">GitHub Issues</a> 公開回報（需要 GitHub 帳號，內容所有人都看得到，請不要寫個人資料）。</p>
      </Section>

      {/* 資料出處（2026-12-12 Camilla 選丙：頁尾放連結、內容寫在這裡）。
          國土數值情報的利用規約要求標出處，並在加工過時寫明；之後加新的公開資料（例如車站資料）也寫在這段 */}
      <Section title="七、資料出處" id="data-sources">
        <p>本站判斷「這一站在不在通票的範圍內」時，用到下列公開的邊界資料：</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>日本的市區町村與都道府縣邊界：出處為<Ext href="https://nlftp.mlit.go.jp/ksj/">國土交通省「國土數值情報（行政區域資料）」</Ext>，經 <Ext href="https://github.com/smartnews-smri/japan-topography">SmartNews Media Research Institute japan-topography</Ext> 簡化，本站再合併、簡化並把海岸線往外推後使用。</li>
          <li>日本 JR 區域票的範圍，以及通票有效區間的車站清單：出處為<Ext href="https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2024.html">國土交通省「國土數值情報（鐵道資料）」</Ext>與<Ext href="https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-P11-2022.html">「國土數值情報（バス停留所資料）」</Ext>，本站依各票官方範圍圖或官網寫的區間挑出範圍內的車站與巴士站，再把車站周圍畫成一塊範圍、或列成車站清單後使用。</li>
          {/* 2026-12-16：日本景點到達路線的下車站座標也用國土數值情報（規約要求標出處、註明加工）；Google 條款不准存座標所以不用 Google */}
          <li>日本景點到達路線的下車站位置：出處為<Ext href="https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2024.html">國土交通省「國土數值情報（鐵道資料）」</Ext>與<Ext href="https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-P11-2022.html">「國土數值情報（バス停留所資料）」</Ext>，本站依業者與站名挑出車站、巴士站，同名的幾個點取平均後使用。</li>
          <li>德國的邦界、布達佩斯與布拉格的市界：<Ext href="https://www.naturalearthdata.com/">Natural Earth</Ext>（公有領域）。</li>
        </ul>
        <p>邊界經過簡化，跟實際界線有幾百公尺的誤差，所以邊界附近的車站本站會標成「不確定」，不會直接當作涵蓋。部分範圍是照通票官方的範圍圖描的近似值，以官方公告為準。</p>
      </Section>
    </LegalPage>
  );
}
