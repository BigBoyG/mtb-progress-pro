
import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { redirect } from 'next/navigation';
import Link from 'next/link';
import styles from './students.module.css';
import prisma from '@/app/lib/prisma';

async function getStudents(coachId: string) {
    const students = await prisma.user.findMany({
        where: {
            coachId: coachId,
            role: 'STUDENT',
        },
        include: {
            rideLogs: {
                orderBy: { date: 'desc' },
                take: 1
            },
            skills: true,
        }
    });
    return students;
}

export default async function StudentsPage() {
    const session = await auth();

    if (!session?.user || (session.user.role !== 'COACH' && session.user.role !== 'ADMIN')) {
        redirect('/');
    }

    // If Admin, maybe show all students? For now let's stick to assigned students or all if admin.
    // Requirement: "Coach: Can only see data... for Students assigned to them"
    const students = await getStudents(session.user.id!);

    return (
        <div>
            <div className={styles.header}>
                <h1 className={styles.title}>My Athletes</h1>
            </div>

            <div className={styles.grid}>
                {students.length === 0 ? (
                    <p className="text-gray-400">No students assigned yet.</p>
                ) : (
                    students.map((student) => (
                        <div key={student.id} className={styles.card}>
                            <div className={styles.cardHeader}>
                                <div className={styles.avatar}>
                                    {student.name?.[0] || 'S'}
                                </div>
                                <div>
                                    <div className={styles.name}>{student.name}</div>
                                    <div className={styles.email}>{student.email}</div>
                                </div>
                            </div>

                            <div className={styles.stats}>
                                <div className={styles.stat}>
                                    <span className={styles.statValue}>{student.skills.length}</span>
                                    <span className={styles.statLabel}>Skills Logged</span>
                                </div>
                                <div className={styles.stat}>
                                    <span className={styles.statValue}>
                                        {student.rideLogs[0] ? new Date(student.rideLogs[0].date).toLocaleDateString() : '-'}
                                    </span>
                                    <span className={styles.statLabel}>Last Ride</span>
                                </div>
                            </div>

                            <Link href={`/students/${student.id}`} className={styles.actionButton}>
                                View Progress
                            </Link>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
}
