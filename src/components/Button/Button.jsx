import styles from './Button.module.css'

function Button({ variant = 'primary', small, type = 'button', children, ...props }) {
  let className = styles.btn

  if (variant === 'primary') className += ` ${styles.btnPrimary}`
  if (variant === 'outline') className += ` ${styles.btnOutline}`
  if (variant === 'danger') className += ` ${styles.btnDanger}`
  if (small) className += ` ${styles.btnSmall}`

  return (
    <button className={className} type={type} {...props}>
      {children}
    </button>
  )
}

export default Button
