import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LEGAL_UPDATED } from "@/lib/site-info";

/**
 * 隱私權聲明、使用條款共用的版面：標題、最後修改日、內文。
 * 字級跟網站其他頁一樣用 16px 起跳（字級串 12-07 的決定），法律文字更要讀得清楚
 */
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50 px-4 py-10">
      <article className="mx-auto max-w-2xl space-y-6 text-base leading-relaxed text-slate-700">
        <Link href="/" className="inline-flex items-center gap-1 text-sm text-slate-500 hover:underline">
          <ArrowLeft className="h-4 w-4" />回首頁
        </Link>
        <header className="space-y-1">
          <h1 className="text-3xl font-bold text-slate-900">{title}</h1>
          <p className="text-sm text-slate-500">最後修改：{LEGAL_UPDATED}</p>
        </header>
        {children}
      </article>
    </div>
  );
}

export function Section({ title, id, children }: { title: string; id?: string; children: React.ReactNode }) {
  return (
    // id：讓頁尾的連結能直接跳到這一段（例如「資料出處」）；scroll-mt 留一點上方空間
    <section id={id} className="scroll-mt-6 space-y-2">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      {children}
    </section>
  );
}

/** 外部連結：開新分頁，看完條款還在原頁 */
export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="text-primary underline">{children}</a>;
}
