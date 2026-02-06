
import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { redirect, notFound } from 'next/navigation';
import styles from './detail.module.css';
import SkillEditor from '@/app/ui/skill-editor';
import prisma from '@/app/lib/prisma';

async function getStudentData(studentId: string, coachId: string) {
    const student = await prisma.user.findUnique({
        where: {
            id: studentId,
            coachId: coachId, // Security: Ensure this student belongs to this coach
        },
        include: {
            skills: {
                include: { skill: true }
            },
            rideLogs: {
                orderBy: { date: 'desc' }
            }
        }
    });
    return student;
}

export default async function StudentDetailPage({ params }: { params: { id: string } }) {
    const session = await auth();

    if (!session?.user || (session.user.role !== 'COACH' && session.user.role !== 'ADMIN')) {
        redirect('/');
    }

    // Await params mainly for future Next.js versions, but currently simple access
    const studentId = params.id;
    const student = await getStudentData(studentId, session.user.id!);

    if (!student) {
        notFound();
    }

    return (
        <div>
            <div className={styles.header}>
                <div>
                    <h1 className={styles.studentName}>{student.name}</h1>
                    <p className={styles.studentMeta}>Student Profile</p>
                </div>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Skill Progression</h2>
                <div className={styles.skillsGrid}>
                    {student.skills.length === 0 ? <p>No skills tracked yet.</p> : student.skills.map((userSkill) => (
                        <div key={userSkill.id} className={styles.skillCard}>
                            <div className={styles.skillHeader}>
                                <span className={styles.skillTitle}>{userSkill.skill.title}</span>
                                <span className={styles.skillLevel}>{userSkill.level}/10</span>
                            </div>
                            <div className={styles.progressBarContainer}>
                                <div
                                    className={styles.progressBar}
                                    style={{ width: `${userSkill.level * 10}%` }}
                                />
                            </div>
                            <p className={styles.skillMetric}>Metric: {userSkill.skill.metric}</p>
                            {userSkill.notes && (
                                <div className={styles.skillNotes}>
                                    &quot;{userSkill.notes}&quot;
                                </div>
                            )}

                            <SkillEditor
                                studentId={studentId}
                                skillId={userSkill.skillId}
                                initialLevel={userSkill.level}
                                initialNotes={userSkill.notes}
                                skillName={userSkill.skill.title}
                            />
                        </div>
                    ))}
                </div>
            </div>

            <div className={styles.section}>
                <h2 className={styles.sectionTitle}>Recent Rides</h2>
                <div className={styles.logList}>
                    {student.rideLogs.length === 0 ? <p>No rides logged yet.</p> : student.rideLogs.map(log => (
                        <div key={log.id} className={styles.logItem}>
                            <div className={styles.logDate}>{new Date(log.date).toLocaleDateString()}</div>
                            <div className={styles.logDetail}>{log.trailName} ({log.duration} min)</div>
                            <div className={styles.logFeeling}>{log.feeling}</div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
