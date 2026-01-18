"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import SearchInput from "@/app/components/SearchInput";

export default function Navbar() {
    const [mobileOpen, setMobileOpen] = useState(false);

    return (
        <nav className="relative bg-gray-800 dark:bg-gray-800/50 dark:after:pointer-events-none dark:after:absolute dark:after:inset-x-0 dark:after:bottom-0 dark:after:h-px dark:after:bg-white/10">
            <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
                <div className="relative flex h-16 items-center justify-between">
                    {/* Mobile menu button */}
                    <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:outline-offset-1 focus:outline-indigo-500"
                        >
                            <span className="sr-only">Open main menu</span>
                            {!mobileOpen ? (
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    className="w-6 h-6"
                                >
                                    <path
                                        d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            ) : (
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="1.5"
                                    className="w-6 h-6"
                                >
                                    <path
                                        d="M6 18 18 6M6 6l12 12"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                    />
                                </svg>
                            )}
                        </button>
                    </div>

                    {/* Logo + Menu */}
                    <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
                        <div className="flex items-center space-x-2">
                            <Link href="/">
                                <Image
                                    src="https://tailwindcss.com/plus-assets/img/logos/mark.svg?color=indigo&shade=500"
                                    alt="Logo"
                                    width={32}
                                    height={32}
                                    className="h-8 w-auto"
                                />
                            </Link>
                            <h1 className="text-white text-lg font-semibold">Blogify</h1>
                        </div>

                        <div className="hidden sm:ml-6 sm:flex space-x-4">
                            <Link
                                href="/"
                                className="rounded-md bg-gray-900 px-3 py-2 text-sm font-medium text-white dark:bg-gray-950/50"
                            >
                                Ana Sayfa
                            </Link>
                        </div>
                    </div>

                    {/* Search input */}
                    <SearchInput />
                </div>
            </div>

            {/* Mobile menu */}
            {mobileOpen && (
                <div className="sm:hidden px-2 pt-2 pb-3 space-y-1">
                    <Link
                        href="/"
                        className="block rounded-md bg-gray-900 px-3 py-2 text-base font-medium text-white dark:bg-gray-950/50"
                    >
                        Ana Sayfa
                    </Link>
                    <Link
                        href="/team"
                        className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                    >
                        Team
                    </Link>
                    <Link
                        href="/projects"
                        className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                    >
                        Projects
                    </Link>
                    <Link
                        href="/calendar"
                        className="block rounded-md px-3 py-2 text-base font-medium text-gray-300 hover:bg-white/5 hover:text-white"
                    >
                        Calendar
                    </Link>
                </div>
            )}
        </nav>
    );
}
