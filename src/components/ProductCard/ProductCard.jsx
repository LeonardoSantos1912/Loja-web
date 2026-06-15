// src/components/ProductCard/ProductCard.jsx

import './ProductCard.css';
import { ShoppingCart, Package } from 'lucide-react';

const formatBRL = (value) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value || 0);

export default function ProductCard({ product }) {
  let imageUrl = null;

  try {
    if (product.imageUrls) {
      const parsed = JSON.parse(product.imageUrls);
      imageUrl = parsed?.[0];
    }
  } catch {
    imageUrl = null;
  }

  return (
    <article className="product-card">
      <div className="product-card-image">
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={product.name}
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        ) : (
          <Package size={48} />
        )}
      </div>

      <div className="product-card-content">
        <h3 className="product-card-title">
          {product.name}
        </h3>

        <span className="product-card-price">
          {formatBRL(product.price)}
        </span>

        <button className="product-card-button-buy">
          Comprar agora
        </button>

        <button className='product-card-button-add'>
          Adicionar ao carrinho
        </button>
      </div>
    </article>
  );
}