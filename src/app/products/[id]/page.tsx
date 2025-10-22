import ProductDetails from '@/modules/products/components/ProductDetails';
import { DATA } from '@/modules/products/mock/product';
import React from 'react';

async function page({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  return (
    <div className="w-full">
      <ProductDetails id={id} />
    </div>
  );
}

export default page;
