import { GetServerSideProps } from 'next';
import Link from 'next/link';
import Head from 'next/head';

interface UserData {
  name: string;
  role: string;
}

export const getServerSideProps: GetServerSideProps = async () => {
  const res = await fetch('http://localhost:3000/api/user');
  const data: UserData = await res.json();
  return { props: { data } };
};

export default function Dashboard({ data }: { data: UserData }) {
  return (
    <div>
      <Head>
        <title>SSR Dashboard</title>
      </Head>
      <h1>Dashboard</h1>
      <p>User: {data.name}</p>
      <p>Role: {data.role}</p>
      <Link href="/">Back Home</Link>
    </div>
  );
}