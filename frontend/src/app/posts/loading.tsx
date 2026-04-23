// src/app/posts/loading.tsx
export default function Loading() {
  return (
    <div>
      {/* Title skeleton */}
      <div style={{ marginBottom: "2.5rem" }}>
        <div style={skeletonStyle(80, 12)} />
        <div style={{ ...skeletonStyle(260, 44), marginTop: "8px" }} />
        <div style={{ marginTop: "12px", height: "2px", width: "40px", background: "var(--border)", borderRadius: "2px" }} />
      </div>

      {/* Form skeleton */}
      <div style={{
        background: "var(--bg-card)",
        border: "1px solid var(--border)",
        borderRadius: "10px",
        padding: "1.5rem",
        marginBottom: "2.5rem",
      }}>
        <div style={skeletonStyle(120, 13)} />
        <div style={{ ...skeletonStyle("100%", 40), marginTop: "1.25rem" }} />
        <div style={{ ...skeletonStyle("100%", 76), marginTop: "1rem" }} />
        <div style={{ ...skeletonStyle(120, 36), marginTop: "1rem" }} />
      </div>

      {/* List skeletons */}
      {[1, 2, 3].map((i) => (
        <div key={i} style={{
          background: "var(--bg-card)",
          border: "1px solid var(--border)",
          borderRadius: "8px",
          padding: "1.25rem 1.5rem",
          marginBottom: "10px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}>
          <div style={{ flex: 1 }}>
            <div style={skeletonStyle(60, 11)} />
            <div style={{ ...skeletonStyle("65%", 20), marginTop: "6px" }} />
            <div style={{ ...skeletonStyle("90%", 14), marginTop: "6px" }} />
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <div style={skeletonStyle(56, 30)} />
            <div style={skeletonStyle(56, 30)} />
          </div>
        </div>
      ))}

      <style>{`
        @keyframes shimmer {
          0% { opacity: 0.4; }
          50% { opacity: 0.7; }
          100% { opacity: 0.4; }
        }
      `}</style>
    </div>
  );
}

function skeletonStyle(width: number | string, height: number): React.CSSProperties {
  return {
    width: typeof width === "number" ? `${width}px` : width,
    height: `${height}px`,
    background: "var(--border)",
    borderRadius: "4px",
    animation: "shimmer 1.4s ease infinite",
  };
}
