import { MonitorSmartphoneIcon } from 'lucide-react';
import React from 'react';
import { Button } from './ui/button';
import Link from 'next/link';

function Welcome() {
  return (
    <div className="flex flex-col items-center gap-4 mt-4 w-full">
      <div className="flex justify-center items-center gap-2">
        <span>
          <MonitorSmartphoneIcon className="text-red-500 w-6 h-6" />
        </span>
        <h1 className="text-2xl font-bold">WELCOME</h1>
      </div>

      <Button asChild className="flex items-center justify-center">
        <Link href={'/products'}>go to product</Link>
      </Button>
    </div>
  );
}

export default Welcome;
