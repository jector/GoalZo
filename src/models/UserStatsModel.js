import { db } from '@/firebase/firebase';
import { collection, getDocs, doc, setDoc, getDoc } from 'firebase/firestore';

const COLLECTION_NAME = 'userStats';
const DOC_ID = 'currentUser'; // Simplified for this demo

export const UserStatsModel = {
    async getStats() {
        const docRef = doc(db, COLLECTION_NAME, DOC_ID);
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
            const defaults = {
                level: 1,
                currentExp: 0,
                streak: 0,
                totalPoints: 0
            };
            return Object.assign(defaults, docSnap.data());
        }

        // Default stats
        return {
            level: 1,
            currentExp: 0,
            streak: 0,
            totalPoints: 0
        };
    },

    async saveStats(stats) {
        await setDoc(doc(db, COLLECTION_NAME, DOC_ID), stats, { merge: true });
    },

    async addExperience(amount) {
        const stats = await this.getStats();
        let { level, currentExp, totalPoints } = stats;

        currentExp += amount;
        totalPoints = (totalPoints || 0) + (amount > 0 ? amount : 0); // Only add to total points if positive

        // Level up logic: Level * 100 XP required for next level
        let expToNextLevel = level * 100;

        while (currentExp >= expToNextLevel) {
            currentExp -= expToNextLevel;
            level++;
            expToNextLevel = level * 100;
        }

        // Handle negative XP (e.g. unchecking a task)
        if (currentExp < 0) {
            // If we go below 0, we could level down, or just stay at 0 of current level
            // For simplicity, let's try to level down if possible
            if (level > 1) {
                level--;
                expToNextLevel = level * 100;
                currentExp = expToNextLevel + currentExp;
            } else {
                currentExp = 0;
            }
        }

        const newStats = Object.assign({}, stats);
        newStats.level = level;
        newStats.currentExp = currentExp;
        newStats.totalPoints = totalPoints;
        await this.saveStats(newStats);
        return newStats;
    }
};
