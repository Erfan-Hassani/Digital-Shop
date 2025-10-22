'use client';
import React, { useEffect, useState } from 'react';

import ProductItem from './ProductItem';
import { DATA } from '../mock/product';
import { getProductsApi } from '../services';
import { ProductsWithImages } from '@/app/types';

function ProductsList() {
  // const products : ProductsWithImages[] = await getProducts()
  const [products, setProducts] = useState<ProductsWithImages[]>([]);
  const getProductsData = async () => {
    const data = await getProductsApi();
    setProducts(data);
  };
  useEffect(() => {
    getProductsData();
  }, []);

  return (
    <div className=" w-full grid grid-cols-4 gap-4 bg  ">
      {products.map((product) => {
        return <ProductItem key={product.id} product={product} />;
      })}
    </div>
  );
}

export default ProductsList;
