import {
    collection,
    addDoc,
    updateDoc,
    deleteDoc,
    doc,
    getDocs,
    getDoc,
    query,
    orderBy,
    Timestamp,
    where
} from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { db, storage } from './firebase';
import { Product } from '../types';

// ============ PRODUCTS ============

export const getProducts = async (): Promise<Product[]> => {
    try {
        const productsRef = collection(db, 'products');
        const q = query(productsRef, orderBy('name'));
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => ({
            id: doc.id,
            ...doc.data()
        } as Product));
    } catch (error) {
        console.error('Error fetching products:', error);
        return [];
    }
};

export const addProduct = async (productData: Omit<Product, 'id'>): Promise<string | null> => {
    try {
        const productsRef = collection(db, 'products');
        const docRef = await addDoc(productsRef, productData);
        return docRef.id;
    } catch (error) {
        console.error('Error adding product:', error);
        return null;
    }
};

export const updateProduct = async (productId: string, productData: Partial<Product>): Promise<boolean> => {
    try {
        const productRef = doc(db, 'products', productId);
        await updateDoc(productRef, productData);
        return true;
    } catch (error) {
        console.error('Error updating product:', error);
        return false;
    }
};

export const deleteProduct = async (productId: string): Promise<boolean> => {
    try {
        const productRef = doc(db, 'products', productId);
        await deleteDoc(productRef);
        return true;
    } catch (error) {
        console.error('Error deleting product:', error);
        return false;
    }
};

// ============ IMAGE UPLOAD ============

export const uploadProductImage = async (file: File, productName: string): Promise<string | null> => {
    try {
        const timestamp = Date.now();
        const fileName = `products/${productName.replace(/\s+/g, '_')}_${timestamp}`;
        const storageRef = ref(storage, fileName);

        await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(storageRef);

        return downloadURL;
    } catch (error) {
        console.error('Error uploading image:', error);
        return null;
    }
};

export const deleteProductImage = async (imageUrl: string): Promise<boolean> => {
    try {
        const imageRef = ref(storage, imageUrl);
        await deleteObject(imageRef);
        return true;
    } catch (error) {
        console.error('Error deleting image:', error);
        return false;
    }
};

// ============ ORDERS ============

export interface Order {
    id: string;
    customerId: string;
    customerName: string;
    customerEmail: string;
    customerPhone: string;
    items: {
        productId: string;
        productName: string;
        quantity: number;
        price: number;
    }[];
    total: number;
    status: 'pending' | 'confirmed' | 'shipped' | 'delivered';
    shippingAddress: string;
    timestamp: Date;
}

export const getOrders = async (): Promise<Order[]> => {
    try {
        const ordersRef = collection(db, 'orders');
        const q = query(ordersRef, orderBy('timestamp', 'desc'));
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                timestamp: data.timestamp?.toDate() || new Date()
            } as Order;
        });
    } catch (error) {
        console.error('Error fetching orders:', error);
        return [];
    }
};

export const updateOrderStatus = async (orderId: string, status: Order['status']): Promise<boolean> => {
    try {
        const orderRef = doc(db, 'orders', orderId);
        await updateDoc(orderRef, { status });
        return true;
    } catch (error) {
        console.error('Error updating order status:', error);
        return false;
    }
};

export const createOrder = async (orderData: Omit<Order, 'id' | 'timestamp'>): Promise<string | null> => {
    try {
        const ordersRef = collection(db, 'orders');
        const docRef = await addDoc(ordersRef, {
            ...orderData,
            timestamp: Timestamp.now()
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating order:', error);
        return null;
    }
};

// ============ INQUIRIES ============

export interface Inquiry {
    id: string;
    name: string;
    email: string;
    message: string;
    timestamp: Date;
    isRead: boolean;
}

export const getInquiries = async (): Promise<Inquiry[]> => {
    try {
        const inquiriesRef = collection(db, 'inquiries');
        const q = query(inquiriesRef, orderBy('timestamp', 'desc'));
        const snapshot = await getDocs(q);

        return snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                ...data,
                timestamp: data.timestamp?.toDate() || new Date()
            } as Inquiry;
        });
    } catch (error) {
        console.error('Error fetching inquiries:', error);
        return [];
    }
};

export const markInquiryAsRead = async (inquiryId: string): Promise<boolean> => {
    try {
        const inquiryRef = doc(db, 'inquiries', inquiryId);
        await updateDoc(inquiryRef, { isRead: true });
        return true;
    } catch (error) {
        console.error('Error marking inquiry as read:', error);
        return false;
    }
};

export const createInquiry = async (inquiryData: Omit<Inquiry, 'id' | 'timestamp' | 'isRead'>): Promise<string | null> => {
    try {
        const inquiriesRef = collection(db, 'inquiries');
        const docRef = await addDoc(inquiriesRef, {
            ...inquiryData,
            timestamp: Timestamp.now(),
            isRead: false
        });
        return docRef.id;
    } catch (error) {
        console.error('Error creating inquiry:', error);
        return null;
    }
};
