import { Button } from '@/components/ui/button';
import CatalogList from '@/modules/products/components/CatalogList';
import Link from 'next/link';
import React from 'react';

function page() {
  return (
    <div className=" flex flex-col items-center">
      <CatalogList />
      <Button asChild className=" mx-auto my-5">
        <Link href={'/products'}>Back To Products</Link>
      </Button>
    </div>
  );
}

export default page;
