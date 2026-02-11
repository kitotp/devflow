import Image from "next/image";

export default function Home() {
  return (
    <div className="bg-black h-screen text-white flex flex-col justify-center items-center">
      <h1>Track your progress</h1>
      <button className="border border-px px-4 py-2">Login</button>
    </div>
  );
}
