import { auth } from '@/auth'
import { redirect } from 'next/navigation'
import { getCoaches, getStudentsWithCoaches } from '@/app/lib/admin-actions'
import AssignmentTable from './assignment-table'
import styles from './assignments.module.css'

export default async function AssignmentsPage() {
    const session = await auth()

    if (!session?.user || session.user.role !== 'ADMIN') {
        redirect('/login')
    }

    const [coaches, students] = await Promise.all([
        getCoaches(),
        getStudentsWithCoaches(),
    ])

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Student Assignments</h1>
                <p className={styles.subtitle}>Assign or reassign students to coaches</p>
            </header>

            <section className={styles.stats}>
                <div className={styles.statCard}>
                    <span className={styles.statValue}>{coaches.length}</span>
                    <span className={styles.statLabel}>Coaches</span>
                </div>
                <div className={styles.statCard}>
                    <span className={styles.statValue}>{students.filter(s => s.coach).length}</span>
                    <span className={styles.statLabel}>Assigned</span>
                </div>
                <div className={styles.statCard}>
                    <span className={styles.statValue}>{students.filter(s => !s.coach).length}</span>
                    <span className={styles.statLabel}>Unassigned</span>
                </div>
            </section>

            <AssignmentTable students={students} coaches={coaches} />
        </div>
    )
}
