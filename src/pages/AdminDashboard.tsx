import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useProducts } from '../hooks/useProducts';
import { Product } from '../types';
import { Edit2, Trash2, Plus, LogOut } from 'lucide-react';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    imageUrl: '',
    sizes: '4, 6, 8, 10, 12, S, M, L, XL'
  });

  useEffect(() => {
    const isAuth = localStorage.getItem('mpg_admin_auth');
    if (!isAuth) {
      navigate('/admin');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('mpg_admin_auth');
    navigate('/admin');
  };

  const openModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        price: product.price.toString(),
        imageUrl: product.imageUrl,
        sizes: product.sizes.join(', ')
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        price: '',
        imageUrl: '',
        sizes: '4, 6, 8, 10, 12, S, M, L, XL'
      });
    }
    setIsModalOpen(true);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const sizesArray = formData.sizes.split(',').map(s => s.trim()).filter(s => s !== '');
    
    if (editingProduct) {
      updateProduct({
        ...editingProduct,
        name: formData.name,
        price: parseFloat(formData.price),
        imageUrl: formData.imageUrl,
        sizes: sizesArray
      });
    } else {
      addProduct({
        id: `p${Date.now()}`,
        name: formData.name,
        price: parseFloat(formData.price),
        imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=400',
        sizes: sizesArray
      });
    }
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar este producto?')) {
      deleteProduct(id);
    }
  };

  return (
    <div>
      <div className="admin-header">
        <h2 className="page-title" style={{ marginBottom: 0 }}>Gestión de Productos</h2>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button className="btn btn-primary" onClick={() => openModal()} style={{ width: 'auto' }}>
            <Plus size={20} />
            Nuevo Producto
          </button>
          <button className="btn" onClick={handleLogout} style={{ border: '1px solid var(--border-color)' }}>
            <LogOut size={20} />
            Salir
          </button>
        </div>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Imagen</th>
              <th>Nombre</th>
              <th>Precio</th>
              <th>Tallas</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {products.map(product => (
              <tr key={product.id}>
                <td>
                  <img src={product.imageUrl} alt={product.name} style={{ width: '50px', height: '50px', objectFit: 'cover', borderRadius: '4px' }} />
                </td>
                <td style={{ fontWeight: 500 }}>{product.name}</td>
                <td style={{ color: 'var(--primary)', fontWeight: 600 }}>${product.price.toFixed(2)}</td>
                <td style={{ fontSize: '0.875rem' }}>{product.sizes.join(', ')}</td>
                <td>
                  <div className="action-btns">
                    <button className="btn-icon btn-icon-edit" onClick={() => openModal(product)} title="Editar">
                      <Edit2 size={18} />
                    </button>
                    <button className="btn-icon btn-icon-delete" onClick={() => handleDelete(product.id)} title="Eliminar">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {products.length === 0 && (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No hay productos registrados. Haz clic en "Nuevo Producto" para empezar.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingProduct ? 'Editar Producto' : 'Nuevo Producto'}</h3>
              <button className="btn-close" onClick={() => setIsModalOpen(false)}>&times;</button>
            </div>
            
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label htmlFor="name">Nombre del Producto</label>
                <input
                  type="text"
                  id="name"
                  className="form-input"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="price">Precio (USD)</label>
                <input
                  type="number"
                  id="price"
                  step="0.01"
                  min="0"
                  className="form-input"
                  value={formData.price}
                  onChange={e => setFormData({ ...formData, price: e.target.value })}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="sizes">Tallas (separadas por coma)</label>
                <input
                  type="text"
                  id="sizes"
                  className="form-input"
                  value={formData.sizes}
                  onChange={e => setFormData({ ...formData, sizes: e.target.value })}
                  placeholder="ej: 4, 6, 8, S, M, L"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="imageFile">Imagen del Producto (Archivo)</label>
                <input
                  type="file"
                  id="imageFile"
                  accept="image/*"
                  className="form-input"
                  onChange={handleImageUpload}
                  style={{ padding: '0.5rem' }}
                />
                
                {formData.imageUrl && (
                  <div style={{ marginTop: '1rem', textAlign: 'center', backgroundColor: '#f8fafc', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px dashed var(--border-color)' }}>
                    <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>Vista previa de la imagen:</p>
                    <img 
                      src={formData.imageUrl} 
                      alt="Vista previa" 
                      style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '4px', objectFit: 'contain' }} 
                    />
                  </div>
                )}
              </div>

              <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
                <button type="button" className="btn" onClick={() => setIsModalOpen(false)} style={{ backgroundColor: '#f3f4f6' }}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  {editingProduct ? 'Guardar Cambios' : 'Crear Producto'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
