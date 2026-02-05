
'use client';

import { updateStudentSkill } from '@/app/lib/skill-actions';
import { useState } from 'react';
import styles from './skill-editor.module.css';

type Props = {
    studentId: string;
    skillId: string;
    initialLevel: number;
    initialNotes: string | null;
    skillName: string;
};

export default function SkillEditor({ studentId, skillId, initialLevel, initialNotes, skillName }: Props) {
    const [isEditing, setIsEditing] = useState(false);

    if (!isEditing) {
        return (
            <button
                onClick={() => setIsEditing(true)}
                className={styles.editButton}
            >
                Update Skill
            </button>
        );
    }

    return (
        <form action={async (formData) => {
            await updateStudentSkill(formData);
            setIsEditing(false);
        }} className={styles.form}>
            <input type="hidden" name="studentId" value={studentId} />
            <input type="hidden" name="skillId" value={skillId} />

            <div className={styles.header}>
                <span className={styles.title}>Updating: {skillName}</span>
                <button type="button" onClick={() => setIsEditing(false)} className={styles.closeBtn}>✕</button>
            </div>

            <div className={styles.field}>
                <label>Level (0-10)</label>
                <input
                    type="number"
                    name="level"
                    min="0"
                    max="10"
                    defaultValue={initialLevel}
                    required
                    className={styles.input}
                />
            </div>

            <div className={styles.field}>
                <label>Coach Notes</label>
                <textarea
                    name="notes"
                    defaultValue={initialNotes || ''}
                    placeholder="Key feedback..."
                    className={styles.textarea}
                />
            </div>

            <button type="submit" className={styles.saveBtn}>Save Changes</button>
        </form>
    );
}
