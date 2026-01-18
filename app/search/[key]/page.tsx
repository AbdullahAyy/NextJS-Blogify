import { notFound } from "next/navigation";
import LatestBlog from "@/app/components/LatestBlog";
import Navbar from "@/app/components/Navbar";
import { getPostsForKey } from "@/services/blog.service";
import Card from "@/app/components/Card";

interface Props {
    params: Promise<{ key: string }>
}

export default async function SearchPage({ params }: Props) {
    const { key } = await params;

    console.log(key);

    // if (!key) notFound()

    const result = await getPostsForKey(key);

    if (!result || !result.posts || result.posts.length === 0) {
        return (
            <>
                <Navbar />
                <div className="max-w-4xl mx-auto px-4 py-10 text-center">
                    <h1 className="text-2xl font-bold mb-4">Aradığınız içerik bulunamadı</h1>
                    <p className="text-gray-500">"{key}" için sonuç bulunamadı.</p>
                </div>
            </>
        )
    }

    return (
        <>
            <Navbar />

            <div className="mx-auto px-4 py-10">
                <h1 className="text-2xl font-bold mb-6">
                    "{key}" için arama sonuçları
                </h1>

                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6'>
                    {result.posts.map((card: any) => (
                        <Card key={card.id} {...card} />
                    ))}
                </div>
            </div>
        </>
    )
}