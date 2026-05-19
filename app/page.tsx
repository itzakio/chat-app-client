import Link from "next/link";

export default function Home() {
  return (
    <div className="h-screen flex flex-col justify-center items-center gap-4">
      <h1 className="text-2xl font-semibold">Welcome to Chat Application</h1> <Link className="border rounded p-2 hover:bg-white/90 hover:text-black transition-all duration-150 active:scale-98" href="/join">Join A Room</Link>
    </div>
  );
}
