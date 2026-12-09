import { useState } from 'react'
import Button from '../Button/Button'
import Panel from '../Panel/Panel'
import Post from '../Post/Post'
import styles from './PostList.module.css'

const POSTS_PER_PAGE = 3

function PostList({ posts, isLoading, error, onDelete }) {
  const [page, setPage] = useState(1)

  const totalPages = Math.max(1, Math.ceil(posts.length / POSTS_PER_PAGE))
  const currentPage = Math.min(page, totalPages)
  const start = (currentPage - 1) * POSTS_PER_PAGE
  const visiblePosts = posts.slice(start, start + POSTS_PER_PAGE)

  return (
    <Panel title="Список постов">
      {isLoading ? (
        <p className={styles.emptyText}>Загрузка постов…</p>
      ) : error ? (
        <p className={`${styles.emptyText} ${styles.errorText}`}>{error}</p>
      ) : visiblePosts.length > 0 ? (
        <ul className={styles.postList}>
          {visiblePosts.map((post) => (
            <li key={post.id}>
              <Post post={post} onDelete={onDelete} />
            </li>
          ))}
        </ul>
      ) : (
        <p className={styles.emptyText}>Постов пока нет. Напишите первый!</p>
      )}

      {totalPages > 1 && (
        <div className={styles.pagination}>
          <span className={styles.paginationInfo}>
            Страница {currentPage} из {totalPages}
          </span>
          <div className={styles.paginationButtons}>
            {currentPage > 1 && (
              <Button variant="outline" onClick={() => setPage(currentPage - 1)}>
                Назад
              </Button>
            )}
            {currentPage < totalPages && (
              <Button onClick={() => setPage(currentPage + 1)}>Далее</Button>
            )}
          </div>
        </div>
      )}
    </Panel>
  )
}

export default PostList
