import { Banner } from '@/components/Banner';
import Welcome from '@/components/Welcome';

export default function Home() {
  return (
    <div className="w-9/12 mx-auto px-4">
      <Banner />
      <Welcome />
    </div>
  );
}
