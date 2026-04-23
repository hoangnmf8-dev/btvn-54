"use server";
// src/app/posts/action.ts

import { revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { CACHE } from "@/app/constants/cache.constant";

const API_URL = "http://localhost:3100";

export async function deleteAction(id: number | string) {
  await fetch(`${API_URL}/posts/${id}`, {
    method: "DELETE",
  });

  revalidateTag(CACHE.POST.LIST);
  revalidateTag(CACHE.POST.DETAIL(id));

  redirect("/posts");
}
