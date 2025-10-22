'use client';

import { useSearchParams } from 'next/navigation';
import { DATA } from '../mock/product';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

function CatalogList() {
  const id = useSearchParams();
  const data = DATA[0];
  return (
    <div className=" flex justify-center items-center flex-wrap gap-4">
      {data.images.map((item, index) => {
        console.log(item.image);
        return (
          <Card key={index}>
            <CardContent className="relative w-2xs aspect-square">
              <Image
                src={item.image}
                fill
                alt={data.name}
                className="object-cover"
              />
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export default CatalogList;
