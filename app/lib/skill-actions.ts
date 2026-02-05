
'use server';

import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const prisma = new PrismaClient();

const UpdateSkillSchema = z.object({
    studentId: z.string(),
    skillId: z.string(),
    level: z.coerce.number().min(0).max(10),
    notes: z.string().optional()
});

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

    // Verify coach owns student (skip for admin if needed, but strict for now)
    const student = await prisma.user.findUnique({
        where: { id: studentId, coachId: session.user.id }
    });

    if (!student && session.user.role !== 'ADMIN') {
        return { message: 'Unauthorized access to student' };
    }

    try {
        await prisma.userSkill.upsert({
            where: {
                userId_skillId: {
                    userId: studentId,
                    skillId: skillId
                }
            },
            update: {
                level,
                notes
            },
            create: {
                userId: studentId,
                skillId,
                level,
                notes
            }
        });

        revalidatePath(`/students/${studentId}`);
        return { message: 'Skill updated' };
    } catch (e) {
        return { message: 'Database error' };
    }
}
