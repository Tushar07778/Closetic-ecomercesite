import React, { useState, useEffect } from 'react';
import { getProducts, addProduct, updateProduct, deleteProduct, uploadProductImage } from '../../services/firestoreService';
import { Product } from '../../types';

const AdminProducts: React.FC = () => {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingProduct, setEditingProduct] = useState<Product | null>(null);
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string>('');
    const [formData, setFormData] = useState({
        name: '',
        price: 0,
        description: '',
        category: '',
        weddingRole: 'Bride',
        image: '',
        isNew: false,
        composition: '',
        details: ['']
    });

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        setLoading(true);
        const data = await getProducts();
        setProducts(data);
        setLoading(false);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setImageFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                setImagePreview(reader.result as string);
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        let imageUrl = formData.image;

        // Upload new image if file selected
        if (imageFile) {
            const url = await uploadProductImage(imageFile, formData.name);
            if (url) imageUrl = url;
        }

        const productData = { ...formData, image: imageUrl };

        if (editingProduct) {
            await updateProduct(editingProduct.id, productData);
        } else {
            await addProduct(productData);
        }

        resetForm();
        loadProducts();
    };

    const handleEdit = (product: Product) => {
        setEditingProduct(product);
        setFormData(product);
        setImagePreview(product.image);
        setShowModal(true);
    };

    const handleDelete = async (productId: string) => {
        if (confirm('Are you sure you want to delete this product?')) {
            await deleteProduct(productId);
            loadProducts();
        }
    };

    const resetForm = () => {
        setFormData({
            name: '',
            price: 0,
            description: '',
            category: '',
            weddingRole: 'Bride',
            image: '',
            isNew: false,
            composition: '',
            details: ['']
        });
        setEditingProduct(null);
        setImageFile(null);
        setImagePreview('');
        setShowModal(false);
    };

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="text-center">
                    <i className="fas fa-spinner fa-spin text-4xl text-brand-500 mb-4"></i>
                    <p className="text-gray-500">Loading products...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-serif text-brand-900">Wedding Collection</h2>
                    <p className="text-sm text-gray-500 mt-1">{products.length} total products</p>
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="bg-brand-900 text-white px-6 py-3 rounded hover:bg-brand-500 transition-colors flex items-center space-x-2"
                >
                    <i className="fas fa-plus"></i>
                    <span>Add Product</span>
                </button>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {products.map(product => (
                    <div key={product.id} className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-shadow group">
                        <div className="relative aspect-[3/4] bg-gray-100">
                            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                            {product.isNew && (
                                <span className="absolute top-2 left-2 bg-brand-500 text-white text-xs px-2 py-1 rounded">NEW</span>
                            )}
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100 space-x-2">
                                <button
                                    onClick={() => handleEdit(product)}
                                    className="bg-white text-brand-900 px-4 py-2 rounded hover:bg-brand-100 transition-colors"
                                >
                                    <i className="fas fa-edit mr-2"></i>Edit
                                </button>
                                <button
                                    onClick={() => handleDelete(product.id)}
                                    className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600 transition-colors"
                                >
                                    <i className="fas fa-trash mr-2"></i>Delete
                                </button>
                            </div>
                        </div>
                        <div className="p-4">
                            <span className="text-xs text-brand-500 uppercase tracking-wider">{product.weddingRole}</span>
                            <h3 className="font-medium text-brand-900 mt-1 truncate">{product.name}</h3>
                            <p className="text-sm text-gray-500 mt-1 line-clamp-2">{product.description}</p>
                            <div className="flex items-center justify-between mt-3">
                                <span className="text-lg font-bold text-brand-900">₹{product.price.toLocaleString('en-IN')}</span>
                                <span className="text-xs text-gray-400">{product.category}</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Add/Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
                    <div className="bg-white rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                            <h3 className="text-xl font-serif text-brand-900">
                                {editingProduct ? 'Edit Product' : 'Add New Product'}
                            </h3>
                            <button onClick={resetForm} className="text-gray-400 hover:text-gray-600">
                                <i className="fas fa-times text-xl"></i>
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="p-6 space-y-4">
                            {/* Image Upload */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Product Image</label>
                                <div className="flex items-start space-x-4">
                                    {imagePreview && (
                                        <img src={imagePreview} alt="Preview" className="w-32 h-40 object-cover rounded border" />
                                    )}
                                    <input
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="flex-1 border border-gray-300 rounded px-3 py-2 text-sm"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Product Name *</label>
                                    <input
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className="w-full border border-gray-300 rounded px-3 py-2"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Price (₹) *</label>
                                    <input
                                        type="number"
                                        required
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: Number(e.target.value) })}
                                        className="w-full border border-gray-300 rounded px-3 py-2"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Description *</label>
                                <textarea
                                    required
                                    rows={3}
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Category *</label>
                                    <input
                                        type="text"
                                        required
                                        placeholder="e.g., Bridal Lehenga, Sherwani"
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full border border-gray-300 rounded px-3 py-2"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-2">Wedding Role *</label>
                                    <select
                                        required
                                        value={formData.weddingRole}
                                        onChange={(e) => setFormData({ ...formData, weddingRole: e.target.value as any })}
                                        className="w-full border border-gray-300 rounded px-3 py-2"
                                    >
                                        <option value="Bride">Bride</option>
                                        <option value="Groom">Groom</option>
                                        <option value="Mother">Mother</option>
                                        <option value="Father">Father</option>
                                        <option value="Sister">Sister</option>
                                        <option value="Brother">Brother</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">Composition</label>
                                <input
                                    type="text"
                                    placeholder="e.g., 100% Pure Silk"
                                    value={formData.composition}
                                    onChange={(e) => setFormData({ ...formData, composition: e.target.value })}
                                    className="w-full border border-gray-300 rounded px-3 py-2"
                                />
                            </div>

                            <div className="flex items-center space-x-2">
                                <input
                                    type="checkbox"
                                    id="isNew"
                                    checked={formData.isNew}
                                    onChange={(e) => setFormData({ ...formData, isNew: e.target.checked })}
                                    className="rounded"
                                />
                                <label htmlFor="isNew" className="text-sm text-gray-700">Mark as New Arrival</label>
                            </div>

                            <div className="flex items-center justify-end space-x-3 pt-4 border-t">
                                <button
                                    type="button"
                                    onClick={resetForm}
                                    className="px-6 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors"
                                >
                                    Cancel
                                </button>
                                <button
                                    type="submit"
                                    className="px-6 py-2 bg-brand-900 text-white rounded hover:bg-brand-500 transition-colors"
                                >
                                    {editingProduct ? 'Update Product' : 'Add Product'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminProducts;
