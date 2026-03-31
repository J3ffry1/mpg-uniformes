import { useProducts } from '../hooks/useProducts';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const { products } = useProducts();

  return (
    <div>
      <h2 className="page-title">Catálogo Institucional</h2>
      <div className="products-grid">
        {products.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
        {products.length === 0 && (
          <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: 'var(--text-muted)' }}>
            No hay productos disponibles por el momento.
          </p>
        )}
      </div>
    </div>
  );
};

export default Home;
