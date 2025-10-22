import React from 'react';
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Divide, GalleryThumbnails, Heart } from 'lucide-react';
import { ProductsWithImages } from '@/app/types';

function ProductItem({ product }: { product: ProductsWithImages }) {
  return (
    <Card className="  transform transition-transform duration-300 hover:scale-105">
      <CardHeader>
        <div className="relative w-full aspect-square">
          {product.images.length > 0 ? (
            <Image
              src={product.images[0].image}
              fill
              alt={product.name}
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gray-400">
              no images{' '}
            </div>
          )}
        </div>
      </CardHeader>
      <CardContent>
        <div>
          <h2 className="text-2xl font-bold">{product.name}</h2>
          <p className="text-gray-500">{product.category}</p>
          <div className="mt-4 flex justify-between items-center">
            <p>{product.price?.toFixed(2)} $</p>
            <div className="flex gap-2">
              <Heart />
              <Link href={`/products/catalog?id=${product.id}`}>
                <GalleryThumbnails />
              </Link>
            </div>
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button asChild className="w-full">
          <Link href={`/products/${product.id}`}>Product Detales</Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

export default ProductItem;
