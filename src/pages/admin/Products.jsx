import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Plus,
    Search,
    Filter,
    MoreVertical,
    Edit3,
    Trash2,
    X,
    Tag,
    Layers,
    ArrowUpDown,
    Upload,
    ChevronRight,
    Loader2
} from 'lucide-react';

const ProductRow = ({ product, index, onDelete, onEdit }) => (
    <motion.tr
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        className="group hover:bg-slate-50 transition-colors border-b border-slate-100 last:border-0"
    >
        <td className="py-5 px-4 text-center hidden sm:table-cell">
            <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500" />
        </td>
        <td className="py-5 px-4">
            <div className="flex items-center gap-4">
                <div className="w-12 h-16 bg-slate-100 rounded-lg overflow-hidden flex items-center justify-center border border-slate-200 shrink-0">
                    {product.images && product.images.length > 0 ? (
                        <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                    ) : (
                        <Tag size={20} className="text-slate-400" />
                    )}
                </div>
                <div>
                    <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors uppercase tracking-tight">{product.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{product._id.slice(-6)}</p>
                </div>
            </div>
        </td>
        <td className="py-5 px-4 hidden md:table-cell">
            <div className="flex flex-col gap-1">
                <span className="text-xs font-bold text-slate-700 flex items-center gap-1 uppercase tracking-tighter">
                    <Layers size={12} className="text-slate-400" /> {product.category}
                </span>
                {product.age && (
                    <span className="text-[10px] font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-md w-fit">
                        {product.age}
                    </span>
                )}
            </div>
        </td>
        <td className="py-5 px-4 font-bold text-slate-900">
            Rs. {product.price.toLocaleString()}
        </td>
        <td className="py-5 px-4 hidden sm:table-cell">
            <div className="flex flex-col">
                <span className={`text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full w-fit mb-1 ${product.stock > 10 ? 'bg-emerald-100 text-emerald-700' :
                        product.stock > 0 ? 'bg-amber-100 text-amber-700' : 'bg-rose-100 text-rose-700'
                    }`}>
                    {product.stock > 10 ? 'In Stock' : product.stock > 0 ? 'Low Stock' : 'Out of Stock'}
                </span>
                <span className="text-xs text-slate-500">{product.stock} units</span>
            </div>
        </td>
        <td className="py-5 px-4 text-right">
            <div className="flex items-center justify-end gap-1 md:gap-2">
                <button 
                    onClick={() => onEdit(product)}
                    className="p-2 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-all" title="Edit">
                    <Edit3 size={18} />
                </button>
                <button 
                    onClick={() => onDelete(product._id || product.id)}
                    className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all md:block hidden" title="Delete">
                    <Trash2 size={18} />
                </button>
                <button className="p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-all">
                    <MoreVertical size={18} />
                </button>
            </div>
        </td>
    </motion.tr>
);

// Helper function to compress images before upload to prevent HTTP 413
const compressImage = (file, maxWidth = 1600, quality = 0.8) => {
    return new Promise((resolve) => {
        if (!file.type.startsWith('image/')) {
            return resolve(file);
        }
        const reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = (event) => {
            const img = new Image();
            img.src = event.target.result;
            img.onload = () => {
                let width = img.width;
                let height = img.height;

                if (width > maxWidth) {
                    height = Math.round((height * maxWidth) / width);
                    width = maxWidth;
                }

                const canvas = document.createElement('canvas');
                canvas.width = width;
                canvas.height = height;
                const ctx = canvas.getContext('2d');
                ctx.drawImage(img, 0, 0, width, height);

                canvas.toBlob((blob) => {
                    if (!blob) {
                        return resolve(file);
                    }
                    const compressedFile = new File([blob], file.name.replace(/\.[^/.]+$/, ".webp"), {
                        type: 'image/webp',
                        lastModified: Date.now()
                    });
                    resolve(compressedFile);
                }, 'image/webp', quality);
            };
            img.onerror = () => resolve(file);
        };
        reader.onerror = () => resolve(file);
    });
};

