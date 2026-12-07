import Navbar from '@/components/Navbar';
import ThankYou from '@/components/ThankYou';

export const metadata = {
  title: 'Thank you',
  robots: { index: false, follow: false },
};

export default function ThankYouPage() {
  return (
    <>
      <Navbar action={false} />
      <ThankYou />
    </>
  );
}
