import Button from '../Button/Button'
import styles from './Post.module.css'

function Post({ post, onDelete }) {
  const { id, author = 'Я', title, text } = post

  return (
    <article className={styles.post}>
      <div className={styles.postAuthor}>
        <span className={styles.postAvatar}>{author[0]}</span>
        <span className={styles.postAuthorName}>{author}</span>
      </div>

      <div className={styles.postContent}>
        <h3 className={styles.postTitle}>{title}</h3>
        <p className={styles.postText}>{text}</p>
      </div>

      <div className={styles.postActions}>
        <span className={styles.postId}>#{id}</span>
        <Button variant="danger" small onClick={() => onDelete(id)}>
          Удалить
        </Button>
      </div>
    </article>
  )
}

export default Post
