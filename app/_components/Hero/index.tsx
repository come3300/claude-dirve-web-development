import Image from 'next/image';
import Link from 'next/link';
import styles from './index.module.css';

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.background}>
        <Image
          src="/mainimg.jpg"
          alt=""
          fill
          priority
          className={styles.backgroundImage}
        />
        <div className={styles.overlay} />
      </div>
      
      <div className={styles.content}>
        <div className={styles.text}>
          <h1>
            見る人を惹きつける、<br />
            ワンランク上の<br />
            WEBサイトを制作
          </h1>
        </div>
        
        <div className={styles.buttons}>
          <Link href="/contact" className={styles.primaryButton}>
            <i className="fa-regular fa-envelope"></i>
            お問い合わせ
          </Link>
          <Link href="#" className={styles.secondaryButton}>
            <i className="fa-regular fa-file-lines"></i>
            資料請求
          </Link>
        </div>
      </div>
    </section>
  );
}
