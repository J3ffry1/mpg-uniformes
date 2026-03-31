import { useCart } from '../context/CartContext';
import { Trash2, Minus, Plus, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONFIG } from '../config';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) return;

    let message = `Hola MPG Uniformes, me gustaría realizar el siguiente pedido:\n\n`;
    
    cart.forEach(item => {
      message += `- ${item.quantity}x ${item.product.name} (Talla: ${item.size}) - $${(item.product.price * item.quantity).toFixed(2)}\n`;
    });
    
    message += `\n*TOTAL: $${cartTotal.toFixed(2)} USD*\n\n`;
    message += `Adjunto la captura del pago realizado a su cuenta.\nEspero su confirmación. Gracias!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${CONFIG.ADMIN_PHONE}?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '4rem 0' }}>
        <ShoppingCartIcon size={64} color="var(--border-color)" style={{ margin: '0 auto 1.5rem auto' }} />
        <h2 className="page-title">Tu carrito está vacío</h2>
        <p style={{ marginBottom: '2rem', color: 'var(--text-muted)' }}>Agrega algunos uniformes para continuar.</p>
        <Link to="/" className="btn btn-primary" style={{ display: 'inline-flex', width: 'auto' }}>
          Volver a la tienda
        </Link>
      </div>
    );
  }

  return (
    <div>
      <h2 className="page-title">Tu Carrito</h2>
      <div className="cart-layout">
        <div className="cart-items">
          {cart.map(item => (
            <div key={`${item.product.id}-${item.size}`} className="cart-item">
              <img src={item.product.imageUrl} alt={item.product.name} className="cart-item-img" />
              <div className="cart-item-details">
                <h4 className="cart-item-title">{item.product.name}</h4>
                <p className="cart-item-meta">Talla: {item.size}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.5rem' }}>
                  <p className="cart-item-price">${item.product.price.toFixed(2)}</p>
                  <div className="cart-item-actions">
                    <div className="quantity-controls">
                      <button className="qty-btn" onClick={() => updateQuantity(item.product.id, item.size, item.quantity - 1)}>
                        <Minus size={16} />
                      </button>
                      <span style={{ minWidth: '20px', textAlign: 'center', fontSize: '0.875rem' }}>{item.quantity}</span>
                      <button className="qty-btn" onClick={() => updateQuantity(item.product.id, item.size, item.quantity + 1)}>
                        <Plus size={16} />
                      </button>
                    </div>
                    <button className="remove-btn" onClick={() => removeFromCart(item.product.id, item.size)} aria-label="Eliminar">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="checkout-panel">
          <h3 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Resumen de pedido</h3>
          
          <div className="checkout-summary">
            <div className="summary-row">
              <span>Subtotal ({cart.reduce((a, b) => a + b.quantity, 0)} items)</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="summary-total">
              <span>Total a pagar</span>
              <span style={{ color: 'var(--primary)' }}>${cartTotal.toFixed(2)} USD</span>
            </div>
          </div>

          <div className="bank-details">
            <h4>Información de Pago</h4>
            <p><strong>Banco:</strong> {CONFIG.BANK_NAME}</p>
            <p><strong>Tipo:</strong> {CONFIG.BANK_TYPE}</p>
            <p><strong>Cuenta:</strong> {CONFIG.BANK_ACCOUNT}</p>
            <p><strong>Titular:</strong> {CONFIG.BANK_OWNER}</p>
          </div>

          <button className="btn btn-success" onClick={handleCheckout} style={{ width: '100%' }}>
            <MessageCircle size={20} />
            Confirmar por WhatsApp
          </button>
          
          <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', textAlign: 'center', marginTop: '1rem' }}>
            Serás redirigido a WhatsApp para enviar el detalle de tu pedido y la foto del comprobante de transferencia.
          </p>
        </div>
      </div>
    </div>
  );
};

// Helper component just for empty state
import { ShoppingCart as ShoppingCartIcon } from 'lucide-react';

export default CartPage;
