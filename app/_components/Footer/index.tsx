import Link from 'next/link';
import Image from 'next/image';
import styles from './index.module.css';

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.infoSection}>
          <p className={styles.logo}>
            <Image src="/logo.png" alt="SAMPLE COMPANY" width={200} height={40} />
          </p>
          <ul className={styles.icons}>
            <li><Link href="#"><i className="fa-brands fa-x-twitter"></i></Link></li>
            <li><Link href="#"><i className="fab fa-line"></i></Link></li>
            <li><Link href="#"><i className="fab fa-youtube"></i></Link></li>
            <li><Link href="#"><i className="fab fa-instagram"></i></Link></li>
          </ul>
          <p className={styles.address}>
            東京都XXX区XXXXビル１F<br />
            03-0000-0000
          </p>
          <small>Copyright© SAMPLE COMPANY All Rights Reserved.</small>
        </div>

        <div className={styles.linksSection}>
          <ul>
            <li><Link href="/news">ニュース</Link></li>
            <li><Link href="/members">メンバー</Link></li>
            <li><Link href="/business">事業内容</Link></li>
            <li><Link href="">採用情報</Link></li>
            <li><Link href="/contact">お問い合わせ</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
