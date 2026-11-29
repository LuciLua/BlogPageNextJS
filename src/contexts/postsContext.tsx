'use client'

import { createContext, useEffect, useState, ReactNode } from 'react'
import { BlogPost } from '../types/Post'


interface PostsContextType {
  posts: BlogPost[]
  loading: boolean
  refreshPosts: () => Promise<void>
  // mantenha as demais propriedades existentes
}

export const PostsContext = createContext<PostsContextType | undefined>(undefined)

export function PostsProvider({ children }: { children: ReactNode }) {

  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const refreshPosts = async () => {
    setLoading(true)

    try {
      const res = await fetch('/api/posts')

      if (!res.ok) throw new Error('Erro ao buscar posts')

      const data = await res.json()
      setPosts(data)

    } catch (error) {
      console.error('Erro ao carregar posts:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshPosts()
  }, [])

  return (
    <PostsContext.Provider value={{ posts, loading, refreshPosts }}>
      {children}
    </PostsContext.Provider>
  )
}


