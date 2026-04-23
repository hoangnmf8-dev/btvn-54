// src/app/types/index.ts

export type Post = {
  id: number | string;
  title: string;
  content: string;
};

export type PostCreate = {
  title: string;
  content: string;
};

export type PostUpdate = {
  title?: string;
  content?: string;
};
