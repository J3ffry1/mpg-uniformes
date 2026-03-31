import { useState, useEffect } from 'react';
import { Product } from '../types';

const defaultProducts: Product[] = [
  {
    id: 'p1',
    name: 'Camisa Polo',
    price: 15.00,
    imageUrl: 'https://images.unsplash.com/photo-1620799140188-3b2a02fd9a77?auto=format&fit=crop&q=80&w=400',
    sizes: ['4', '6', '8', '10', '12', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'p2',
    name: 'Camisa Normal',
    price: 12.00,
    imageUrl: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=400',
    sizes: ['4', '6', '8', '10', '12', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'p3',
    name: 'Calentador',
    price: 20.00,
    imageUrl: 'https://images.unsplash.com/photo-1517009477028-ebfe800045eb?auto=format&fit=crop&q=80&w=400',
    sizes: ['4', '6', '8', '10', '12', 'S', 'M', 'L', 'XL']
  },
  {
    id: 'p4',
    name: 'Buso',
    price: 18.00,
    imageUrl: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=400',
    sizes: ['4', '6', '8', '10', '12', 'S', 'M', 'L', 'XL']
  }
];

export const useProducts = () => {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('mpg_products');
    if (stored) {
      setProducts(JSON.parse(stored));
    } else {
      setProducts(defaultProducts);
      localStorage.setItem('mpg_products', JSON.stringify(defaultProducts));
    }
  }, []);

  const saveProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    localStorage.setItem('mpg_products', JSON.stringify(newProducts));
  };

  const addProduct = (product: Product) => {
    const newProducts = [...products, product];
    saveProducts(newProducts);
  };

  const updateProduct = (product: Product) => {
    const newProducts = products.map(p => p.id === product.id ? product : p);
    saveProducts(newProducts);
  };

  const deleteProduct = (id: string) => {
    const newProducts = products.filter(p => p.id !== id);
    saveProducts(newProducts);
  };

  return { products, addProduct, updateProduct, deleteProduct };
};
