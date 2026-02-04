import {
    collection,
    addDoc,
    updateDoc,
    doc,
    getDocs,
    query,
    orderBy,
    Timestamp,
    setDoc
} from 'firebase/firestore';
import { db } from './firebase';

export interface FirestoreUser {
    id: string;
    uid: string;
    email: string;
    displayName: string;
    photoURL?: string;
    createdAt: Date;
    lastLogin: Date;
    isBlocked?: boolean;
    orderCount?: number;
    totalSpent?: number;
}

// ============ USERS ============

export const getUsers = async (): Promise<FirestoreUser[]> => {
    try {
        const usersRef = collection(db, 'users');
        const snapshot = await getDocs(usersRef);

        if (snapshot.empty) {
            console.log('No users found in Firestore');
            return [];
        }

        const users = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                uid: data.uid || doc.id,
                email: data.email || '',
                displayName: data.displayName || 'Unknown User',
                photoURL: data.photoURL,
                createdAt: data.createdAt?.toDate() || new Date(),
                lastLogin: data.lastLogin?.toDate() || new Date(),
                isBlocked: data.isBlocked || false,
                orderCount: data.orderCount || 0,
                totalSpent: data.totalSpent || 0
            } as FirestoreUser;
        });

        // Sort by last login
        users.sort((a, b) => b.lastLogin.getTime() - a.lastLogin.getTime());

        console.log(`Found ${users.length} users in Firestore`);
        return users;
    } catch (error) {
        console.error('Error fetching users:', error);
        return [];
    }
};

export const saveUser = async (userData: {
    uid: string;
    email: string;
    displayName: string;
    photoURL?: string;
}): Promise<boolean> => {
    try {
        const userRef = doc(db, 'users', userData.uid);
        await setDoc(userRef, {
            ...userData,
            lastLogin: Timestamp.now(),
            createdAt: Timestamp.now()
        }, { merge: true });
        return true;
    } catch (error) {
        console.error('Error saving user:', error);
        return false;
    }
};

export const updateUserLastLogin = async (uid: string): Promise<boolean> => {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, {
            lastLogin: Timestamp.now()
        });
        return true;
    } catch (error) {
        console.error('Error updating last login:', error);
        return false;
    }
};

export const toggleUserBlock = async (uid: string, isBlocked: boolean): Promise<boolean> => {
    try {
        const userRef = doc(db, 'users', uid);
        await updateDoc(userRef, { isBlocked });
        return true;
    } catch (error) {
        console.error('Error toggling user block:', error);
        return false;
    }
};
