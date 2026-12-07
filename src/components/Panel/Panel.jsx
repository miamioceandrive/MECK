import styles from './Panel.module.css'

function Panel({ title, children }) {
  return (
    <section className={styles.panel}>
      {title && <h2 className={styles.panelTitle}>{title}</h2>}
      {children}
    </section>
  )
}

export default Panel
