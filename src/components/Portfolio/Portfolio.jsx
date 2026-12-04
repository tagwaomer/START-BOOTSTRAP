import styles from './portfolio.module.css'

import cabin from './../../assets/cabin.png'
import cake from '../../assets/cake.png'
import circus from '../../assets/circus.png'
import game from '../../assets/game.png'
import safe from '../../assets/safe.png'
import submarine from '../../assets/submarine.png'
function Portfolio() {
    return <section className={styles.portfolio}>

            <h2>PORTFOLIO</h2>

            <div className={styles.star}>
                <span>★</span>
            </div>

            <div className={styles.portfolio_container}>

                <div className={styles.card}>
                    <img src={cabin} alt="Cabin" />
                </div>

                <div className={styles.card}>
                    <img src={cake} alt="Cake" />
                </div>

                <div className={styles.card}>
                    <img src={circus} alt="Circus" />
                </div>

                <div className={styles.card}>
                    <img src={game} alt="Game" />
                </div>

                <div className={styles.card}>
                    <img src={safe} alt="Safe" />
                </div>

                <div className={styles.card}>
                    <img src={submarine} alt="Submarine" />
                </div>

            </div>

        </section>
    
}

export default Portfolio;