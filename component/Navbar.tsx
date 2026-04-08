"use client";

import Link from "next/link";

export default function Navbar() {
    return (
        <nav className="flex items-center justify-between px-6 py-4 shadow-md bg-white">

            {/* logo */}
            <h1 className="text-xl font-bold text-blue-600">
                ReBuyX
            </h1>

            {/* LINKS */}
            <div className="flex gap-6">
                <Link href="/" className="hover:text-blue-500 text-black">
                    Home
                </Link>

                <Link href="/" className="hover:text-blue-500 text-black">
                    Sell
                </Link>

                <Link href="/" className="hover:text-blue-500 text-black">
                    Dashboard
                </Link>
            </div>

            {/* Auth button */}
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer">
                Login
            </button>
        </nav>
    )
}