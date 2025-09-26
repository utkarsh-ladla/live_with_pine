// src/components/Header.jsx
import Link from "next/link";
import Image from "next/image";

// ✅ Server Component: fully SSR
export default function Header() {
  return (
    <header className="w-full bg-white dark:bg-black shadow-md fixed top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 sm:px-12 h-16">
        {/* Logo */}
        <Link href="/">
          <div className="flex items-center gap-2 cursor-pointer">
            <Image src="/logo.svg" alt="Logo" width={32} height={32} />
            <span className="font-bold text-lg text-gray-900 dark:text-white">
              RandomChat
            </span>
          </div>
        </Link>

        {/* Navigation */}
        <nav className="hidden sm:flex items-center gap-6 font-medium text-gray-700 dark:text-gray-200">
          <Link href="/">Home</Link>
          <Link href="/about">About</Link>
          <Link href="/terms">Terms</Link>
        </nav>
      </div>
    </header>
  );
}
