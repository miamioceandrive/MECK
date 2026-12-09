import { useEffect, useState } from 'react'
import { createPost, deletePost, getPosts } from './api/posts'
import Header from './components/Header/Header'
import PostForm from './components/PostForm/PostForm'
import PostList from './components/PostList/PostList'
import styles from './App.module.css'

function App() {
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getPosts()
      .then((data) => setPosts(data.reverse()))
      .catch((err) => {
        console.error('Ошибка при загрузке постов', err)
        setError('Не удалось загрузить посты')
      })
      .finally(() => setIsLoading(false))
  }, [])

  const addPost = async (data) => {
    const newPost = await createPost({ title: data.title, text: data.text })
    setPosts((current) => [newPost, ...current])
  }

  const removePost = async (id) => {
    try {
      await deletePost(id)
      setPosts((current) => current.filter((post) => post.id !== id))
    } catch (err) {
      console.error('Ошибка при удалении поста', err)
      alert('Не удалось удалить пост')
    }
  }

  return (
    <>
      <Header />
      <main className={styles.container}>
        <PostList posts={posts} isLoading={isLoading} error={error} onDelete={removePost} />
        <PostForm onAdd={addPost} />
      </main>
    </>
  )
}

export default App
