import { apiClient } from "@/lib/api-client";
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

  // Fetch initial data (SSR)
  // In a real app, this would match 'q'. 
  // For MVP, api/search returns Tokyo data regardless, but let's simulate the flow.
  const searchData = await apiClient.search(q);

  return (
    <main className="container mx-auto p-4 md:p-6 max-w-[1600px]">
        <WorkspaceClient initialData={searchData} city={q} />
    </main>
  );
}
