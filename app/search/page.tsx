import { getMockData } from "@/lib/mock/data";
import { WorkspaceClient } from "@/components/features/workspace/workspace-client";
import { redirect } from "next/navigation";

interface SearchPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const resolvedParams = await searchParams;
  const q = resolvedParams.q as string;

  if (!q) {
      redirect("/");
  }

  // 伺服器端直接讀資料，不透過 HTTP 呼叫自己的 /api/search：
  // 部署到 Vercel 後沒有 localhost:3000，預覽版又有登入保護，自己呼叫自己會被擋（2026-11-25）。
  // 瀏覽器端換城市時仍走 apiClient.search
  const searchData = getMockData(q);

  return (
    <main className="container mx-auto p-4 md:p-6 max-w-[1600px]">
        <WorkspaceClient initialData={searchData} city={q} />
    </main>
  );
}
