// components/PostFeed.tsx
"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabaseClient";

type Post = {
  id: string;
  name: string;      // added
  message: string;   // renamed from message
  created_at: string;
};

export default function PostFeed() {
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    fetchPosts();

    // Realtime subscription to new posts
    const channel = supabase
      .channel("posts")
      .on(
        "postgres_changes",
        { event: "INSERT", schema: "public", table: "posts" },
        (payload) => {
          setPosts((prev) => [payload.new as Post, ...prev]);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  async function fetchPosts() {
    const { data, error } = await supabase
      .from("posts")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error && data) setPosts(data as Post[]);
  }

  return (
    <div className="space-y-4 mt-4">
      {posts.map((post) => (
        <div key={post.id} className="p-4 border rounded">
          <p>
            <strong>{post.name}</strong>: {post.message}
          </p>
          <small className="text-gray-500">
            {new Date(post.created_at).toLocaleString()}
          </small>
        </div>
      ))}
    </div>
  );
}
