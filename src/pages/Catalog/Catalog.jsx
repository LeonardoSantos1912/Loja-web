// src/pages/Catalog/Catalog.jsx

import './Catalog.css';

import { AlertCircle, Package, RefreshCw } from 'lucide-react';

import { useProducts } from '../../hooks/useProducts';
import ProductCard from '../../components/ProductCard/ProductCard';

export default function Catalog() {
  const products = [
  {
    id: 1,
    name: 'Notebook Dell',
    price: 3999.90,
    imageUrls: '["https://lojagoldentec.vteximg.com.br/arquivos/ids/155612-1000-1000/image-d9ccbcdf3431474189009d09ebf48f80.jpg?v=637607612218170000"]',
    isActive: true,
  },
  {
    id: 2,
    name: 'Mouse Gamer',
    price: 149.90,
    imageUrls: '["https://cf.shopee.com.br/file/br-11134207-7r98p-llp00ht75kbv82"]',
    isActive: true,
  },
  {
    id: 3,
    name: 'Teclado Mecânico',
    price: 299.90,
    imageUrls: '["https://images2.kabum.com.br/produtos/fotos/sync_mirakl/158012/xlarge/Teclado-Mec-nico-Gamer-Redragon-Mitra-Red-K551-Swiches-Outemu-Red-ABNT2-Led-Vermelho_1777053519.jpg"]',
    isActive: true,
  },
];

const loading = false;
const error = null;

  const activeProducts = products.filter(
    (product) => product.isActive
  );

  return (
    <main className="catalog-page">
      <header className="catalog-header">
        <h1>Catálogo de Produtos</h1>
        <p>
          Confira nossos produtos disponíveis.
        </p>
      </header>

      {loading ? (
        <div className="catalog-grid">
          {Array.from({ length: 8 }).map((_, index) => (
            <div
              key={index}
              className="catalog-skeleton"
            />
          ))}
        </div>
      ) : error ? (
        <div className="catalog-error">
          <AlertCircle size={40} />

          <h2>Erro ao carregar produtos</h2>

          <p>{error}</p>

          <button
            className="catalog-retry-button"
            onClick={refetch}
          >
            <RefreshCw size={16} />
            Tentar novamente
          </button>
        </div>
      ) : activeProducts.length === 0 ? (
        <div className="catalog-empty">
          <Package size={48} />

          <h2>Nenhum produto encontrado</h2>

          <p>
            Não existem produtos disponíveis
            no momento.
          </p>
        </div>
      ) : (
        <section className="catalog-grid">
          {activeProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}
        </section>
      )}
    </main>
  );
}