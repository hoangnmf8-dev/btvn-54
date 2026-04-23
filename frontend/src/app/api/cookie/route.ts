// src/app/api/cookie/route.ts
import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

/**
 * Route Handler: GET /api/cookie?key=<tên_cookie>
 * Đọc cookie httpOnly từ server và trả về giá trị dưới dạng JSON
 * (Client-side JS không thể đọc httpOnly cookie trực tiếp)
 */
export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url);
  const key = searchParams.get("key");

  if (!key) {
    return NextResponse.json(
      { error: "Thiếu tham số 'key' trong query string" },
      { status: 400 }
    );
  }

  const cookieStore = await cookies();
  const cookie = cookieStore.get(key);

  if (!cookie) {
    return NextResponse.json(
      { key, value: null, message: `Không tìm thấy cookie với key: "${key}"` },
      { status: 404 }
    );
  }

  return NextResponse.json({
    key: cookie.name,
    value: cookie.value,
  });
}
