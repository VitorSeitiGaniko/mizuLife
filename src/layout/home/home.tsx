import { Banner } from './components/banner';
import { Benefit } from './components/benefit';
import { Hydrogen } from './components/hydrogen';
import { Local } from './components/local';
import { Process } from './components/process';
import { Quality } from './components/quality';
import { Testimonial } from './components/testimonial';
import { Water } from './components/water';

function Home() {
  return (
    <div>
      <Banner />
      <Water />
      <Hydrogen />
      <Benefit />
      <Process />
      <Quality />
      <Local />
      <Testimonial />
    </div>
  );
}

export { Home };
