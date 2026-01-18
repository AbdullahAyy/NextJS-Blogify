import Image from "next/image"
import Link from "next/link"
import {getPostById, getPosts} from "@/services/blog.service"
import { notFound } from "next/navigation"
import { Eye, ThumbsUp, MessageCircle } from "lucide-react"
import Navbar from "@/app/components/Navbar";
import LatestBlog from "@/app/components/LatestBlog";

interface Props {
    params: Promise<{
        id: string
    }>
}

export default async function Page({ params }: Props) {
    const { id } = await params // 🔥 KRİTİK SATIR

    if (!id) {
        notFound()
    }

    const fullPost = await getPostById(id)
    const LatestPostsData = await getPosts(1,3)
    const LatestPosts = LatestPostsData.posts

    if (!fullPost) {
        notFound()
    }

    return (
        <>
            <Navbar />

            <article className="max-w-4xl mx-auto px-4 py-10">
                {/* Cover */}
                <div className="relative w-full h-[420px] rounded-xl overflow-hidden mb-8">
                    <Image
                        src={fullPost.image}
                        alt={fullPost.title}
                        fill
                        className="object-cover"
                        priority
                    />
                </div>

                {/* Meta */}
                <div className="flex gap-6 text-sm text-gray-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Eye size={16} /> {fullPost.views ?? 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <ThumbsUp size={16} /> {fullPost.reactions?.likes ?? 0}
                    </span>
                    <span className="flex items-center gap-1">
                      <MessageCircle size={16} /> {fullPost.reactions?.dislikes ?? 0}
                    </span>
                </div>

                {/* Title */}
                <h1 className="text-3xl font-bold mb-6">
                    {fullPost.title}
                </h1>

                {/* Content */}
                <p className="text-gray-700 leading-relaxed text-lg">
                    {fullPost.body}
                </p>

                {/* Tags */}
                <div className="flex gap-2 mt-8">
                    {fullPost.tags?.map((tag: string) => (
                        <span
                            key={tag}
                            className="
                            px-3 py-1 text-xs
                            bg-red-100 text-red-600
                            rounded-full
                            transition-transform duration-200
                            hover:-translate-y-1
                            cursor-pointer

                      "
                        >
                          #{tag}
                        </span>
                    ))}
                </div>
            </article>

            {LatestPosts && (
                <LatestBlog blogs={LatestPosts} />
            )}
        </>
    )
}
