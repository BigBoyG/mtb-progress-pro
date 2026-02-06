
'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { updateProfile } from '@/app/lib/user-actions';
import styles from './profile-form.module.css';

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <button className={styles.button} aria-disabled={pending}>
            {pending ? 'Saving Changes...' : 'Save Changes'}
        </button>
    );
}

export default function ProfileForm({ user }: { user: any }) {
    const [state, dispatch] = useFormState(updateProfile, undefined);

    return (
        <form action={dispatch} className={styles.form}>
            <div className={styles.field}>
                <label htmlFor="name">Full Name</label>
                <input
                    type="text"
                    name="name"
                    id="name"
                    defaultValue={user.name}
                    required
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="email">Email Address</label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    defaultValue={user.email}
                    required
                />
            </div>

            <div className={styles.field}>
                <label htmlFor="imageUrl">Profile Image URL</label>
                <input
                    type="url"
                    name="imageUrl"
                    id="imageUrl"
                    defaultValue={user.image || ''}
                    placeholder="https://example.com/photo.jpg"
                />
            </div>

            <div className={styles.fieldGrid}>
                <div className={styles.field}>
                    <label htmlFor="age">Age</label>
                    <input
                        type="number"
                        name="age"
                        id="age"
                        defaultValue={user.age || ''}
                    />
                </div>

                <div className={styles.field}>
                    <label htmlFor="bikeType">Bike Type</label>
                    <select
                        name="bikeType"
                        id="bikeType"
                        defaultValue={user.bikeType || ''}
                    >
                        <option value="">Select Bike...</option>
                        <option value="Hardtail">Hardtail</option>
                        <option value="Full-Suspension">Full-Suspension</option>
                        <option value="Enduro">Enduro</option>
                        <option value="DH">Downhill (DH)</option>
                        <option value="E-Bike">E-Bike</option>
                    </select>
                </div>
            </div>

            <div className={styles.field}>
                <label htmlFor="password">New Password (Leave blank to keep current)</label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    minLength={6}
                />
            </div>

            <SubmitButton />

            {state?.message && (
                <p className={state.success ? styles.success : styles.error}>
                    {state.message}
                </p>
            )}
        </form>
    );
}
