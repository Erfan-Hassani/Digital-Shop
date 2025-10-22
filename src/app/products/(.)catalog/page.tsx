import CatalogList from '@/modules/products/components/CatalogList';
import CatalogSelector from '@/modules/products/components/CatalogSelector';
import React from 'react';

function page() {
  return (
    <div>
      <CatalogList />
      <CatalogSelector />
    </div>
  );
}

export default page;
