
import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { redirect } from 'next/navigation';
import ProfileForm from '@/app/ui/profile-form';
import styles from './profile.module.css';

const prisma = new PrismaClient();

export default async function ProfilePage() {
    const session = await auth();

    if (!session?.user) {
        redirect('/login');
    }

    const user = await prisma.user.findUnique({
        where: { id: session.user.id }
    });

    if (!user) {
        redirect('/login');
    }

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <div className={styles.headerInfo}>
                    {user.image ? (
                        <img src={user.image} alt={user.name || 'User'} className={styles.largeAvatar} />
                    ) : (
                        <div className={styles.largeAvatarPlaceholder}>
                            {user.name?.[0] || 'U'}
                        </div>
                    )}
                    <div>
                        <h1 className={styles.title}>Your Profile</h1>
                        <p className={styles.subtitle}>Update your personal details and password.</p>
                    </div>
                </div>
            </div>

            <div className={styles.section}>
                <ProfileForm user={user} />
            </div>
        </div>
    );
}
