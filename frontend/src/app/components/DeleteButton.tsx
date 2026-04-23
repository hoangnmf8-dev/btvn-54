"use client";
// src/app/components/DeleteButton.tsx

import { useState } from "react";
import { deleteAction } from "@/app/posts/action";

type Props = {
  id: number | string;
};

export default function DeleteButton({ id }: Props) {
  const [loading, setLoading] = useState(false);

  const handleDelete = async () => {
    if (!confirm("Bạn có chắc muốn xóa bài viết này?")) return;
    setLoading(true);
    try {
      await deleteAction(id);
    } finally {
      setLoading(false);
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={loading}
      style={{
        padding: "6px 14px",
        fontSize: "0.8rem",
        fontWeight: 400,
        letterSpacing: "0.04em",
        border: "1px solid",
        borderColor: loading ? "var(--border)" : "var(--danger)",
        borderRadius: "var(--radius)",
        background: loading ? "var(--bg-hover)" : "var(--danger-dim)",
        color: loading ? "var(--text-muted)" : "var(--danger)",
        cursor: loading ? "not-allowed" : "pointer",
        transition: "all 0.15s ease",
        minWidth: "90px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        gap: "6px",
      }}
    >
      {loading ? (
        <>
          <span style={{
            display: "inline-block",
            width: "10px",
            height: "10px",
            border: "1.5px solid var(--text-muted)",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "spin 0.6s linear infinite",
          }} />
          Đang xóa...
        </>
      ) : (
        "Xóa"
      )}
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </button>
  );
}
