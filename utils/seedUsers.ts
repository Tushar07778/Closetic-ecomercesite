import { collection, addDoc, Timestamp, doc, setDoc } from 'firebase/firestore';
import { db } from '../services/firebase';

/**
 * Seed Script: Add sample users to Firestore
 * Run this once to populate the users collection with demo data
 */

const SAMPLE_USERS = [
    {
        uid: 'demo-user-1',
        email: 'priya.sharma@example.com',
        displayName: 'Priya Sharma',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Priya',
        isBlocked: false,
        orderCount: 3,
        totalSpent: 245000,
        createdAt: new Date('2024-01-15'),
        lastLogin: new Date('2024-02-02')
    },
    {
        uid: 'demo-user-2',
        email: 'rahul.verma@example.com',
        displayName: 'Rahul Verma',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rahul',
        isBlocked: false,
        orderCount: 1,
        totalSpent: 85000,
        createdAt: new Date('2024-01-20'),
        lastLogin: new Date('2024-02-01')
    },
    {
        uid: 'demo-user-3',
        email: 'ananya.patel@example.com',
        displayName: 'Ananya Patel',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ananya',
        isBlocked: false,
        orderCount: 5,
        totalSpent: 425000,
        createdAt: new Date('2023-12-10'),
        lastLogin: new Date('2024-02-03')
    },
    {
        uid: 'demo-user-4',
        email: 'arjun.singh@example.com',
        displayName: 'Arjun Singh',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Arjun',
        isBlocked: false,
        orderCount: 2,
        totalSpent: 165000,
        createdAt: new Date('2024-01-05'),
        lastLogin: new Date('2024-01-30')
    },
    {
        uid: 'demo-user-5',
        email: 'neha.gupta@example.com',
        displayName: 'Neha Gupta',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Neha',
        isBlocked: false,
        orderCount: 4,
        totalSpent: 320000,
        createdAt: new Date('2023-11-25'),
        lastLogin: new Date('2024-02-02')
    },
    {
        uid: 'demo-user-6',
        email: 'vikram.mehta@example.com',
        displayName: 'Vikram Mehta',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Vikram',
        isBlocked: true,
        orderCount: 0,
        totalSpent: 0,
        createdAt: new Date('2024-01-28'),
        lastLogin: new Date('2024-01-29')
    },
    {
        uid: 'demo-user-7',
        email: 'kavya.reddy@example.com',
        displayName: 'Kavya Reddy',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Kavya',
        isBlocked: false,
        orderCount: 6,
        totalSpent: 510000,
        createdAt: new Date('2023-10-15'),
        lastLogin: new Date('2024-02-03')
    },
    {
        uid: 'demo-user-8',
        email: 'aditya.kumar@example.com',
        displayName: 'Aditya Kumar',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aditya',
        isBlocked: false,
        orderCount: 1,
        totalSpent: 95000,
        createdAt: new Date('2024-02-01'),
        lastLogin: new Date('2024-02-03')
    },
    {
        uid: 'demo-user-9',
        email: 'ishita.jain@example.com',
        displayName: 'Ishita Jain',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ishita',
        isBlocked: false,
        orderCount: 2,
        totalSpent: 175000,
        createdAt: new Date('2024-01-12'),
        lastLogin: new Date('2024-02-02')
    },
    {
        uid: 'demo-user-10',
        email: 'rohan.das@example.com',
        displayName: 'Rohan Das',
        photoURL: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Rohan',
        isBlocked: false,
        orderCount: 3,
        totalSpent: 255000,
        createdAt: new Date('2023-12-20'),
        lastLogin: new Date('2024-01-31')
    }
];

export const seedUsers = async () => {
    console.log('🌱 Starting user seeding...');
    console.log(`📦 Found ${SAMPLE_USERS.length} sample users to add`);

    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < SAMPLE_USERS.length; i++) {
        const user = SAMPLE_USERS[i];

        try {
            console.log(`⏳ Adding ${i + 1}/${SAMPLE_USERS.length}: ${user.displayName}`);

            // Convert dates to Firestore Timestamps
            const userData = {
                uid: user.uid,
                email: user.email,
                displayName: user.displayName,
                photoURL: user.photoURL,
                isBlocked: user.isBlocked,
                orderCount: user.orderCount,
                totalSpent: user.totalSpent,
                createdAt: Timestamp.fromDate(user.createdAt),
                lastLogin: Timestamp.fromDate(user.lastLogin)
            };

            // Use setDoc with uid as document ID
            const userRef = doc(db, 'users', user.uid);
            await setDoc(userRef, userData);

            successCount++;
            console.log(`✅ Success: ${user.displayName}`);

            // Small delay to avoid overwhelming Firestore
            await new Promise(resolve => setTimeout(resolve, 100));

        } catch (error) {
            failCount++;
            console.error(`❌ Error adding ${user.displayName}:`, error);
        }
    }

    console.log('\n📊 Seeding Summary:');
    console.log(`✅ Successful: ${successCount}`);
    console.log(`❌ Failed: ${failCount}`);
    console.log(`📦 Total: ${SAMPLE_USERS.length}`);

    if (successCount === SAMPLE_USERS.length) {
        console.log('\n🎉 User seeding completed successfully!');
    } else {
        console.log('\n⚠️ User seeding completed with some errors');
    }

    return { successCount, failCount, total: SAMPLE_USERS.length };
};
