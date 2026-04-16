import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Post } from "../types";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface PostCardProps {
  post: Post;
}

export function PostCard({ post }: PostCardProps) {
  const previewText =
    post.body.length > 30 ? `${post.body.slice(0, 30)}...` : post.body;

  return (
    <Card className="w-full text-white bg-[#181818] border-zinc-800 ">
      <CardHeader>
        <CardTitle className="font-bold leading-tight line-clamp-1">
          {post.title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-zinc-400">{previewText}</p>
      </CardContent>

      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/posts/${post.id}`}>Детальніше</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
