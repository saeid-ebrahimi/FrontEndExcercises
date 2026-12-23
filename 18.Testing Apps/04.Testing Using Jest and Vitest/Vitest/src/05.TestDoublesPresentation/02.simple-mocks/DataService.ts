import type { TComment } from "./type";

export async function getCommentForPost(
  id: string,
): Promise<TComment[]> {
  console.log(`getting comments for post ${id}`);
  const comments: TComment[] = [];
  comments.push({
    content: "This it great!",
  });
  comments.push({
    content: "Nice Car!",
  });

  return comments;
}
