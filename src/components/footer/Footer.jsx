import styles from './footer.module.css'

function Footer() {
    return (
        <>
            <footer className={styles.footer}>

                <div className={styles.footer_container}>

                    <div>
                        <h3>LOCATION</h3>
                        <p>2215 John Daniel Drive</p>
                        <p>Clark, MO 65243</p>
                    </div>

                    <div>
                        <h3>AROUND THE WEB</h3>
                        <div className={styles.social}>
                            <span>f</span>
                            <span>in</span>
                            <span>𝕏</span>
                            <span>◎</span>
                        </div>
                    </div>

                    <div>
                        <h3>ABOUT FREELANCER</h3>
                        <p>Freelance is a free to use, MIT licensed Bootstrap theme created by Start Bootstrap.</p>
                    </div>

                </div>

            </footer>

            <div className={styles.copyright}>
                Copyright © Your Website 2023
            </div>
        </>
    );
}

export default Footer;