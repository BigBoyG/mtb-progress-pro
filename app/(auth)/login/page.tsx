
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { authenticate } from '@/app/lib/actions';
import styles from './login.module.css';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button className={styles.button} aria-disabled={pending}>
            {pending ? 'Logging in...' : 'Log In'}
        </button>
    );
}

export default function LoginPage() {
    const [errorMessage, dispatch] = useFormState(authenticate, undefined);

    return (
        <main className={styles.main}>
            <div className={styles.container}>
                <h1 className={styles.title}>MTB Progress Pro</h1>
                <form action={dispatch} className={styles.form}>
                    <div className={styles.field}>
                        <label htmlFor="email">Email</label>
                        <input type="email" name="email" id="email" required />
                    </div>
                    <div className={styles.field}>
                        <label htmlFor="password">Password</label>
                        <input type="password" name="password" id="password" required minLength={6} />
                    </div>
                    <SubmitButton />
                    {errorMessage && <p className={styles.error}>{errorMessage}</p>}
                </form>
            </div>
        </main>
    );
}
