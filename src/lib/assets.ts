const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

/**
 * Gắn tiền tố basePath cho các đường dẫn tĩnh trong public/
 * để ảnh hiển thị đúng cả khi chạy local lẫn deploy lên GitHub Pages.
 */
export function assetPath(path: string): string {
  if (!path.startsWith("/")) return path;
  return `${BASE_PATH}${path}`;
}
