"use client";
import { useState } from "react";
import { supabase } from "../lib/supabaseClient";

export default function CreatePost() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name.trim() || !message.trim()) {
      alert("Please enter your name and a message!");
      return;
    }

    const { error } = await supabase
      .from("posts")
      .insert([{ name, message }]);

    if (error) {
      console.error("Insert error:", JSON.stringify(error, null, 2));
    } else {
      setName("");
      setMessage("");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        className="border p-2 w-full"
      />
      <textarea
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="What's on your mind?"
        className="border p-2 w-full"
        maxLength={280}
      />
      <button
        type="submit"
        className="bg-blue-500 text-white px-4 py-2 rounded"
      >
        Share
      </button>
    </form>
  );
}
