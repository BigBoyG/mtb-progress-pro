
'use server';

import { auth } from '@/auth';
import prisma from '@/app/lib/prisma';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const UpdateSkillSchema = z.object({
    studentId: z.string(),
    skillId: z.string(),
    level: z.coerce.number().min(0).max(10),
    notes: z.string().optional()
});

async function checkAndAwardBadges(userId: string, category: string) {
    // 1. Get all skills in this category
    const categorySkills = await prisma.userSkill.findMany({
        where: {
            userId: userId,
            skill: { category: category }
        },
        include: { skill: true }
    });

    if (categorySkills.length === 0) return;

    // 2. Calculate average level for this category
    const sum = categorySkills.reduce((acc, curr) => acc + curr.level, 0);
    const average = sum / categorySkills.length;

    // 3. Find applicable badges for this category and level
    const applicableBadges = await prisma.badge.findMany({
        where: {
            category: category,
            requirement: { lte: Math.floor(average) }
        }
    });

    // 4. Award badges that haven't been awarded yet
    for (const badge of applicableBadges) {
        await prisma.userBadge.upsert({
            where: {
                userId_badgeId: {
                    userId: userId,
                    badgeId: badge.id
                }
            },
            update: {},
            create: {
                userId: userId,
                badgeId: badge.id
            }
        });
    }
}

export async function updateStudentSkill(formData: FormData) {
    const session = await auth();

    // Security Check: Only Coach/Admin
    if (!session?.user || (session.user.role !== 'COACH' && session.user.role !== 'ADMIN')) {
        return { message: 'Unauthorized' };
    }

    const parsed = UpdateSkillSchema.safeParse({
        studentId: formData.get('studentId'),
        skillId: formData.get('skillId'),
        level: formData.get('level'),
        notes: formData.get('notes'),
    });

    if (!parsed.success) {
        return { message: 'Invalid data' };
    }

    const { studentId, skillId, level, notes } = parsed.data;

    // Verify coach owns student
    const student = await prisma.user.findUnique({
        where: { id: studentId, coachId: session.user.id }
    });

    if (!student && session.user.role !== 'ADMIN') {
        return { message: 'Unauthorized access to student' };
    }

    try {
        const updatedSkill = await prisma.userSkill.upsert({
            where: {
                userId_skillId: {
                    userId: studentId,
                    skillId: skillId
                }
            },
            update: { level, notes },
            create: { userId: studentId, skillId, level, notes },
            include: { skill: true }
        });

        // Trigger badge check for the category
        await checkAndAwardBadges(studentId, updatedSkill.skill.category);

        revalidatePath(`/students/${studentId}`);
        revalidatePath('/skills'); // Update student dashboard
        return { message: 'Skill updated and badges checked!' };
    } catch (e) {
        console.error(e);
        return { message: 'Database error' };
    }
}
