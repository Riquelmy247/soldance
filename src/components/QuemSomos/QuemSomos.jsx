import { siteData } from '../../data/siteData'
import styles from './QuemSomos.module.css'

function QuemSomos() {
  return (
    <section id="quem-somos" className={styles.section}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{siteData.quemSomos.title}</h2>
        <p className={styles.text}>{siteData.quemSomos.text}</p>
      </div>
    </section>
  )
}

export default QuemSomos
