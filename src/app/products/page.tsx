import ProductsListView from '@/modules/products/view/ProductsListView';
import React from 'react';

import { prisma } from '@/lib/prisma';
import { Product } from '@/generated/prisma';
import dynamic from 'next/dynamic';

// const LazyData = dynamic(()=>import('../../modules/products/view/ProductsListView') , {
//     loading: () => <p>Loading...</p>,
//   })

function page() {
  //  const products :Product[]= await prisma.product.findMany()

  return (
    <div className="w-9/12">
      <ProductsListView />
      {/* <LazyData/> */}
    </div>
  );
}

export default page;
