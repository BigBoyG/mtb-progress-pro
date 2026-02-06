'use server'

import { z } from 'zod'
import { revalidatePath } from 'next/cache'
import { auth } from '@/auth'
import prisma from '@/app/lib/prisma'

const AssignStudentSchema = z.object({
    studentId: z.string().uuid(),
    coachId: z.string().uuid().nullable(),
})

export async function assignStudentToCoach(formData: FormData) {
    const session = await auth()

    // Security: Admin only
    if (!session?.user || session.user.role !== 'ADMIN') {
        return { message: 'Unauthorized' }
    }

    const coachIdRaw = formData.get('coachId')
    const parsed = AssignStudentSchema.safeParse({
        studentId: formData.get('studentId'),
        coachId: coachIdRaw === '' || coachIdRaw === 'null' ? null : coachIdRaw,
    })

    if (!parsed.success) {
        return { message: 'Invalid data' }
    }

    const { studentId, coachId } = parsed.data

    try {
        await prisma.user.update({
            where: { id: studentId },
            data: { coachId },
        })

        revalidatePath('/admin/assignments')
        revalidatePath('/students')
        return { message: 'Student assigned successfully' }
    } catch (e) {
        return { message: 'Database error: Failed to assign student' }
    }
}

export async function getCoaches() {
    return prisma.user.findMany({
        where: { role: 'COACH' },
        select: { id: true, name: true, email: true },
        orderBy: { name: 'asc' },
    })
}

export async function getStudentsWithCoaches() {
    return prisma.user.findMany({
        where: { role: 'STUDENT' },
        select: {
            id: true,
            name: true,
            email: true,
            coach: {
                select: { id: true, name: true },
            },
        },
        orderBy: { name: 'asc' },
    })
}
