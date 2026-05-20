"use client";
import { Menu, Send, UserRound, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { io, Socket } from "socket.io-client";

// Define proper types
interface Message {
  user: string;
  text: string;
  time?: string;
}

interface User {
  id: string;
  name: string;
  room: string;
}

const ChatContent = () => {
  const searchParams = useSearchParams();
  const name = searchParams.get("name");
  const room = searchParams.get("room");
  const socketRef = useRef<Socket | null>(null);
  const [message, setMessage] = useState<string>("");
  const [messages, setMessages] = useState<Message[]>([]); // Typed as Message array
  const [users, setUsers] = useState<User[]>([]); // Typed as User array
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (!name || !room) return;

    socketRef.current = io(process.env.NEXT_PUBLIC_SOCKET_URL);

    socketRef.current.emit("join", { name, room }, (error: string | null) => {
      if (error) {
        alert(error);
      }
    });

    socketRef.current.on("message", (message: Message) => {
      setMessages((existingMsgs) => [...existingMsgs, message]);
    });

    socketRef.current.on("userList", (data: { roomUsers: User[] }) => {
      console.log("Received userList data:", data);
      setUsers(data?.roomUsers || []);
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.disconnect();
        socketRef.current.close();
      }
    };
  }, [name, room]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    const checkScreenSize = () => {
      setShow(window.innerWidth >= 768); // false on md and below ( < 768px )
    };

    checkScreenSize(); // Check on mount

    window.addEventListener("resize", checkScreenSize);

    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const sendMessageHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (message.trim()) {
      socketRef.current?.emit("message", message);
      setMessage("");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center ">
      {/* Users Sidebar */}
      <div
        className={`${show ? "translate-x-0" : "-translate-x-full"} translation-all duration-150 ease-in-out absolute md:static top-0 left-0 z-10 bg-black w-full border p-4 rounded space-y-4 h-screen`}
      >
        <div className="flex justify-between items-center">
          <p>Users ({users.length} )</p>{" "}
          <button
            className="rounded-full md:hidden border size-6 flex justify-center items-center bg-red-500 cursor-pointer active:scale-98 transition-all duration-200 p-1"
            onClick={() => setShow(!show)}
          >
            {" "}
            <X size={18} />
          </button>
        </div>
        <div>
          {users.map((user, index) => (
            <p key={user?.id || index} className="flex items-center gap-2">
              <span>
                <UserRound
                  size={12}
                  className="border size-4 mb-0.5 rounded-full overflow-hidden"
                />
              </span>
              {user?.name}
            </p>
          ))}
          {users.length === 0 && (
            <p className="text-gray-500 text-sm">No users online</p>
          )}
        </div>
      </div>

      {/* Chat Area */}
      <div className="w-full flex flex-col border p-4 rounded space-y-4 h-screen">
        <div className="flex w-full justify-between items-center">
          <button className="md:hidden" onClick={() => setShow(!show)}>
            {" "}
            <Menu size={18} />
          </button>{" "}
          <h2>Room: {room}</h2>
          <Link
            href="/"
            className="rounded-full border size-6 flex justify-center items-center bg-red-500 cursor-pointer active:scale-98 transition-all duration-200"
          >
            <X size={18} />
          </Link>
        </div>
        <div
          className="flex-1 h-[calc(100vh-104px)] flex flex-col scrollbar scrollbar-thin
  scrollbar-thumb-slate-500
  scrollbar-track-transparent"
        >
          <div className="py-4 px-2 overflow-y-auto flex flex-col gap-1 flex-1">
            {messages.map((message, index) => (
              <div key={index} className="flex flex-col mx-2 mb-2">
                <p
                  className={`text-[10px] ${message.user === name && "text-right"}`}
                >
                  {message.user === name ? "You" : message.user}
                </p>
                <div
                  className={`flex ${message.user === name ? "justify-end" : "justify-start"}`}
                >
                  <p
                    className={`outline p-1 rounded-lg w-fit max-w-[80%] ${
                      message.user === name
                        ? "rounded-br-none bg-white/90 text-black"
                        : "rounded-bl-none"
                    }`}
                  >
                    {message.text}
                  </p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={sendMessageHandler} className="space-x-2 flex mt-2">
            <input
              type="text"
              placeholder="Type your message..."
              className="outline focus:outline-2 focus:outline-white p-1 w-full rounded"
              value={message}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                setMessage(e.target.value)
              }
            />
            <button
              type="submit"
              className="border rounded px-2 active:scale-98 transition-all duration-200 cursor-pointer"
            >
              <Send size={16} />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatContent;
