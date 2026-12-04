

import styles from './heros.module.css'
import hero from './../../assets/imgss.svg'

function Hero() {
    return (
        <section className={styles.hero}>
            <img src={hero}  className={styles.avatar} />

            <h1>START BOOTSTRAP</h1>

            <div className={styles.divider}>
                <span>★</span>
            </div>

            <p>Graphic Artist - Web Designer - Illustrator</p>
        </section>
    )
}

export default Hero;