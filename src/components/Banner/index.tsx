import * as React from 'react';

import { Card, CardContent } from '@/components/ui/card';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import IMG1 from './image/1.webp';
import IMG2 from './image/2.png';
import IMG3 from './image/3.jpg';
import IMG4 from './image/4.webp';
import Image from 'next/image';

export function Banner() {
  const bannerImages = [IMG1, IMG2, IMG3, IMG4];
  return (
    <Carousel className="w-full ">
      <CarouselContent>
        {bannerImages.map((image, index) => (
          <CarouselItem key={index}>
            <div className="p-1">
              <Card>
                <CardContent className="h-[400px] w-full flex items-center justify-center p-6">
                  <Image src={image} alt="Banner" className="object-cover" />
                </CardContent>
              </Card>
            </div>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselPrevious />
      <CarouselNext />
    </Carousel>
  );
}
