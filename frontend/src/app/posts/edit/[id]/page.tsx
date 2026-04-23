// src/app/posts/edit/[id]/page.tsx
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import Link from "next/link";
import { CACHE } from "@/app/constants/cache.constant";
import type { Post } from "@/app/types";

const API_URL = "http://localhost:3100";

async function getPost(id: string): Promise<Post | null> {
  const res = await fetch(`${API_URL}/posts/${id}`, {
    cache: "force-cache",
    next: { tags: [CACHE.POST.DETAIL(id)] },
  });
  if (!res.ok) return null;
  return res.json();
}

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;
  const post = await getPost(id);

  if (!post) {
    return (
      <div style={{ textAlign: "center", padding: "4rem", color: "var(--text-muted)" }}>
        <p style={{ fontFamily: "var(--font-display)", fontSize: "1.5rem", marginBottom: "1rem" }}>
          Không tìm thấy bài viết
        </p>
        <Link href="/posts" style={{ color: "var(--accent)", fontSize: "0.9rem" }}>
          ← Về danh sách
        </Link>
      </div>
    );
  }

  // Server Action inline - cập nhật bài viết
  async function updatePost(formData: FormData) {
    "use server";
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    if (!title?.trim() || !content?.trim()) return;

    await fetch(`${API_URL}/posts/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    revalidateTag(CACHE.POST.LIST);
    revalidateTag(CACHE.POST.DETAIL(id));

    redirect("/posts");
  }

  return (
    <div>
      {/* Breadcrumb + Tiêu đề */}
      <div style={{ marginBottom: "2.5rem" }}>
        <Link href="/posts" style={{
          fontSize: "0.8rem",
          color: "var(--text-muted)",
          letterSpacing: "0.06em",
          display: "inline-flex",
          alignItems: "center",
          gap: "6px",
          marginBottom: "1rem",
          transition: "color 0.15s",
        }}>
          ← Danh sách bài viết
        </Link>
        <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", letterSpacing: "0.12em", marginBottom: "6px" }}>
          CHỈNH SỬA · ID {post.id}
        </p>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.6rem, 4vw, 2.4rem)",
          fontWeight: 400,
          color: "var(--text-primary)",
          lineHeight: 1.2,
          marginBottom: "8px",
        }}>
          Cập nhật Bài Viết
        </h1>
        <div style={{ height: "2px", width: "40px", background: "var(--accent)", borderRadius: "2px" }} />
      </div>

      {/* Form chỉnh sửa */}
      <section style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "2rem",
      }}>
        <form action={updatePost} style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
          <div>
            <label style={labelStyle}>Tiêu đề</label>
            <input
              name="title"
              required
              defaultValue={post.title}
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Nội dung</label>
            <textarea
              name="content"
              required
              rows={6}
              defaultValue={post.content}
              style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
            />
          </div>

          <div style={{ display: "flex", gap: "10px", paddingTop: "4px" }}>
            <button type="submit" style={{
              padding: "10px 24px",
              background: "var(--accent-dim)",
              border: "1px solid var(--accent)",
              borderRadius: "var(--radius)",
              color: "var(--accent)",
              fontSize: "0.875rem",
              fontWeight: 400,
              letterSpacing: "0.04em",
              cursor: "pointer",
              transition: "all 0.15s",
            }}>
              ✓ Lưu thay đổi
            </button>
            <Link href="/posts" style={{
              padding: "10px 20px",
              background: "transparent",
              border: "1px solid var(--border)",
              borderRadius: "var(--radius)",
              color: "var(--text-secondary)",
              fontSize: "0.875rem",
              letterSpacing: "0.04em",
              display: "inline-flex",
              alignItems: "center",
            }}>
              Hủy
            </Link>
          </div>
        </form>
      </section>

      {/* Xem trước nội dung hiện tại */}
      <section style={{
        marginTop: "1.5rem",
        padding: "1.25rem 1.5rem",
        background: "transparent",
        border: "1px solid var(--border)",
        borderRadius: "8px",
        borderStyle: "dashed",
      }}>
        <p style={{ fontSize: "0.72rem", color: "var(--text-muted)", letterSpacing: "0.1em", marginBottom: "8px" }}>
          NỘI DUNG HIỆN TẠI
        </p>
        <p style={{ fontSize: "0.875rem", color: "var(--text-secondary)", lineHeight: 1.7 }}>
          {post.content}
        </p>
      </section>
    </div>
  );
}

// Styles
const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.78rem",
  fontWeight: 400,
  color: "var(--text-secondary)",
  letterSpacing: "0.06em",
  marginBottom: "7px",
  textTransform: "uppercase",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "11px 14px",
  background: "var(--bg)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  color: "var(--text-primary)",
  fontSize: "0.9rem",
  outline: "none",
  transition: "border-color 0.15s",
};
