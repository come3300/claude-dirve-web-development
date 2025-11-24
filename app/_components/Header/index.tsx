import Menu from '@/app/_components/Menu';
import Image from 'next/image';
import Link from 'next/link';
import styles from './index.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.logoLink}>
        <Image
          src="/logo.png"
          alt="SAMPLE COMPANY"
          width={200}
          height={40}
          className={styles.logo}
          priority
        />
      </Link>
      <Menu />
    </header>
  );
}
