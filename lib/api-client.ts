import { SearchResults } from "@/lib/types/schema";

class ApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = "ApiError";
  }
}

async function fetchJson<T>(url: string, options?: RequestInit): Promise<T> {
  // Determine base URL
  let fullUrl = url;
  if (typeof window === 'undefined' && url.startsWith('/')) {
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    fullUrl = `${baseUrl}${url}`;
  }

  const res = await fetch(fullUrl, options);
  
  if (!res.ok) {
    let errorMessage = `HTTP Error ${res.status}`;
    try {
      const errorBody = await res.json();
      if (errorBody.error) errorMessage = errorBody.error;
    } catch {
      // ignore JSON parse error
    }
    throw new ApiError(res.status, errorMessage);
  }

  return res.json();
}

export const apiClient = {
  /**
   * Search for attractions and passes in a city.
   * GET /api/search?q={city}
   */
  search: async (city: string): Promise<SearchResults> => {
    const params = new URLSearchParams({ q: city });
    return fetchJson<SearchResults>(`/api/search?${params.toString()}`);
  },
  // POST /api/compare 2026-12-12 拿掉（程式審查 中1）：比價早就在瀏覽器算（workspace-client 直接呼叫 comparePlans），
  // 這支沒人用，卻收任何人送來的整包資料、沒有上限，等於留一個可以讓伺服器空轉的入口
};
