const API_URL = 'https://dummyjson.com'

/**
 * Ortak güvenli fetch helper
 */
const safeFetch = async (url: string) => {
    const res = await fetch(url, {
        next: { revalidate: 60 },
    })

    if (!res.ok) {
        throw new Error(`API Error: ${res.status} ${res.statusText}`)
    }

    const contentType = res.headers.get('content-type')

    if (!contentType || !contentType.includes('application/json')) {
        const text = await res.text()
        console.error('❌ API JSON dönmedi:', text)
        throw new Error('Invalid JSON response')
    }

    return res.json()
}

/**
 * Tüm postlar
 */
export const getPosts = async (page: number, limit: number = 8) => {
    const skip = (page - 1) * limit; // hangi içerikten başlamalı
    const data = await safeFetch(`${API_URL}/posts?limit=${limit}&skip=${skip}`);

    return {
        posts: data.posts.map((post: any) => ({
            ...post,
            image: `https://picsum.photos/seed/${post.id}/600/400`,
            slug: post.title
                .toLowerCase()
                .trim()
                .replace(/\s+/g, '-')
                .replace(/[^\w-]+/g, ''),
        })),
        total: data.total, // toplam içerik sayısı, pagination için lazım
    };
}

/**
 * Tekil post
 */
export const getPostById = async (id: string) => {
    if (!id) {
        return null
    }

    const post = await safeFetch(`${API_URL}/posts/${id}`)

    return {
        ...post,
        image: `https://picsum.photos/seed/${post.id}/1200/600`,
    }
}

/**
 * Key'e göre arama yapma
 * */
export const getPostsForKey = async (key: string) => {
    if (!key) return null

    const result = await safeFetch(`${API_URL}/posts/search?q=${key}&limit=8`)

    // if (!result?.posts) return null

    const postsWithImage = result.posts.map((p: any) => ({
        ...p,
        image: `https://picsum.photos/seed/${p.id}/600/400`,
        slug: p.title
            .toLowerCase()
            .trim()
            .replace(/\s+/g, '-')
            .replace(/[^\w-]+/g, ''),
    }))

    return {
        ...result,
        posts: postsWithImage
    }
}

