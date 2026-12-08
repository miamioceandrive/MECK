import { useState } from 'react'
import Header from './components/Header/Header'
import PostForm from './components/PostForm/PostForm'
import PostList from './components/PostList/PostList'
import styles from './App.module.css'

const initialPosts = [
  {
    id: 1,
    author: 'Анна',
    title: 'Всем привет',
    text: 'Это мой первый пост.',
  },
  {
    id: 2,
    author: 'Дима',
    title: 'Хорошая погода',
    text: 'Сегодня тепло, иду гулять.',
  },
  {
    id: 3,
    author: 'Маша',
    title: 'Новая песня',
    text: 'Нашла классный трек, слушаю весь день.',
  },
  {
    id: 4,
    author: 'Олег',
    title: 'Выходные',
    text: 'Кто идёт в кино в субботу?',
  },
]

function App() {
  const [posts, setPosts] = useState(initialPosts)

  const addPost = (data) => {
    const newPost = {
      id: posts.length > 0 ? Math.max(...posts.map((post) => post.id)) + 1 : 1,
      author: 'Я',
      title: data.title,
      text: data.text,
    }
    setPosts((current) => [newPost, ...current])
  }

  const deletePost = (id) => {
    setPosts((current) => current.filter((post) => post.id !== id))
  }

  return (
    <>
      <Header />
      <main className={styles.container}>
        <PostList posts={posts} onDelete={deletePost} />
        <PostForm onAdd={addPost} />
      </main>
    </>
  )
}

export default App
