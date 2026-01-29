import { SearchResults, CompareRequest, CompareResponse } from "@/lib/types/schema";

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

  /**
   * Compare itinerary to find the best value passes.
   * POST /api/compare
   */
  compare: async (request: CompareRequest): Promise<CompareResponse> => {
    return fetchJson<CompareResponse>("/api/compare", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(request),
    });
  }
};
