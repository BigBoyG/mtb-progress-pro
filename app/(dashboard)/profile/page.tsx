import { getUserProfile } from '@/app/lib/user-actions';
import ProfileForm from '@/app/ui/profile-form';
import BadgeCollection from './badge-collection';
import styles from './profile.module.css';
import { User, Award } from 'lucide-react';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function ProfilePage() {
    const session = await auth();
    if (!session?.user) redirect('/login');

    const user = await getUserProfile();

    if (!user) return <div>User not found</div>;

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.profileHero}>
                    <div className={styles.avatar}>
                        {user.name?.[0] || 'U'}
                    </div>
                    <div className={styles.heroInfo}>
                        <h1>{user.name}</h1>
                        <p className={styles.roleBadge}>{user.role}</p>
                    </div>
                </div>
            </header>

            <div className={styles.grid}>
                {/* Left Column: Info & Form */}
                <div className={styles.leftCol}>
                    <section className={styles.card}>
                        <h2 className={styles.cardTitle}>
                            <User size={20} className={styles.titleIcon} />
                            Rider Info
                        </h2>
                        <div className={styles.infoGrid}>
                            <div className={styles.infoItem}>
                                <label>Age</label>
                                <span>{user.age || 'Not set'}</span>
                            </div>
                            <div className={styles.infoItem}>
                                <label>Bike Type</label>
                                <span>{user.bikeType || 'Not set'}</span>
                            </div>
                            <div className={styles.infoItem}>
                                <label>Coach</label>
                                <span>{user.coach?.name || 'Unassigned'}</span>
                            </div>
                            <div className={styles.infoItem}>
                                <label>Member Since</label>
                                <span>{new Date(user.createdAt).toLocaleDateString()}</span>
                            </div>
                        </div>
                    </section>

                    <section className={styles.card}>
                        <h2 className={styles.cardTitle}>Edit Profile</h2>
                        <ProfileForm user={user} />
                    </section>
                </div>

                {/* Right Column: Badges */}
                <div className={styles.rightCol}>
                    <section className={styles.card}>
                        <h2 className={styles.cardTitle}>
                            <Award size={20} className={styles.titleIcon} />
                            Badge Collection
                        </h2>
                        <BadgeCollection userBadges={user.badges} />
                    </section>
                </div>
            </div>
        </div>
    );
}
