import { addProduct } from '../services/firestoreService';
import { PRODUCTS } from '../data/products';

/**
 * Migration Script: Migrate products from local data to Firestore
 * Run this once to populate your Firestore database with existing products
 */

export const migrateProductsToFirestore = async () => {
    console.log('🚀 Starting product migration to Firestore...');
    console.log(`📦 Found ${PRODUCTS.length} products to migrate`);

    let successCount = 0;
    let failCount = 0;

    for (let i = 0; i < PRODUCTS.length; i++) {
        const product = PRODUCTS[i];

        try {
            console.log(`⏳ Migrating ${i + 1}/${PRODUCTS.length}: ${product.name}`);

            // Remove the 'id' field as Firestore will generate it
            const { id, ...productData } = product;

            const newId = await addProduct(productData);

            if (newId) {
                successCount++;
                console.log(`✅ Success: ${product.name} (ID: ${newId})`);
            } else {
                failCount++;
                console.log(`❌ Failed: ${product.name}`);
            }

            // Small delay to avoid overwhelming Firestore
            await new Promise(resolve => setTimeout(resolve, 100));

        } catch (error) {
            failCount++;
            console.error(`❌ Error migrating ${product.name}:`, error);
        }
    }

    console.log('\n📊 Migration Summary:');
    console.log(`✅ Successful: ${successCount}`);
    console.log(`❌ Failed: ${failCount}`);
    console.log(`📦 Total: ${PRODUCTS.length}`);

    if (successCount === PRODUCTS.length) {
        console.log('\n🎉 Migration completed successfully!');
    } else {
        console.log('\n⚠️ Migration completed with some errors');
    }

    return { successCount, failCount, total: PRODUCTS.length };
};

/**
 * Check if products already exist in Firestore
 */
export const checkMigrationStatus = async () => {
    const { getProducts } = await import('../services/firestoreService');
    const firestoreProducts = await getProducts();

    console.log(`📊 Firestore has ${firestoreProducts.length} products`);
    console.log(`📦 Local data has ${PRODUCTS.length} products`);

    if (firestoreProducts.length === 0) {
        console.log('⚠️ No products in Firestore. Migration recommended!');
        return false;
    } else if (firestoreProducts.length < PRODUCTS.length) {
        console.log('⚠️ Firestore has fewer products than local data');
        return false;
    } else {
        console.log('✅ Firestore appears to be populated');
        return true;
    }
};
