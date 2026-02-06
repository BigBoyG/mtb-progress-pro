
import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { redirect } from 'next/navigation';
import styles from './skills.module.css';
import prisma from '@/app/lib/prisma';

async function getMySkills(userId: string) {
    // Get all skills first
    const allSkills = await prisma.skill.findMany();

    // Get user's progress
    const userSkills = await prisma.userSkill.findMany({
        where: { userId },
        include: { skill: true }
    });

    // Merge them: Show user's level if exists, else 0
    const skillsWithProgress = allSkills.map(skill => {
        const userSkill = userSkills.find(us => us.skillId === skill.id);
        return {
            ...skill,
            level: userSkill?.level || 0,
            notes: userSkill?.notes || null
        };
    });

    return skillsWithProgress;
}

export default async function SkillsPage() {
    const session = await auth();

    if (!session?.user) redirect('/');

    const skills = await getMySkills(session.user.id!);

    // Group by category
    const categories = ['Foundational', 'Technical', 'Airtime'];

    return (
        <div>
            <div className={styles.header}>
                <div className={styles.headerTop}>
                    {session.user.image && (
                        <img src={session.user.image} alt="" className={styles.headerAvatar} />
                    )}
                    <h1 className={styles.title}>{session.user.name}&apos;s Skills</h1>
                </div>
                <p className={styles.subtitle}>Track your progression on the trails.</p>
            </div>

            {categories.map(category => (
                <div key={category} className={styles.section}>
                    <h2 className={styles.categoryTitle}>{category}</h2>
                    <div className={styles.grid}>
                        {skills.filter(s => s.category === category).map(skill => (
                            <div key={skill.id} className={styles.card}>
                                <div className={styles.cardHeader}>
                                    <span className={styles.skillTitle}>{skill.title}</span>
                                    <span className={styles.skillLevel}>{skill.level}/10</span>
                                </div>
                                <div className={styles.progressBarContainer}>
                                    <div
                                        className={styles.progressBar}
                                        style={{ width: `${skill.level * 10}%` }}
                                    />
                                </div>
                                <p className={styles.metric}>{skill.metric}</p>
                                {skill.notes && (
                                    <div className={styles.notes}>Coach says: &quot;{skill.notes}&quot;</div>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
