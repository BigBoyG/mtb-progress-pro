
'use client';

import { useState } from 'react';
import styles from '../login/login.module.css';
import Link from 'next/link';

export default function ForgotPasswordPage() {
    const [email, setEmail] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // In a real app, this would trigger a server action to send an email
        setSubmitted(true);
    };

    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <h1 className={styles.title}>Reset Password</h1>
                {!submitted ? (
                    <form onSubmit={handleSubmit} className={styles.form}>
                        <p className={styles.intro}>
                            Enter your email address and we&apos;ll send you a link to reset your password.
                        </p>
                        <div className={styles.field}>
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                name="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" className={styles.button}>
                            Send Reset Link
                        </button>
                    </form>
                ) : (
                    <div className={styles.successContainer}>
                        <p className={styles.successMessage}>
                            If an account exists for <strong>{email}</strong>, you will receive a password reset link shortly.
                        </p>
                        <Link href="/login" className={styles.button}>
                            Return to Login
                        </Link>
                    </div>
                )}
                <div className={styles.linkContainer}>
                    Remember your password?
                    <Link href="/login" className={styles.link}>Log In</Link>
                </div>
            </div>
        </main>
    );
}
