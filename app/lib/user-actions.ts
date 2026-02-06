
'use server';

import { auth } from '@/auth';
import prisma from '@/app/lib/prisma';
import { revalidatePath } from 'next/cache';
import bcrypt from 'bcryptjs';

export async function updateProfile(prevState: any, formData: FormData) {
    const session = await auth();

    if (!session?.user?.id) {
        return { message: 'Unauthorized' };
    }

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const age = formData.get('age') ? parseInt(formData.get('age') as string) : null;
    const bikeType = formData.get('bikeType') as string;
    const password = formData.get('password') as string;

    if (!name || !email) {
        return { message: 'Name and email are required.' };
    }

    try {
        const updateData: any = {
            name,
            email,
            age,
            bikeType,
        };

        if (password && password.trim().length >= 6) {
            updateData.password = await bcrypt.hash(password, 10);
        }

        await prisma.user.update({
            where: { id: session.user.id },
            data: updateData,
        });

        revalidatePath('/profile');
        return { message: 'Profile updated successfully!', success: true };
    } catch (error: any) {
        if (error.code === 'P2002') {
            return { message: 'Email already in use.' };
        }
        return { message: 'Failed to update profile.' };
    }
}

export async function getUserProfile() {
    const session = await auth();
    if (!session?.user?.id) return null;

    return prisma.user.findUnique({
        where: { id: session.user.id },
        include: {
            badges: {
                include: { badge: true },
                orderBy: { awardedAt: 'desc' }
            },
            coach: { select: { name: true } }
        }
    });
}
