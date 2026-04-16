import { PostList } from "@/widgets/post-list";
import { Header } from "@/widgets/header";

export default function Home() {
  return (
    <>
      <Header />
      <main className="max-w-3xl mx-auto px-4 py-8">
        <PostList />
      </main>
    </>
  );
}
