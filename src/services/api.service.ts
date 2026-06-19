type HTTPMethod =
  | "GET"
  | "POST"
  | "PUT"
  | "PATCH"
  | "DELETE";

type RequestOptions<T> = {
  method?: HTTPMethod;
  data?: T;
  headers?: HeadersInit;
};

const REQUEST_TIMEOUT = 10000;

// src/services/apiService.ts

async function request<TResponse, TBody = unknown>(
  url: string,
  options: RequestOptions<TBody> = {}
): Promise<TResponse> {
  if (
    typeof window !== "undefined" &&
    !navigator.onLine
  ) {
    throw new Error(
      "No internet connection"
    );
  }

  const controller =
    new AbortController();

  const timeoutId = setTimeout(
    () => controller.abort(),
    REQUEST_TIMEOUT
  );

  try {
    const response = await fetch(url, {
      method:
        options.method ?? "GET",

      headers: {
        "Content-Type":
          "application/json",

        ...options.headers,
      },

      body: options.data
        ? JSON.stringify(
            options.data
          )
        : undefined,

      signal: controller.signal,
    });

    const contentType =
      response.headers.get(
        "content-type"
      );

    let result;

    if (
      contentType?.includes(
        "application/json"
      )
    ) {
      result =
        await response.json();
    } else {
      result =
        await response.text();
    }

    if (!response.ok) {
      throw new Error(
        result?.message ||
          `Request failed (${response.status})`
      );
    }

    return result as TResponse;
  } catch (error) {
    if (
      error instanceof DOMException &&
      error.name ===
        "AbortError"
    ) {
      throw new Error(
        "Request timed out"
      );
    }

    throw error;
  } finally {
    clearTimeout(timeoutId);
  }
}

const apiService = {
  get<TResponse>(
    url: string
  ) {
    return request<TResponse>(
      url
    );
  },

  post<
    TResponse,
    TBody
  >(
    url: string,
    data: TBody
  ) {
    return request<
      TResponse,
      TBody
    >(url, {
      method: "POST",
      data,
    });
  },

  put<
    TResponse,
    TBody
  >(
    url: string,
    data: TBody
  ) {
    return request<
      TResponse,
      TBody
    >(url, {
      method: "PUT",
      data,
    });
  },

  delete<TResponse>(
    url: string
  ) {
    return request<TResponse>(
      url,
      {
        method: "DELETE",
      }
    );
  },
};

export default apiService;

