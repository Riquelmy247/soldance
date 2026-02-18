import { siteData } from '../../data/siteData'
import styles from './Dancas.module.css'

function Dancas() {
  return (
    <section id="dancas" className={styles.section}>
      <div className={styles.wrapper}>
        <h2 className={styles.title}>{siteData.dancas.title}</h2>
        <p className={styles.subtitle}>{siteData.dancas.subtitle}</p>

        <div className={styles.cardsGrid}>
          {siteData.dancas.items.map((dance) => (
            <article key={dance.name} className={styles.card}>
              <div className={styles.cardIcon}>{dance.icon}</div>
              <h3 className={styles.cardTitle}>{dance.name}</h3>
              <p className={styles.cardDescription}>{dance.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Dancas