const AddProductModal = ({ isOpen, onClose, onAdd, onEdit, productToEdit }) => {
    const [formData, setFormData] = useState({
        name: '',
        category: 'Boys',
        age: '2-4 Years',
        collection: 'New Arrivals',
        price: '',
        stock: '',
        description: ''
    });

    React.useEffect(() => {
        if (productToEdit) {
            setFormData({
                name: productToEdit.name || '',
                category: productToEdit.category || 'Boys',
                age: productToEdit.age || '2-4 Years',
                collection: productToEdit.collection || 'New Arrivals',
                price: productToEdit.price || '',
                stock: productToEdit.stock || '',
                description: productToEdit.description || ''
            });
        } else {
            setFormData({ name: '', category: 'Boys', age: '2-4 Years', collection: 'New Arrivals', price: '', stock: '', description: '' });
        }
    }, [productToEdit]);
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(false);

    const handleImageChange = (e) => {
        if (e.target.files) {
            const selectedFiles = Array.from(e.target.files);
            setImages(selectedFiles);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        const data = new FormData();
        data.append('name', formData.name);
        data.append('category', formData.category);
        data.append('age', formData.age);
        data.append('collection', formData.collection);
        data.append('price', formData.price);
        data.append('stock', formData.stock);
        data.append('description', formData.description);
        
        // Compress images before appending to FormData
        const compressedImages = await Promise.all(
            images.map(img => compressImage(img))
        );
        
        compressedImages.forEach(img => {
            data.append('images', img);
        });

        const token = localStorage.getItem('adminToken');
        try {
            const url = productToEdit 
                ? `https://reviews.cliffhangerthejeans.com/api/products/${productToEdit._id}`
                : 'https://reviews.cliffhangerthejeans.com/api/products';
            const method = productToEdit ? 'PUT' : 'POST';

            const res = await fetch(url, {
                method,
                headers: { 'Authorization': `Bearer ${token}` },
                body: data
            });
            const result = await res.json();
            if (result.success) {
                if (productToEdit) {
                    onEdit(result.data);
                } else {
                    onAdd(result.data);
                }
                setFormData({ name: '', category: 'Boys', age: '2-4 Years', collection: 'New Arrivals', price: '', stock: '', description: '' });
                setImages([]);
            } else {
                alert('Failed: ' + result.error);
            }
        } catch (error) {
            alert(`Error ${productToEdit ? 'updating' : 'adding'} product`);
        }
        setLoading(false);
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="absolute inset-0 bg-slate-950/40 backdrop-blur-sm"
                    />
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.95, y: 20 }}
                        className="relative bg-white w-full max-w-2xl rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
                    >
                        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
                            <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight">
                                {productToEdit ? 'Edit Product' : 'Add New Product'}
                            </h2>
                            <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
                                <X size={20} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-8 space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Product Name</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. Classic Denim"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Category</label>
                                    <select
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                    >
                                        <option value="Men">Men</option>
                                        <option value="Women">Women</option>
                                        <option value="Kids">Kids</option>
                                        <option value="Boys">Boys</option>
                                        <option value="Girls">Girls</option>
                                        <option value="Accessories">Accessories</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <div className="flex items-center justify-between">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-400">Age / Age Group</label>
                                        <span className="text-[10px] text-slate-400">e.g. 3, 2-4, 5-7 Years</span>
                                    </div>
                                    <input
                                        type="text"
                                        list="age-suggestions"
                                        placeholder="Enter age (e.g. 3, 4, 6 or 2-4 Years)"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={formData.age}
                                        onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                                    />
                                    <datalist id="age-suggestions">
                                        <option value="2-4 Years" />
                                        <option value="3 Years" />
                                        <option value="4 Years" />
                                        <option value="5-7 Years" />
                                        <option value="6 Years" />
                                        <option value="8-10 Years" />
                                        <option value="9 Years" />
                                        <option value="11-14 Years" />
                                        <option value="Adults" />
                                    </datalist>
                                    <div className="flex flex-wrap gap-1.5 pt-1">
                                        {['2-4 Years', '5-7 Years', '8-10 Years', '11-14 Years'].map((preset) => (
                                            <button
                                                key={preset}
                                                type="button"
                                                onClick={() => setFormData({ ...formData, age: preset })}
                                                className={`text-[10px] font-bold px-2 py-1 rounded-lg border transition-all ${
                                                    formData.age === preset 
                                                        ? 'bg-indigo-600 text-white border-indigo-600' 
                                                        : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                                                }`}
                                            >
                                                {preset}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Collection</label>
                                    <select
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={formData.collection}
                                        onChange={(e) => setFormData({ ...formData, collection: e.target.value })}
                                    >
                                        <option value="New Arrivals">New Arrivals</option>
                                        <option value="Sales">Sales</option>
                                        <option value="Customer Favorites">Customer Favorites</option>
                                        <option value="Summer Collection">Summer Collection</option>
                                        <option value="Winter Collection">Winter Collection</option>
                                        <option value="Everyday Essentials">Everyday Essentials</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Price (PKR)</label>
                                    <input
                                        required
                                        type="number"
                                        step="0.01"
                                        placeholder="0.00"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={formData.price}
                                        onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                                    />
                                </div>
                                <div className="space-y-2 md:col-span-2">
                                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Inventory Level</label>
                                    <input
                                        required
                                        type="number"
                                        placeholder="Quantity in stock"
                                        className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
                                        value={formData.stock}
                                        onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Description</label>
                                <textarea
                                    rows="3"
                                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 outline-none transition-all resize-none"
                                    placeholder="Product details..."
                                    value={formData.description}
                                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                ></textarea>
                            </div>

                            <div className="space-y-4">
                                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Product Images (Select 1 or 2 Images)</label>
                                <label className="border-2 border-dashed border-slate-200 rounded-3xl p-8 flex flex-col items-center justify-center text-slate-400 hover:border-indigo-500 hover:bg-slate-50 transition-all cursor-pointer group">
                                    <Upload size={32} className="mb-2 group-hover:text-indigo-600 transition-colors" />
                                    <p className="text-sm font-bold group-hover:text-slate-600">
                                        {images.length > 0 
                                            ? `${images.length} image(s) selected: ${images.map(f => f.name).join(', ')}` 
                                            : 'Click to upload images (Hold Ctrl/Cmd to select 2 images)'}
                                    </p>
                                    <p className="text-[10px] uppercase font-bold mt-1">PNG, JPG up to 10MB each</p>
                                    <input 
                                        type="file" 
                                        className="hidden" 
                                        accept="image/*" 
                                        multiple 
                                        onChange={handleImageChange} 
                                    />
                                </label>
                            </div>
                        </form>

                        <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex gap-3">
                            <button
                                onClick={onClose}
                                className="flex-1 px-6 py-3 border border-slate-200 rounded-2xl font-bold text-slate-600 hover:bg-white transition-all"
                            >
                                Cancel
                            </button>
                            <button
                                type="button"
                                disabled={loading}
                                onClick={handleSubmit}
                                className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-2xl font-bold shadow-lg shadow-indigo-500/20 hover:bg-indigo-700 transition-all transform active:scale-95 disabled:opacity-50 flex justify-center items-center gap-2"
                            >
                                {loading && <Loader2 size={16} className="animate-spin" />}
                                {loading ? 'Saving...' : (productToEdit ? 'Save Changes' : 'Create Product')}
                            </button>
                        </div>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

const Products = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [productToEdit, setProductToEdit] = useState(null);
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    React.useEffect(() => {
        const fetchProducts = async () => {
            try {
                const res = await fetch('https://reviews.cliffhangerthejeans.com/api/products');
                const data = await res.json();
                if (data.success) {
                    setProducts(data.data);
                }
            } catch (err) {
                console.error("Failed to fetch products");
            }
            setLoading(false);
        };
        fetchProducts();
    }, []);

    const handleAddProduct = (newProduct) => {
        setProducts([newProduct, ...products]);
        setIsModalOpen(false);
    };

    const handleEditProductSubmit = (updatedProduct) => {
        setProducts(products.map(p => p._id === updatedProduct._id ? updatedProduct : p));
        setIsModalOpen(false);
        setProductToEdit(null);
    };

    const handleEditClick = (product) => {
        setProductToEdit(product);
        setIsModalOpen(true);
    };

    const handleDeleteClick = async (id) => {
        if (!id) {
            alert('Product ID not found!');
            return;
        }
        if (!window.confirm("Are you sure you want to delete this product?")) return;
        const token = localStorage.getItem('adminToken');
        if (!token) {
            alert('Admin session expired or token missing. Please log in again.');
            return;
        }
        try {
            const res = await fetch(`https://reviews.cliffhangerthejeans.com/api/products/${id}`, {
                method: 'DELETE',
                headers: { 
                    'Authorization': token.startsWith('Bearer ') ? token : `Bearer ${token}` 
                }
            });
            const result = await res.json();
            if (res.ok && result.success) {
                setProducts(products.filter(p => (p._id || p.id) !== id));
            } else {
                alert('Failed to delete product: ' + (result.message || result.error || 'Unauthorized access'));
            }
        } catch (error) {
            alert('Error deleting product');
        }
    };

    return (
        <div className="space-y-8 max-w-7xl mx-auto pb-10 overflow-x-hidden">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tight">Products</h1>
                    <p className="text-slate-500 mt-1">Manage your catalog and inventory levels.</p>
                </div>
                <button
                    onClick={() => {
                        setProductToEdit(null);
                        setIsModalOpen(true);
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-indigo-500/20 transition-all transform hover:-translate-y-0.5 active:scale-95 self-start md:self-auto"
                >
                    <Plus size={20} />
                    Add New Product
                </button>
            </div>

            {/* Filters and Actions */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-3 md:p-4 flex flex-col md:flex-row gap-3 md:gap-4">
                <div className="flex-1 flex items-center bg-slate-50 px-4 py-3 rounded-2xl text-slate-500 border border-slate-200">
                    <Search size={18} />
                    <input
                        type="text"
                        placeholder="Search by SKU, name or type..."
                        className="bg-transparent border-none outline-none ml-3 text-sm w-full text-slate-900"
                    />
                </div>
                <div className="flex gap-2">
                    <button className="flex-1 md:flex-none px-5 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                        <Filter size={18} />
                        Filters
                    </button>
                    <button className="flex-1 md:flex-none px-5 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-2xl text-sm flex items-center justify-center gap-2 hover:bg-slate-50 transition-colors">
                        Export
                    </button>
                </div>
            </div>

            {/* Product Table */}
            <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead className="bg-slate-50/50">
                            <tr>
                                <th className="py-4 px-4 text-center w-12 border-b border-slate-100 hidden sm:table-cell">
                                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600" />
                                </th>
                                <th className="py-4 px-4 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">Product</th>
                                <th className="py-4 px-4 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 hidden md:table-cell">Category</th>
                                <th className="py-4 px-4 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100">
                                    <div className="flex items-center gap-1">Price <ArrowUpDown size={12} /> </div>
                                </th>
                                <th className="py-4 px-4 text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 hidden sm:table-cell">Status</th>
                                <th className="py-4 px-4 text-right text-xs font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 w-24 md:w-32">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {loading ? (
                                <tr>
                                    <td colSpan="6" className="py-10 text-center text-slate-500 font-medium">Loading products...</td>
                                </tr>
                            ) : (
                                products.map((product, i) => (
                                    <ProductRow 
                                        key={i} 
                                        product={product} 
                                        index={i} 
                                        onEdit={handleEditClick}
                                        onDelete={handleDeleteClick}
                                    />
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination Shell */}
                <div className="p-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-sm text-slate-500 font-medium">Showing {products.length} of 124 products</p>
                    <div className="flex gap-2">
                        <button className="px-3 py-2 md:px-4 bg-white border border-slate-200 text-slate-400 rounded-xl text-xs md:text-sm font-bold cursor-not-allowed">Prev</button>
                        <button className="px-3 py-2 md:px-4 bg-slate-900 text-white rounded-xl text-xs md:text-sm font-bold shadow-lg">1</button>
                        <button className="px-3 py-2 md:px-4 bg-white border border-slate-200 text-slate-900 rounded-xl text-xs md:text-sm font-bold hover:bg-slate-50 transition-colors">2</button>
                        <button className="px-3 py-2 md:px-4 bg-white border border-slate-200 text-slate-900 rounded-xl text-xs md:text-sm font-bold hover:bg-slate-50 transition-colors">Next</button>
                    </div>
                </div>
            </div>

            <AddProductModal
                isOpen={isModalOpen}
                onClose={() => {
                    setIsModalOpen(false);
                    setProductToEdit(null);
                }}
                onAdd={handleAddProduct}
                onEdit={handleEditProductSubmit}
                productToEdit={productToEdit}
            />
        </div>
    );
};

export default Products;
