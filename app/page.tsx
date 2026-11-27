import { redirect } from 'next/navigation';

// The portfolio is a static page in /public/index.html (sky, meadow and time-of-day scene).
export default function Home() {
  redirect('/index.html');
}
