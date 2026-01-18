import Image from 'next/image'
import Link from 'next/link'

export default ({ blogs }) => (
    <div className="max-w-4xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs?.map((blog) => (
                <div key={blog.id} className="bg-red-50 rounded-xl p-2">
                    <div className="w-full rounded-xl overflow-hidden">
                        <Link href={`/${blog.id}`}>
                            <Image
                                src={blog.image}
                                alt={blog.title}
                                width={600}
                                height={400}
                                className="w-full h-auto object-cover hover:scale-105 transition-transform duration-200 rounded-xl"
                                priority
                            />
                        </Link>

                        <Link
                            href={`/${blog.id}`}
                            className="block mt-2 font-semibold text-sm text-gray-800 hover:text-red-500 transition-colors duration-200 "
                        >
                            <span className="line-clamp-1">{blog.title}</span>
                        </Link>
                    </div>
                </div>
            ))}
        </div>
    </div>
)
