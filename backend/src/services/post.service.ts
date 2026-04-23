import { readFile, writeFile } from "node:fs/promises"
import { PostCreate, PostData, PostUpdate } from "../types";

export const postService = {
  async getAllPost() {
    const data = await readFile("db.json", "utf8");
    return JSON.parse(data);
  },
  async getPost(postId: number) {
    const rawData = await readFile("db.json", "utf8");
    const data = JSON.parse(rawData);
    const postData = data.find((post: PostData) => post.id === postId);
    if(!postData) {
      throw new Error("Không tìm thấy bài viết!");
    }
    return postData;
  },
  async createPost(postData: PostCreate) {
    try {
      const rawData = await readFile("db.json", "utf8");
      const data = JSON.parse(rawData);
      const newData = [
        ...data,
        {
          id: data[data.length - 1].id + 1 || 0,
        ...postData
        }
      ];
      await writeFile("db.json", JSON.stringify(newData));
      return {
        id: data[data.length - 1].id + 1,
        ...postData
      };
    } catch(error) {
      console.log(error)
    }
  },
  async updatePost(postData: PostUpdate, postId: number) {
    try {
      const rawData = await readFile("db.json", "utf8");
      const postsData = JSON.parse(rawData);
      const indexOfPost = postsData.findIndex((post: PostData) => post.id === postId);
      if(indexOfPost < 0) {
        throw new Error("Không tìm thấy bài viết");
      };
      postsData[indexOfPost] = {
        ...postsData[indexOfPost],
        ...postData
      };
      await writeFile("db.json", JSON.stringify(postsData));
      return postsData[indexOfPost];
    } catch(error) {
      console.log(error);
    }
  },
  async deletePost(postId: number) {
    try {
      const rawData = await readFile("db.json", "utf8");
      const postsData = JSON.parse(rawData);
      const indexOfPost = postsData.findIndex((post: PostData) => post.id === postId);
      if(indexOfPost < 0) {
        throw new Error("Không tìm thấy bài viết");
      };
      postsData.splice(indexOfPost, 1);
      await writeFile("db.json", JSON.stringify(postsData));
      return;
    } catch(error) {
      console.log(error);
    }
  }
}