import { Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import { pages } from './data/pages';
import About from './pages/About';
import Contact from './pages/Contact';
import ContentPage from './pages/ContentPage';
import Home from './pages/Home';
import LevelTest from './pages/LevelTest';
import NotFound from './pages/NotFound';
import References from './pages/References';
import WhyUs from './pages/WhyUs';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="hakkimizda" element={<About />} />
        <Route path="neden-biz" element={<WhyUs />} />
        <Route path="referanslar" element={<References />} />
        <Route path="iletisim" element={<Contact />} />
        <Route path="seviye-belirleme-testi" element={<LevelTest />} />
        {/* Exam pages (yds, ielts, ...) and English-course pages share one template */}
        {Object.keys(pages).map((slug) => (
          <Route key={slug} path={slug} element={<ContentPage slug={slug} />} />
        ))}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
