import { Request, Response } from "express";
import { postService } from "../services/post.service";

export const postController = {
  async getAll(req: Request, res: Response) {
    const data = await postService.getAllPost();
    res.status(200).json(data);
  },
  async get(req: Request, res: Response) {
    const data = await postService.getPost(+req.params.id!);
    res.status(200).json(data);
  },
  async create(req: Request, res: Response) {
    const postData = req.body;
    const newPost = await postService.createPost(postData);
    res.status(201).json({
      success: true,
      message: "Thêm mới bài viết thành công",
      data: newPost
    });
  },
  async update(req: Request, res: Response) {
    const postData = req.body;
    const postId = +req.params.id!;
    const newPost = await postService.updatePost(postData, postId);
    res.status(200).json({
      success: true,
      message: "Cập nhật bài viết thành công",
      data: newPost
    });
  },
  async delete(req: Request, res: Response) {
    const postData = await postService.deletePost(+req.params.id!);
    res.status(200).json({
      success: true,
      message: "Xóa bài viết thành công",
    })
  }
}