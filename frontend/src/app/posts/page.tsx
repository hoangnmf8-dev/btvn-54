// src/app/posts/page.tsx
import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import Link from "next/link";
import { CACHE } from "@/app/constants/cache.constant";
import DeleteButton from "@/app/components/DeleteButton";
import type { Post } from "@/app/types";

const API_URL = "http://localhost:3100";

async function getPosts(): Promise<Post[]> {
  const res = await fetch(`${API_URL}/posts`, {
    cache: "force-cache",
    next: { tags: [CACHE.POST.LIST] },
  });
  if (!res.ok) return [];
  return res.json();
}

export default async function PostsPage() {
  const posts = await getPosts();

  // Server Action inline - thêm mới bài viết
  async function createPost(formData: FormData) {
    "use server";
    const title = formData.get("title") as string;
    const content = formData.get("content") as string;

    if (!title?.trim() || !content?.trim()) return;

    await fetch(`${API_URL}/posts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, content }),
    });

    revalidateTag(CACHE.POST.LIST);
    redirect("/posts");
  }

  return (
    <div>
      <div style={{ marginBottom: "2.5rem" }}>
        <p style={{ fontSize: "0.75rem", color: "var(--text-muted)", letterSpacing: "0.12em", marginBottom: "6px" }}>
          QUẢN LÝ NỘI DUNG
        </p>
        <h1 style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 5vw, 2.8rem)",
          fontWeight: 400,
          color: "var(--text-primary)",
          lineHeight: 1.15,
        }}>
          Danh sách Bài Viết
        </h1>
        <div style={{
          marginTop: "12px",
          height: "2px",
          width: "40px",
          background: "var(--accent)",
          borderRadius: "2px",
        }} />
      </div>

      {/* Form thêm mới */}
      <section style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "1.5rem",
        marginBottom: "2.5rem",
      }}>
        <h2 style={{
          fontSize: "0.85rem",
          fontWeight: 500,
          letterSpacing: "0.08em",
          color: "var(--accent)",
          marginBottom: "1.25rem",
          textTransform: "uppercase",
        }}>
          ✦ Thêm bài viết mới
        </h2>
        <form action={createPost} style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
          <div>
            <label style={labelStyle}>Tiêu đề</label>
            <input
              name="title"
              required
              placeholder="Nhập tiêu đề bài viết..."
              style={inputStyle}
            />
          </div>
          <div>
            <label style={labelStyle}>Nội dung</label>
            <textarea
              name="content"
              required
              rows={3}
              placeholder="Nhập nội dung bài viết..."
              style={{ ...inputStyle, resize: "vertical", lineHeight: 1.6 }}
            />
          </div>
          <div>
            <button type="submit" style={submitBtnStyle}>
              + Thêm bài viết
            </button>
          </div>
        </form>
      </section>

      {posts.length === 0 ? (
        <div style={{
          textAlign: "center",
          padding: "4rem 2rem",
          color: "var(--text-muted)",
          border: "1px dashed var(--border)",
          borderRadius: "10px",
        }}>
          <div style={{ fontSize: "2rem", marginBottom: "12px" }}>✦</div>
          <p>Chưa có bài viết nào. Hãy thêm bài viết đầu tiên!</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
          {posts.map((post, index) => (
            <article key={post.id} style={{
              background: "var(--bg-card)",
              border: "1px solid var(--border)",
              borderRadius: "8px",
              padding: "1.25rem 1.5rem",
              display: "flex",
              alignItems: "flex-start",
              justifyContent: "space-between",
              gap: "1.5rem",
              marginBottom: "10px",
              transition: "border-color 0.15s",
            }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{
                  fontSize: "0.7rem",
                  color: "var(--text-muted)",
                  letterSpacing: "0.1em",
                  marginBottom: "4px",
                }}>
                  #{index + 1} · ID {post.id}
                </div>
                <h3 style={{
                  fontFamily: "var(--font-display)",
                  fontSize: "1.15rem",
                  fontWeight: 400,
                  color: "var(--text-primary)",
                  marginBottom: "4px",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  whiteSpace: "nowrap",
                }}>
                  {post.title}
                </h3>
                <p style={{
                  fontSize: "0.85rem",
                  color: "var(--text-secondary)",
                  overflow: "hidden",
                  display: "-webkit-box",
                  WebkitLineClamp: 2,
                  WebkitBoxOrient: "vertical",
                  lineHeight: 1.5,
                }}>
                  {post.content}
                </p>
              </div>

              <div style={{ display: "flex", gap: "8px", flexShrink: 0, alignItems: "center" }}>
                <Link href={`/posts/edit/${post.id}`} style={{
                  padding: "6px 14px",
                  fontSize: "0.8rem",
                  fontWeight: 400,
                  letterSpacing: "0.04em",
                  border: "1px solid var(--border-light)",
                  borderRadius: "var(--radius)",
                  background: "transparent",
                  color: "var(--text-secondary)",
                  transition: "all 0.15s",
                  display: "inline-flex",
                  alignItems: "center",
                }}>
                  Sửa
                </Link>
                <DeleteButton id={post.id} />
              </div>
            </article>
          ))}
        </div>
      )}

      <p style={{
        marginTop: "2rem",
        textAlign: "center",
        fontSize: "0.75rem",
        color: "var(--text-muted)",
      }}>
        {posts.length} bài viết
      </p>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  display: "block",
  fontSize: "0.78rem",
  fontWeight: 400,
  color: "var(--text-secondary)",
  letterSpacing: "0.06em",
  marginBottom: "6px",
  textTransform: "uppercase",
};

const inputStyle: React.CSSProperties = {
  width: "100%",
  padding: "10px 14px",
  background: "var(--bg)",
  border: "1px solid var(--border)",
  borderRadius: "var(--radius)",
  color: "var(--text-primary)",
  fontSize: "0.9rem",
  outline: "none",
  transition: "border-color 0.15s",
};

const submitBtnStyle: React.CSSProperties = {
  padding: "9px 20px",
  background: "var(--accent-dim)",
  border: "1px solid var(--accent)",
  borderRadius: "var(--radius)",
  color: "var(--accent)",
  fontSize: "0.85rem",
  fontWeight: 400,
  letterSpacing: "0.04em",
  cursor: "pointer",
  transition: "all 0.15s",
};
