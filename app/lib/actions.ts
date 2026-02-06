
'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';
import { redirect } from 'next/navigation';
import prisma from '@/app/lib/prisma';

export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        await signIn('credentials', formData);
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Invalid credentials.';
                default:
                    return 'Something went wrong.';
            }
        }
        throw error;
    }
}

export async function register(prevState: string | undefined, formData: FormData) {
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;
    const name = formData.get('name') as string;
    const imageUrl = formData.get('imageUrl') as string;

    if (!email || !password || !name) {
        return 'Please fill in all fields.';
    }

    try {
        const hashedPassword = await bcrypt.hash(password, 10);
        await prisma.user.create({
            data: {
                email,
                password: hashedPassword,
                name,
                image: imageUrl || null,
                role: 'STUDENT', // Default to STUDENT as requested
            },
        });
    } catch (error: any) {
        if (error.code === 'P2002') {
            return 'Email already exists.';
        }
        return 'Something went wrong during registration.';
    }

    redirect('/login');
}
