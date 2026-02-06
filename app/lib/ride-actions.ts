
'use server';

import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import prisma from '@/app/lib/prisma';

const RideLogSchema = z.object({
    date: z.string(),
    duration: z.coerce.number().min(1),
    trailName: z.string().min(1),
    feeling: z.string().min(1)
});

export async function createRideLog(formData: FormData) {
    const session = await auth();
    if (!session?.user?.id) return { message: 'Not authenticated' };

    const parsed = RideLogSchema.safeParse({
        date: formData.get('date'),
        duration: formData.get('duration'),
        trailName: formData.get('trailName'),
        feeling: formData.get('feeling'),
    });

    if (!parsed.success) {
        return { message: 'Invalid fields' };
    }

    const { date, duration, trailName, feeling } = parsed.data;

    try {
        await prisma.rideLog.create({
            data: {
                userId: session.user.id,
                date: new Date(date),
                duration,
                trailName,
                feeling
            }
        });

        revalidatePath('/ride-log');
        revalidatePath('/students'); // Update coach view too
        return { message: 'Ride logged!' };
    } catch (e) {
        return { message: 'Database error: Failed to create log.' };
    }
}
