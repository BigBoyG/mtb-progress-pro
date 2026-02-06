'use client';

import styles from './badges.module.css';
import * as Icons from 'lucide-react';
import { Award } from 'lucide-react';

type BadgeItem = {
    id: string;
    badge: {
        name: string;
        description: string;
        icon: string;
        tier: string;
        category: string;
    };
    awardedAt: Date;
};

export default function BadgeCollection({ userBadges }: { userBadges: any[] }) {
    if (userBadges.length === 0) {
        return (
            <div className={styles.empty}>
                <Award size={48} className={styles.emptyIcon} />
                <p>No badges earned yet. Keep shredding!</p>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <div className={styles.badgeGrid}>
                {userBadges.map((ub) => {
                    const IconComponent = (Icons as any)[ub.badge.icon] || Award;
                    const tierClass = styles[ub.badge.tier.toLowerCase()];

                    return (
                        <div key={ub.id} className={`${styles.badgeCard} ${tierClass}`}>
                            <div className={styles.iconWrapper}>
                                <IconComponent size={32} />
                                <div className={styles.tierTag}>{ub.badge.tier}</div>
                            </div>
                            <div className={styles.badgeInfo}>
                                <h3>{ub.badge.name}</h3>
                                <p>{ub.badge.description}</p>
                                <span className={styles.category}>{ub.badge.category}</span>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}
