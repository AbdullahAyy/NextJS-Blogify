"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Pagination from "@/app/components/Pagination";
import Card from "@/app/components/Card";
import Navbar from "@/app/components/Navbar";
import { getPosts } from "@/services/blog.service";

export default ({initialPage = 1}) => {
    const pathname = usePathname();
    const match = pathname.match(/\/page\/(\d+)/);
    const currentPage = match ? parseInt(match[1]) : initialPage;

    const [pageNumber, setPageNumber] = useState(currentPage);
    const [posts, setPosts] = useState<any[]>([]);
    const [totalPages, setTotalPages] = useState(1);

    const limit = 8;

    useEffect(() => {
        setPageNumber(currentPage);

        getPosts(currentPage, limit).then(({ posts, total }) => {
            setPosts(posts);
            setTotalPages(Math.ceil(total / limit));
        });
    }, [currentPage]);

    return (
        <>
            <Navbar />

            <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6'>
                {posts.map((card: any) => (
                    <Card key={card.id} {...card} />
                ))}
            </div>

            <Pagination pageNumber={pageNumber} totalPages={totalPages} basePath="/page" />
        </>
    );
}
