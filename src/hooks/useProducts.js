// src/hooks/useProducts.js

import { useState, useEffect, useCallback } from 'react';
import { getAllProducts } from '../services/productService';

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchProducts = useCallback(async (signal) => {
    setIsLoading(true);
    setError(null);

    try {
      const result = await getAllProducts(signal);

      if (result.isSuccess) {
        setProducts(result.value ?? []);
      } else {
        setError(
          result.errors?.join(', ') ||
          'Erro ao carregar produtos.'
        );
      }
    } catch (err) {
      if (
        err.name === 'AbortError' ||
        err.code === 'ERR_CANCELED'
      ) {
        return;
      }

      const message =
        err.response?.data?.errors?.join(', ') ||
        err.message ||
        'Não foi possível conectar à API.';

      setError(message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    fetchProducts(controller.signal);

    return () => controller.abort();
  }, [fetchProducts]);

  const refetch = useCallback(() => {
    const controller = new AbortController();

    fetchProducts(controller.signal);

    return () => controller.abort();
  }, [fetchProducts]);

  return {
    products,
    loading: isLoading,
    error,
    refetch,
  };
}