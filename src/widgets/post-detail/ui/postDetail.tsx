import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Post } from "@/entities/post";
import { Button } from "@/components/ui/button";
import Link from "next/link";

interface PostDetailProps {
  post: Post;
}

export function PostDetail({ post }: PostDetailProps) {
  return (
    <Card className="w-full text-white bg-[#181818] border-zinc-800 ">
      <CardHeader>
        <CardTitle className="font-bold leading-tight">{post.title}</CardTitle>
      </CardHeader>

      <CardContent>
        <p className="text-sm text-zinc-400">{post.body}</p>
      </CardContent>

      <CardFooter>
        <Button asChild variant="outline" className="w-full">
          <Link href={`/`}>Назад</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
