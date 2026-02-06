'use client'

import { useState, useTransition } from 'react'
import { assignStudentToCoach } from '@/app/lib/admin-actions'
import styles from './assignments.module.css'

type Coach = { id: string; name: string | null; email: string }
type Student = {
    id: string
    name: string | null
    email: string
    coach: { id: string; name: string | null } | null
}

export default function AssignmentTable({
    students,
    coaches,
}: {
    students: Student[]
    coaches: Coach[]
}) {
    const [isPending, startTransition] = useTransition()
    const [message, setMessage] = useState<string | null>(null)

    const handleAssign = (studentId: string, coachId: string) => {
        const formData = new FormData()
        formData.set('studentId', studentId)
        formData.set('coachId', coachId)

        startTransition(async () => {
            const result = await assignStudentToCoach(formData)
            setMessage(result.message)
            setTimeout(() => setMessage(null), 3000)
        })
    }

    return (
        <div className={styles.tableWrapper}>
            {message && <div className={styles.toast}>{message}</div>}

            <table className={styles.table}>
                <thead>
                    <tr>
                        <th>Student</th>
                        <th>Email</th>
                        <th>Current Coach</th>
                        <th>Assign To</th>
                    </tr>
                </thead>
                <tbody>
                    {students.map((student) => (
                        <tr key={student.id} className={!student.coach ? styles.unassigned : ''}>
                            <td className={styles.name}>{student.name}</td>
                            <td className={styles.email}>{student.email}</td>
                            <td>
                                {student.coach ? (
                                    <span className={styles.coachBadge}>{student.coach.name}</span>
                                ) : (
                                    <span className={styles.unassignedBadge}>Unassigned</span>
                                )}
                            </td>
                            <td>
                                <select
                                    className={styles.select}
                                    defaultValue={student.coach?.id || ''}
                                    onChange={(e) => handleAssign(student.id, e.target.value)}
                                    disabled={isPending}
                                >
                                    <option value="">-- Unassign --</option>
                                    {coaches.map((coach) => (
                                        <option key={coach.id} value={coach.id}>
                                            {coach.name}
                                        </option>
                                    ))}
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
