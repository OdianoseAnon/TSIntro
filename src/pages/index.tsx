import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import styles from '../styles/Home.module.css';

export async function getStaticProps() {
  return { props: { title: "My Next.js Activity" } };
}

export default function Home({ title }: { title: string }) {
  return (
    <div className={styles.container}>
      <Head>
        <title>Home Page</title>
      </Head>
      <header>
        <Image src="/next.svg" alt="Logo" width={100} height={50} />
        <h1 className={styles.title}>{title}</h1>
      </header>
      <nav>
        <Link href="/dashboard">Dashboard</Link> | 
        <Link href="/profile/[id]">View Dynamic Profile</Link>
      </nav>
    </div>
  );
}