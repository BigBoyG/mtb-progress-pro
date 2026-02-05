
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { register } from '@/app/lib/actions';
import styles from './register.module.css';
import Link from 'next/link';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button className={styles.button} aria-disabled={pending}>
            {pending ? 'Registering...' : 'Sign Up'}
        </button>
    );
}

export default function RegisterPage() {
    const [errorMessage, dispatch] = useFormState(register, undefined);

    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <h1 className={styles.title}>Student Sign Up</h1>
                <form action={dispatch} className={styles.form}>
                    <div className={styles.field}>
                        <label htmlFor="name">Full Name</label>
                        <input type="text" name="name" id="name" required />
                    </div>
                    <div className={styles.field}>
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" id="email" required />
                    </div>
                    <div className={styles.field}>
                        <label htmlFor="password">Password</label>
                        <input type="password" name="password" id="password" required minLength={6} />
                    </div>
                    <div className={styles.field}>
                        <label htmlFor="imageUrl">Profile Picture URL (Optional)</label>
                        <input type="url" name="imageUrl" id="imageUrl" placeholder="https://example.com/photo.jpg" />
                    </div>
                    <SubmitButton />
                    {errorMessage && <p className={styles.error}>{errorMessage}</p>}
                </form>
                <div className={styles.linkContainer}>
                    Already have an account?
                    <Link href="/login" className={styles.link}>Log In</Link>
                </div>
            </div>
        </main>
    );
}
