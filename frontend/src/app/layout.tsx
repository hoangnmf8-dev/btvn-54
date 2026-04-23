// src/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Quản lý Bài Viết",
  description: "CRUD App với Next.js App Router",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi">
      <body>
        <header style={{
          borderBottom: "1px solid var(--border)",
          padding: "0 2rem",
          height: "56px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          position: "sticky",
          top: 0,
          background: "rgba(14,14,15,0.9)",
          backdropFilter: "blur(12px)",
          zIndex: 100,
        }}>
          <a href="/posts" style={{
            fontFamily: "var(--font-display)",
            fontSize: "1.15rem",
            color: "var(--accent)",
            letterSpacing: "0.01em",
          }}>
            F8
          </a>
          <span style={{ fontSize: "0.75rem", color: "var(--text-muted)", letterSpacing: "0.08em" }}>
            NEXT.JS APP ROUTER
          </span>
        </header>
        <main style={{ maxWidth: "860px", margin: "0 auto", padding: "2rem 1.5rem 4rem" }}>
          {children}
        </main>
      </body>
    </html>
  );
}
