
import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import styles from './layout.module.css';
import {
    LayoutDashboard,
    Map,
    Bike,
    CalendarDays,
    LogOut,
    Users,
    User,
    UserPlus
} from 'lucide-react';

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const session = await auth();

    if (!session?.user) {
        redirect('/login');
    }

    const role = session.user.role;

    const links = [
        { name: 'Dashboard', href: '/', icon: LayoutDashboard, roles: ['ADMIN', 'COACH', 'STUDENT'] },
        { name: 'Skills', href: '/skills', icon: Bike, roles: ['STUDENT'] }, // Student view their skills
        { name: 'Ride Log', href: '/ride-log', icon: Map, roles: ['STUDENT'] },
        { name: 'Students', href: '/students', icon: Users, roles: ['ADMIN', 'COACH'] }, // Coach/Admin view students
        { name: 'Assignments', href: '/admin/assignments', icon: UserPlus, roles: ['ADMIN'] }, // Admin view assignments
        { name: 'Calendar', href: '/calendar', icon: CalendarDays, roles: ['ADMIN', 'COACH', 'STUDENT'] },
        { name: 'Profile', href: '/profile', icon: User, roles: ['ADMIN', 'COACH', 'STUDENT'] },
    ];

    const filteredLinks = links.filter(link => link.roles.includes(role as string));

    return (
        <div className={styles.container}>
            {/* Desktop Sidebar */}
            <aside className={styles.sidebar}>
                <div className={styles.logo}>
                    <img src="/images/logo.png" alt="SCS Logo" className={styles.logoImage} />
                    <span>MTB Pro</span>
                </div>
                <nav className={styles.nav}>
                    {filteredLinks.map((link) => {
                        const Icon = link.icon;
                        return (
                            <Link key={link.href} href={link.href} className={styles.navLink}>
                                <Icon size={20} />
                                <span>{link.name}</span>
                            </Link>
                        );
                    })}
                </nav>

                <Link href="/profile" className={styles.userSection}>
                    <div className={styles.avatar}>
                        {session.user.image ? (
                            <img src={session.user.image} alt={session.user.name || 'User'} className={styles.avatarImage} />
                        ) : (
                            session.user.name?.[0] || 'U'
                        )}
                    </div>
                    <div className={styles.userInfo}>
                        <span className={styles.userName}>{session.user.name}</span>
                        <span className={styles.userRole}>{role}</span>
                    </div>
                </Link>
            </aside>

            {/* Main Content */}
            <main className={styles.main}>
                {children}
            </main>

            {/* Mobile Bottom Nav */}
            <nav className={styles.mobileNav}>
                {filteredLinks.map((link) => {
                    const Icon = link.icon;
                    return (
                        <Link key={link.href} href={link.href} className={styles.navLink}>
                            <Icon size={24} />
                            <span>{link.name}</span>
                        </Link>
                    );
                })}
            </nav>
        </div>
    );
}
