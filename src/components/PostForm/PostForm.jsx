import { useForm } from 'react-hook-form'
import Button from '../Button/Button'
import Panel from '../Panel/Panel'
import styles from './PostForm.module.css'

function PostForm({ onAdd }) {
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm()

  const onSubmit = async (data) => {
    try {
      await onAdd(data)
      reset()
    } catch (error) {
      console.error('Ошибка при отправке данных', error)
      setError('root.server', { message: 'Не удалось отправить пост. Попробуйте ещё раз.' })
    }
  }

  return (
    <div className={styles.postForm}>
      <Panel title="Написать пост">
        <form className={styles.form} onSubmit={handleSubmit(onSubmit)}>
          <div className={styles.field}>
            <label className={styles.label} htmlFor="title">
              Заголовок
            </label>
            <input
              className={styles.input}
              id="title"
              placeholder="О чём пост?"
              {...register('title', {
                required: 'Введите заголовок',
                maxLength: { value: 60, message: 'Максимум 60 символов' },
              })}
            />
            {errors.title && <p className={styles.error}>{errors.title.message}</p>}
          </div>

          <div className={styles.field}>
            <label className={styles.label} htmlFor="text">
              Текст поста
            </label>
            <textarea
              className={styles.textarea}
              id="text"
              placeholder="Напишите что-нибудь..."
              rows="5"
              {...register('text', { required: 'Введите текст поста' })}
            />
            {errors.text && <p className={styles.error}>{errors.text.message}</p>}
          </div>

          {errors.root?.server && <p className={styles.error}>{errors.root.server.message}</p>}

          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Отправка…' : 'Опубликовать'}
          </Button>
        </form>
      </Panel>
    </div>
  )
}

export default PostForm
