
'use client'

import { useMemo } from 'react'
import { usePosts } from './usePosts'

export function usePostBySlug(slug: string) {
    const { posts, loading } = usePosts()

    const post = useMemo(() => {
        if (loading || !slug) return null

        return posts.find(p => p.slug === slug) ?? null
    }, [posts, slug, loading])

    return {
        post,
        loading: loading || !slug
    }
}
