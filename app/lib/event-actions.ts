
'use server';

import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const prisma = new PrismaClient();

const CreateEventSchema = z.object({
    title: z.string().min(1),
    start: z.string(), // DateTime string
    end: z.string(),   // DateTime string
    description: z.string().optional()
});

export async function createEvent(formData: FormData) {
    const session = await auth();

    if (!session?.user || (session.user.role !== 'COACH' && session.user.role !== 'ADMIN')) {
        return { message: 'Unauthorized' };
    }

    const parsed = CreateEventSchema.safeParse({
        title: formData.get('title'),
        start: formData.get('start'),
        end: formData.get('end'),
        description: formData.get('description'),
    });

    if (!parsed.success) {
        return { message: 'Invalid data' };
    }

    const { title, start, end, description } = parsed.data;

    try {
        await prisma.event.create({
            data: {
                title,
                startTime: new Date(start),
                endTime: new Date(end),
                description,
                createdById: session.user.id
            }
        });

        revalidatePath('/calendar');
        return { message: 'Event created!' };
    } catch (e) {
        return { message: 'Database error' };
    }
}
