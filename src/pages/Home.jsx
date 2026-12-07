import HeroBanner from '../components/home/HeroBanner';
import Clients from '../components/home/Clients';
import Upcomingevents from '../components/home/Upcomingevents';
import Transformation from '../components/home/Transformation';
import Intenship from '../components/home/Leadership';
import Scrollsection from '../components/home/Scrollsection';
import Leaders from '../components/home/Leaders';
import Courses from '../components/home/Courses';
import Getintouch from '../components/home/Getintouch';
import Industrialvisit from '../components/home/Industrialvisit'
export default function Home() {
  return (
    <>
      <HeroBanner />

      <Transformation />
      <Upcomingevents />
      <Scrollsection />
      {/* <Leaders /> */}
      {/* <Intenship /> */}
      <Industrialvisit />
      {/* <Clients /> */}
      <Getintouch />
    </>
  );
}
