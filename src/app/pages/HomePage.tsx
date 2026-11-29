import { Hero } from '../components/Hero';
import { Paths } from '../components/Paths';
import { Mission } from '../components/Mission';
import { Programs } from '../components/Programs';
import { Impact } from '../components/Impact';
import { CallToAction } from '../components/CallToAction';

export function HomePage() {
  return (
    <>
      <Hero />
      <Paths />
      <Mission />
      <Programs />
      <Impact />
      <CallToAction />
    </>
  );
}
