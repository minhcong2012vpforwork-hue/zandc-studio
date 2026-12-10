import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#FAF8F5] px-6 text-center text-[#1C1917]">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9A6330]">
        Z&C Studio · 404
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
        Không tìm thấy trang bạn yêu cầu
      </h1>
      <p className="mt-3 max-w-md text-sm text-stone-600">
        Trang sản phẩm này có thể đã được di chuyển hoặc chưa tồn tại. Hãy quay
        về trang chủ để khám phá bộ sưu tập Montessori của Z&C Studio.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#1C1917] px-6 py-3 text-xs font-semibold text-[#FAF8F5] transition hover:bg-[#9A6330]"
      >
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Về trang chủ Z&C Studio</span>
      </Link>
    </main>
  );
}
