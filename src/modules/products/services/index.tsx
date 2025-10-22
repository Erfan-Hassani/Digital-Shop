import { ProductsWithImages } from '@/app/types';
import { prisma } from '@/lib/prisma';
import { url } from 'inspector';

export const getProducts = async () => {
  const result = await prisma.product.findMany({ include: { images: true } });
  return result;
};

export const getProductsApi = async () => {
  const result = await fetch('/api/product');
  const { data } = await result.json();
  return data;
};

export const getProductById = async (id: string) => {
  const result = await prisma.product.findUnique({
    where: { id },
    include: { images: true },
  });
  return result;
};
