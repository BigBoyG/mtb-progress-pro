import { auth } from '@/auth';
import { redirect } from 'next/navigation';
import { getAdminStats, getFundamentalsMeta, getUpcomingEvents } from '@/app/lib/admin-actions';
import styles from './dashboard.module.css';
import { Users, GraduationCap, Calendar, BarChart3, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default async function AdminDashboard() {
    const session = await auth();

    if (!session?.user || session.user.role !== 'ADMIN') {
        redirect('/login');
    }

    const [stats, fundamentals, events] = await Promise.all([
        getAdminStats(),
        getFundamentalsMeta(),
        getUpcomingEvents(),
    ]);

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Admin Overview</h1>
                <p className={styles.subtitle}>System-wide performance and engagement</p>
            </header>

            <div className={styles.statsGrid}>
                <div className={styles.statCard}>
                    <div className={styles.statIcon}><Users size={24} /></div>
                    <div className={styles.statInfo}>
                        <h3>Total Students</h3>
                        <p className={styles.statValue}>{stats.students}</p>
                    </div>
                </div>
                <div className={styles.statCard}>
                    <div className={styles.statIcon}><GraduationCap size={24} /></div>
                    <div className={styles.statInfo}>
                        <h3>Total Coaches</h3>
                        <p className={styles.statValue}>{stats.coaches}</p>
                    </div>
                </div>
            </div>

            <div className={styles.dashboardGrid}>
                {/* Fundamentals Section */}
                <section className={styles.section}>
                    <h2 className={styles.sectionTitle}>
                        <BarChart3 size={20} />
                        Key Fundamentals Ratio
                    </h2>
                    <div className={styles.skillsList}>
                        {fundamentals.map((skill: { title: string; average: number }) => (
                            <div key={skill.title} className={styles.skillItem}>
                                <div className={styles.skillHeader}>
                                    <span className={styles.skillName}>{skill.title}</span>
                                    <span className={styles.skillAvg}>{skill.average}/10</span>
                                </div>
                                <div className={styles.progressBar}>
                                    <div
                                        className={styles.progressFill}
                                        style={{ width: `${(skill.average / 10) * 100}%` }}
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Upcoming Events Section */}
                <section className={styles.section}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                        <h2 className={styles.sectionTitle} style={{ margin: 0 }}>
                            <Calendar size={20} />
                            Upcoming Events
                        </h2>
                        <Link href="/calendar" style={{ fontSize: '0.875rem', color: 'var(--trail-green)', display: 'flex', alignItems: 'center' }}>
                            View All <ChevronRight size={16} />
                        </Link>
                    </div>

                    <div className={styles.eventsList}>
                        {events.length > 0 ? (
                            events.map((event: any) => (
                                <div key={event.id} className={styles.eventCard}>
                                    <div className={styles.eventDate}>
                                        <span className={styles.day}>{event.startTime.getDate()}</span>
                                        <span className={styles.month}>
                                            {event.startTime.toLocaleString('default', { month: 'short' })}
                                        </span>
                                    </div>
                                    <div className={styles.eventInfo}>
                                        <h4>{event.title}</h4>
                                        <p className={styles.eventMeta}>
                                            {event.startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} • {event.createdBy.name}
                                        </p>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '2rem' }}>
                                No upcoming events scheduled.
                            </p>
                        )}
                    </div>
                </section>
            </div>
        </div>
    );
}
