
'use server';

import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { revalidatePath } from 'next/cache';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

export async function updateProfile(prevState: any, formData: FormData) {
    const session = await auth();

    if (!session?.user) {
        return { message: 'Unauthorized' };
    }

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const imageUrl = formData.get('imageUrl') as string;
    const password = formData.get('password') as string;

    if (!name || !email) {
        return { message: 'Name and email are required.' };
    }

    try {
        const updateData: any = {
            name,
            email,
            image: imageUrl || null,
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
