import { useState } from 'react'
import Header from './components/Header/Header'
import PostForm from './components/PostForm/PostForm'
import PostList from './components/PostList/PostList'
import styles from './App.module.css'

const INITIAL_POSTS = [
  {
    id: 1,
    author: 'Анна',
    title: 'Всем привет',
    body: 'Это мой первый пост.',
  },
  {
    id: 2,
    author: 'Дима',
    title: 'Хорошая погода',
    body: 'Сегодня тепло, иду гулять.',
  },
  {
    id: 3,
    author: 'Маша',
    title: 'Новая песня',
    body: 'Нашла классный трек, слушаю весь день.',
  },
  {
    id: 4,
    author: 'Олег',
    title: 'Выходные',
    body: 'Кто идёт в кино в субботу?',
  },
]

function App() {
  const [posts, setPosts] = useState(INITIAL_POSTS)

  const deletePost = (id) => {
    setPosts((current) => current.filter((post) => post.id !== id))
  }

  return (
    <>
      <Header />
      <main className={styles.container}>
        <PostList posts={posts} onDelete={deletePost} />
        <PostForm />
      </main>
    </>
  )
}

export default App
