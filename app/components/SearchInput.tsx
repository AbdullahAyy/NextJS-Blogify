'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function SearchInput() {
    const [query, setQuery] = useState('');
    const router = useRouter();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!query) return;
        router.push(`/search/${encodeURIComponent(query)}`);
    };

    return (
        <form onSubmit={handleSubmit} className="relative">
            <input
                type="text"
                placeholder="Search..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="rounded-md bg-gray-700 text-white placeholder-gray-300 px-3 py-1 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:w-48"
            />
            <button
                type="submit"
                className="absolute right-0 top-0 h-full px-3 bg-indigo-600 text-white rounded-r-md hover:bg-indigo-700"
            >
                Go
            </button>
        </form>
    );
}
