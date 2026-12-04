import styles from './header.module.css'
function Header(){

    return<header className={styles.header} >
        <nav className={styles.header_container}>
           <a href="#" className={styles.logo}>Start Bootstrap</a>
           <ul className={styles.menu}>
                <li><a href="#">Portfolio</a></li>
                <li><a href="#">About</a></li>
                <li><a href="#">Contact</a></li>
            </ul>
        </nav>
    </header>
   
}
export default Header;