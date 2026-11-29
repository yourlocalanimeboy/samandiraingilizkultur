import { useOutletContext } from 'react-router-dom';
import AboutTeaser from '../components/home/AboutTeaser';
import ContactInfo from '../components/home/ContactInfo';
import Exams from '../components/home/Exams';
import Hero from '../components/home/Hero';
import Intro from '../components/home/Intro';
import Programs from '../components/home/Programs';
import ReferencesMarquee from '../components/home/ReferencesMarquee';
import Reviews from '../components/home/Reviews';
import WhyUsSlider from '../components/home/WhyUsSlider';
import { usePageMeta } from '../hooks/usePageMeta';

export default function Home() {
  const { ready } = useOutletContext();
  usePageMeta(
    'Anasayfa - Samandıra Dil Kursu',
    'Özel Samandıra İngiliz Kültür Yabancı Dil Kursu: genel İngilizce, sınav hazırlık (IELTS, TOEFL, YDS, Proficiency), çocuk grupları ve iş İngilizcesi. T.C. Milli Eğitim Bakanlığı onaylı.',
  );

  return (
    <>
      <Hero ready={ready} />
      <Intro />
      <Exams />
      <Reviews />
      <AboutTeaser />
      <ContactInfo />
      <Programs />
      <ReferencesMarquee />
      <WhyUsSlider />
    </>
  );
}
