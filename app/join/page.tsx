"use client";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { HelpCircle, X } from "lucide-react"; // Optional: Add icons

const JoinPage = () => {
  const [name, setName] = useState("");
  const [room, setRoom] = useState("");
  const [showInstructions, setShowInstructions] = useState(false);
  const router = useRouter();

  const submitHandler = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && room.trim()) {
      router.push(`/chat?name=${name}&room=${room}`);
    }
  };

  return (
    <div className="min-h-screen flex justify-center items-center">
      <div className="flex flex-col gap-4 items-center max-w-75 px-8 py-16 border rounded relative">
        <h4 className="text-xl font-semibold">Join Chat</h4>
        <form
          className="flex flex-col items-center gap-4 w-full"
          onSubmit={submitHandler}
        >
          <input
            className="outline focus:outline-2 focus:outline-white p-2 rounded w-full"
            type="text"
            required
            placeholder="Enter Name..."
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="outline focus:outline-2 focus:outline-white p-2 rounded w-full"
            type="text"
            required
            placeholder="Enter Room Name..."
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />
          <button
            type="submit"
            className="hover:bg-white/80 hover:text-black outline px-8 py-2 rounded font-semibold active:scale-98 transition-all duration-200 cursor-pointer"
          >
            Join
          </button>
        </form>
<div className="text-center space-y-2"><p>Rooms You can join:</p>
<div className="flex flex-col gap-2">
  <button onClick={()=>setRoom("Public")} className="hover:bg-white/80 hover:text-black outline px-8 py-2 rounded font-semibold active:scale-98 transition-all duration-200 cursor-pointer">Public</button>
  <button onClick={()=>setRoom("Private")} className="hover:bg-white/80 hover:text-black outline px-8 py-2 rounded font-semibold active:scale-98 transition-all duration-200 cursor-pointer">Private</button>
</div>
</div>
        {/* How to use button with icon */}
        <button
          onClick={() => setShowInstructions(!showInstructions)}
          className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300 transition-colors duration-200 mt-2 cursor-pointer"
        >
          <HelpCircle size={14} />
          {showInstructions ? "Hide instructions" : "How to use?"}
        </button>

        {/* Instructions with animation */}
        {showInstructions && (
          <div className="relative w-full mt-2 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800 animate-in slide-in-from-top-2 fade-in duration-200">
            {/* Close button inside instructions (optional) */}
            <button
              onClick={() => setShowInstructions(false)}
              className="absolute top-2 right-2 text-yellow-600 hover:text-yellow-800 dark:text-yellow-400 dark:hover:text-yellow-300 cursor-pointer"
            >
              <X size={14} />
            </button>
            
            <p className="text-xs font-semibold text-yellow-800 dark:text-yellow-300 mb-2">
              📋 How to use:
            </p>
            <ol className="text-xs text-yellow-700 dark:text-yellow-400 space-y-1 list-decimal list-inside">
              <li>Enter your name and room name</li>
              <li>Enter an existing room name to join that group</li>
              <li>Enter a new room name to create a new group</li>
            </ol>
          </div>
        )}
      </div>
    </div>
  );
};

export default JoinPage;