"use client";
import { postApi, PostCard } from "@/entities/post";
import { PostCardSkeleton } from "@/entities/post/ui/PostCardSkeleton";
import { NotFound } from "@/shared/ui/NotFound";
import { useQuery } from "@tanstack/react-query";

const SKELETON_COUNT: number = 5;

export function PostList() {
  const {
    data: posts,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["posts"],
    queryFn: postApi.getAll,
  });

  if (isError) {
    return <NotFound mainText="Спробуйте пізніше." />;
  }

  return (
    <div className="flex flex-col justify-center gap-6 w-full max-w-sm mx-auto">
      {isLoading
        ? Array.from({ length: SKELETON_COUNT }).map((_, i) => (
            <PostCardSkeleton key={i} />
          ))
        : posts?.map((post) => <PostCard key={post.id} post={post} />)}
    </div>
  );
}
