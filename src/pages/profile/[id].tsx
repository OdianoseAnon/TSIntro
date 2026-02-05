import { useRouter } from 'next/router';
import Link from 'next/link';

export default function Profile() {
  const router = useRouter();
  const { id } = router.query;

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dynamic User Profile</h1>
      <p>Now viewing the profile for: <h1>{id}</h1></p>
      <Link href="/">Back to Home</Link>
    </div>
  );
}