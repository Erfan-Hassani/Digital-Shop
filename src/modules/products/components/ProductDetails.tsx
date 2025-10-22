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
import Image from 'next/image';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { getProductById } from '../services';
import { ProductsWithImages } from '@/app/types';

async function ProductDetails({ id }: { id: string }) {
  console.log(id);
  const product = (await getProductById(id)) as ProductsWithImages;
  return (
    <Card className="max-w-6/12 mx-auto ">
      <CardHeader>
        <CardTitle className="font-bold text-2xl">{product.name}</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4">
        <div className="relative col-span-1 shadow ">
          {/* <Image
            src={product.images[0].image}
            fill
            alt={product.name}
            className=" object-cover"
          /> */}
        </div>
        <div className="col-span-1 flex flex-col justify-between gap-4">
          <div className="flex flex-col gap-2">
            <p className="font-bold">{product.price?.toFixed(2)} $</p>
            <p className="text-gray-500">quantity : {product.quantity}</p>
            <p className="text-gray-500">category : {product.category}</p>
          </div>

          <div className="flex flex-col gap-4">
            <Button>
              <ShoppingCart />
            </Button>
            <Button asChild variant="secondary">
              <Link href="/products">Back To Products</Link>
            </Button>
          </div>
        </div>
      </CardContent>
      {/* <CardFooter>
        <p>Card Footer</p>
      </CardFooter> */}
    </Card>
  );
}

export default ProductDetails;
