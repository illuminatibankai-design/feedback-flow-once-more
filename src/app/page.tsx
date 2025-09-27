
'use client'
import { useAuth } from '@/lib/auth';
import { redirect } from 'next/navigation';

export default function Home() {
  const { user, loading } = useAuth();

  if (loading) {
    return <div>Loading...</div>; // Or a proper loader
  }

  if (user) {
    redirect('/feed');
  } else {
    redirect('/login');
  }
}
