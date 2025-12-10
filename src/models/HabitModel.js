import { db } from '@/firebase/firebase';
import { collection, getDocs, getDoc, addDoc, updateDoc, doc, deleteDoc } from 'firebase/firestore';

const COLLECTION_NAME = 'habits';

export const HabitModel = {
    async getAll() {
        const querySnapshot = await getDocs(collection(db, COLLECTION_NAME));
        return querySnapshot.docs.map(doc => {
            const data = doc.data();
            return Object.assign({ id: doc.id }, data);
        });
    },

    async getById(id) {
        const docRef = doc(db, COLLECTION_NAME, id);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            const data = docSnap.data();
            return Object.assign({ id: docSnap.id }, data);
        } else {
            return null;
        }
    },

    async add(habit) {
        // Remove any local ID if present, let Firestore generate one
        const habitData = {};
        for (const key in habit) {
            if (key !== 'id') {
                habitData[key] = habit[key];
            }
        }
        const docRef = await addDoc(collection(db, COLLECTION_NAME), habitData);
        return Object.assign({ id: docRef.id }, habitData);
    },

    async update(id, data) {
        // Remove ID from data to avoid saving it as a field
        const updateData = {};
        for (const key in data) {
            if (key !== 'id') {
                updateData[key] = data[key];
            }
        }
        const habitRef = doc(db, COLLECTION_NAME, id);
        await updateDoc(habitRef, updateData);
    },

    async delete(id) {
        const habitRef = doc(db, COLLECTION_NAME, id);
        await deleteDoc(habitRef);
    }
};
