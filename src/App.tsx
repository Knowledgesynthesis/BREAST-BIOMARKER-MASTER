import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useThemeStore } from './store/useThemeStore';
import Layout from './components/Layout';
import Home from './pages/Home';
import Settings from './pages/Settings';
import Normal from './pages/modules/Normal';
import Benign from './pages/modules/Benign';
import Atypical from './pages/modules/Atypical';
import InSitu from './pages/modules/InSitu';
import Invasive from './pages/modules/Invasive';
import Biomarkers from './pages/modules/Biomarkers';
import Calcifications from './pages/modules/Calcifications';
import Margins from './pages/modules/Margins';
import IHC from './pages/modules/IHC';
import Pitfalls from './pages/modules/Pitfalls';
import Cases from './pages/modules/Cases';
import Assessment from './pages/Assessment';

function App() {
  const theme = useThemeStore((state) => state.theme);

  useEffect(() => {
    // Apply initial theme
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="normal" element={<Normal />} />
          <Route path="benign" element={<Benign />} />
          <Route path="atypical" element={<Atypical />} />
          <Route path="insitu" element={<InSitu />} />
          <Route path="invasive" element={<Invasive />} />
          <Route path="biomarkers" element={<Biomarkers />} />
          <Route path="calcifications" element={<Calcifications />} />
          <Route path="margins" element={<Margins />} />
          <Route path="ihc" element={<IHC />} />
          <Route path="pitfalls" element={<Pitfalls />} />
          <Route path="cases" element={<Cases />} />
          <Route path="assessment" element={<Assessment />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
