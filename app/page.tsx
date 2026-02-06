import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function Page() {
  const session = await auth();

  if (!session?.user) {
    redirect('/login');
  }

  const role = session.user.role;

  if (role === 'ADMIN') {
    redirect('/admin');
  } else if (role === 'COACH') {
    redirect('/students'); // Coaches land on student list
  } else {
    redirect('/skills'); // Students land on their skills
  }
}
