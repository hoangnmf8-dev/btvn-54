// src/app/constants/cache.constant.ts
// Quản lý tất cả cache tags tập trung, tránh gõ chuỗi trực tiếp

export const CACHE = {
  POST: {
    LIST: "posts-list",
    DETAIL: (id: string | number) => `post-detail-${id}`,
  },
} as const;
