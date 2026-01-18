import Image from 'next/image'
import Link from 'next/link'
import { ThumbsUp, ThumbsDown, Eye } from 'lucide-react'

export default function Card({
 id,
 title,
 body,
 image,
 reactions,
 tags,
 views
}) {
    return (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            {image && (
                <Image
                    src={image}
                    alt={title}
                    width={600}
                    height={300}
                    className="w-full h-64 object-cover"
                />
            )}

            <div className="p-6">
                <ul className="flex gap-3">
                    <li className="flex gap-1 items-center">
                        <ThumbsUp size={16} color="#df0101" strokeWidth={2.5} />
                        <span>{reactions.likes}</span>
                    </li>
                    <li className="flex gap-1 items-center">
                        <ThumbsDown size={16} color="#df0101" strokeWidth={2.5} />
                        <span>{reactions.dislikes}</span>
                    </li>
                    <li className="flex gap-1 items-center">
                        <Eye size={16} color="#df0101" strokeWidth={2.5} />
                        <span>{views}</span>
                    </li>
                </ul>

                <h3 className="text-xl font-bold mt-3">
                    <Link href={`/${id}`} className="hover:text-red-600 line-clamp-1">
                        {title}
                    </Link>
                </h3>

                <p className="mt-3 line-clamp-3">{body}</p>

                <ul className="flex gap-2 mt-3">
                    {tags?.map(tag => (
                        <li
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
                        </li>
                    ))}
                </ul>

                <Link
                    href={`/${id}`}
                    className="mt-4 block bg-slate-900 text-white px-4 py-2 rounded"
                >
                    Devamını oku →
                </Link>
            </div>
        </div>
    )
}
