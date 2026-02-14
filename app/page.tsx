'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Home() {
  const [user, setUser] = useState<any>(null)
  const [title, setTitle] = useState('')
  const [url, setUrl] = useState('')
  const [bookmarks, setBookmarks] = useState<any[]>([])

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser()
      setUser(data.user)
    }

    getUser()

    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setUser(session?.user ?? null)
      }
    )

    return () => {
      listener.subscription.unsubscribe()
    }
  }, [])

  useEffect(() => {
  if (!user) return

  fetchBookmarks()

  const channel = supabase
    .channel('bookmarks-channel')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'bookmarks',
        filter: `user_id=eq.${user.id}`,
      },
      (payload) => {
  console.log("Realtime triggered:", payload)
  fetchBookmarks()
}

    )
    .subscribe()

  return () => {
    supabase.removeChannel(channel)
  }
}, [user])


  const fetchBookmarks = async () => {
    const { data, error } = await supabase
      .from('bookmarks')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      console.log(error)
    } else {
      setBookmarks(data || [])
    }
  }

  const signInWithGoogle = async () => {
    await supabase.auth.signInWithOAuth({
      provider: 'google',
    })
  }

  const signOut = async () => {
    await supabase.auth.signOut()
  }

  const addBookmark = async () => {
    if (!title || !url) return

    const { error } = await supabase.from('bookmarks').insert([
      {
        title,
        url,
        user_id: user.id,
      },
      
    ])

  
    if (!error) {
      setTitle('')
      setUrl('')
      fetchBookmarks()
    } else {
      console.log(error)
    }
  }

  const deleteBookmark = async (id: string) => {
  const { error } = await supabase
    .from('bookmarks')
    .delete()
    .eq('id', id)

  if (error) {
    console.log(error)
  }
}

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <button
          onClick={signInWithGoogle}
          className="bg-black text-white px-6 py-2 rounded"
        >
          Sign in with Google
        </button>
      </div>
    )
  }

  return (
  <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
    <div className="w-full max-w-2xl bg-white shadow-xl rounded-2xl p-8">
      
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Smart Bookmark
        </h1>
        <button
          onClick={signOut}
          className="text-sm bg-gray-200 hover:bg-gray-300 px-4 py-2 rounded-lg transition"
        >
          Logout
        </button>
      </div>

      {/* Add Bookmark Form */}
      <div className="space-y-4 mb-8">
        <input
          type="text"
          placeholder="Bookmark Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none p-3 rounded-lg"
        />

        <input
          type="text"
          placeholder="https://example.com"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className="w-full border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none p-3 rounded-lg"
        />

        <button
          onClick={addBookmark}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition"
        >
          Add Bookmark
        </button>
      </div>

      {/* Bookmark List */}
      <div className="space-y-4">
        {bookmarks.length === 0 && (
          <p className="text-center text-gray-500">
            No bookmarks yet. Add your first one 🚀
          </p>
        )}

        {bookmarks.map((bookmark) => (
          <div
            key={bookmark.id}
            className="flex justify-between items-center bg-gray-50 border border-gray-200 p-4 rounded-xl hover:shadow-md transition"
          >
            <div>
              <a
                href={bookmark.url}
                target="_blank"
                className="text-lg font-medium text-blue-600 hover:underline"
              >
                {bookmark.title}
              </a>
              <p className="text-sm text-gray-500 truncate">
                {bookmark.url}
              </p>
            </div>

            <button
              onClick={() => deleteBookmark(bookmark.id)}
              className="text-sm bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  </div>
)
}
