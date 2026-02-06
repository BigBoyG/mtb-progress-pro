
import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { redirect } from 'next/navigation';
import { createRideLog } from '@/app/lib/ride-actions';
import styles from './ride-log.module.css';
import prisma from '@/app/lib/prisma';

async function getMyLogs(userId: string) {
    return await prisma.rideLog.findMany({
        where: { userId },
        orderBy: { date: 'desc' }
    });
}

export default async function RideLogPage() {
    const session = await auth();
    if (!session?.user) redirect('/');

    const logs = await getMyLogs(session.user.id!);

    return (
        <div className={styles.container}>
            <h1 className={styles.title}>Ride Log</h1>

            <div className={styles.content}>
                {/* Form Section */}
                <div className={styles.formCard}>
                    <h2 className={styles.cardTitle}>Log a Ride</h2>
                    <form action={async (formData) => { 'use server'; await createRideLog(formData); }} className={styles.form}>
                        <div className={styles.field}>
                            <label>Date</label>
                            <input type="date" name="date" required defaultValue={new Date().toISOString().split('T')[0]} />
                        </div>

                        <div className={styles.field}>
                            <label>Trail Name</label>
                            <input type="text" name="trailName" placeholder="e.g. Whistler A-Line" required />
                        </div>

                        <div className={styles.row}>
                            <div className={styles.field}>
                                <label>Duration (mins)</label>
                                <input type="number" name="duration" placeholder="60" required />
                            </div>
                            <div className={styles.field}>
                                <label>How d&apos;ya feel?</label>
                                <select name="feeling">
                                    <option value="Stoked">Stoked</option>
                                    <option value="Good">Good</option>
                                    <option value="Tired">Tired</option>
                                    <option value="Sketchy">Sketchy</option>
                                </select>
                            </div>
                        </div>

                        <button type="submit" className={styles.submitButton}>Log Ride</button>
                    </form>
                </div>

                {/* List Section */}
                <div className={styles.listSection}>
                    <h2 className={styles.cardTitle}>History</h2>
                    <div className={styles.logList}>
                        {logs.length === 0 ? <p className="text-gray-500">Go ride your bike!</p> : logs.map(log => (
                            <div key={log.id} className={styles.logItem}>
                                <div className={styles.logDate}>
                                    {new Date(log.date).toLocaleDateString()}
                                </div>
                                <div className={styles.logMain}>
                                    <div className={styles.logTrail}>{log.trailName}</div>
                                    <div className={styles.logMeta}>{log.duration} min • {log.feeling}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
