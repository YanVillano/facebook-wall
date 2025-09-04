import CreatePost from "@/components/CreatePost";
import PostFeed from "@/components/PostFeed";

export default function HomePage() {
  return (
    <main className="max-w-lg mx-auto mt-8">
      <h1 className="text-2xl font-bold mb-4">Facebook Wall</h1>
      <CreatePost />
      <PostFeed />
    </main>
  );
}
