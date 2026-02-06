
import { auth } from '@/auth';
import { PrismaClient } from '@prisma/client';
import { redirect } from 'next/navigation';
import { createEvent } from '@/app/lib/event-actions';
import styles from './calendar.module.css';
import prisma from '@/app/lib/prisma';

async function getEvents() {
    return await prisma.event.findMany({
        orderBy: { startTime: 'asc' },
        include: { createdBy: true }
    });
}

export default async function CalendarPage() {
    const session = await auth();
    if (!session?.user) redirect('/');

    const isCoachOrAdmin = session.user.role === 'COACH' || session.user.role === 'ADMIN';
    const events = await getEvents();

    return (
        <div className={styles.container}>
            <div className={styles.header}>
                <h1 className={styles.title}>Training Calendar</h1>
                <p className={styles.subtitle}>Upcoming sessions and races.</p>
            </div>

            <div className={styles.layout}>
                {/* Event List */}
                <div className={styles.eventList}>
                    <h2 className={styles.sectionTitle}>Upcoming Events</h2>
                    {events.length === 0 ? <p className="text-gray-500">No events scheduled.</p> : events.map(event => (
                        <div key={event.id} className={styles.eventCard}>
                            <div className={styles.dateBadge}>
                                <span className={styles.month}>{new Date(event.startTime).toLocaleString('default', { month: 'short' })}</span>
                                <span className={styles.day}>{new Date(event.startTime).getDate()}</span>
                            </div>
                            <div className={styles.eventDetails}>
                                <h3 className={styles.eventTitle}>{event.title}</h3>
                                <p className={styles.eventTime}>
                                    {new Date(event.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} -
                                    {new Date(event.endTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </p>
                                {event.description && <p className={styles.eventDesc}>{event.description}</p>}
                                <p className={styles.organizer}>Posted by: {event.createdBy.name}</p>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Create Event Form (Coach Only) */}
                {isCoachOrAdmin && (
                    <div className={styles.formSection}>
                        <div className={styles.formCard}>
                            <h2 className={styles.cardTitle}>Create Event</h2>
                            <form action={async (formData) => { 'use server'; await createEvent(formData); }} className={styles.form}>
                                <div className={styles.field}>
                                    <label>Event Title</label>
                                    <input type="text" name="title" required placeholder="Team Ride" />
                                </div>

                                <div className={styles.field}>
                                    <label>Description</label>
                                    <textarea name="description" placeholder="Meet at the trailhead..." />
                                </div>

                                <div className={styles.row}>
                                    <div className={styles.field}>
                                        <label>Start Time</label>
                                        <input type="datetime-local" name="start" required />
                                    </div>
                                    <div className={styles.field}>
                                        <label>End Time</label>
                                        <input type="datetime-local" name="end" required />
                                    </div>
                                </div>

                                <button type="submit" className={styles.submitBtn}>Schedule Event</button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
