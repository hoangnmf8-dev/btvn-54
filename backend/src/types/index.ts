export type PostCreate = {
  title: string;
  detail: string;
};
export type PostUpdate = {
  title?: string;
  detail?: string;
};
export type PostData = {
  id: number;
  title: string;
  detail: string;
};