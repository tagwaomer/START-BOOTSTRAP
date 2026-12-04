import styles from './contact.module.css'

function Contact() {
    return (
        <section className={styles.contact} id="contact">
            <h2>CONTACT ME</h2>
            <div className={styles.star}>★</div>

            <form className={styles.contact_form}>

                <input type="text" placeholder="Full name" />

                <input type="email" placeholder="Email address" />

                <input type="tel" placeholder="Phone number" />

                <textarea placeholder="Message"></textarea>

                <button type="submit">Send</button>

            </form>
        </section>
    );
}

export default Contact;