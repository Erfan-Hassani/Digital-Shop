import React from 'react';
import ProductTable from '../components/ProductsTable';
import { getProducts } from '../services';

async function PoroductTableView() {
  const products = await getProducts();
  return (
    <div>
      <ProductTable products={products} />
    </div>
  );
}

export default PoroductTableView;
