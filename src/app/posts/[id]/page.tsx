"use client";
import { postApi } from "@/entities/post";
import { NotFound } from "@/shared/ui/NotFound";
import { PostDetail, PostDetailSkeleton } from "@/widgets/post-detail";
import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";

export default function PostPage() {
  const { id } = useParams();
  const {
    data: post,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["post", id],
    queryFn: () => postApi.getById(id as string),
    enabled: !!id,
  });

  if (isLoading)
    return (
      <div className="flex flex-col justify-center w-full max-w-2xl mx-auto px-4 py-8">
        <PostDetailSkeleton />
      </div>
    );

  if (isError || !post) return <NotFound mainText={"Пост не знайдено"} />;

  return (
    <div className="flex flex-col justify-center w-full max-w-2xl mx-auto px-4 py-8">
      <PostDetail post={post} />
    </div>
  );
}
