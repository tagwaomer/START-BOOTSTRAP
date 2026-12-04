import styles from './about.module.css'

function About() {
    return (
        <section className={styles.about} id="about">
            <h2>ABOUT</h2>
            <div className={styles.star}>★</div>

            <div className={styles.about_container}>
                <p>
                    Freelancer is a free bootstrap theme created by Start Bootstrap.
                    The download includes the complete source files including 
                    HTML,CSS,and JavaScript as well as optional SASS stylesheet
                     for easy cutomization.
                </p>

                <p>
                    You can create your own custom avatar for the masthead,
                    change the icon in the dividers, and add your email address to 
                    the contact form to make it fully functional!
                    .
                </p>
            </div>

            <button>Free Download!</button>
        </section>
    );
}

export default About;