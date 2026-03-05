import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { Home } from './pages/Home';
import { FindExpert } from './pages/FindExpert';
import { AddPsych } from './pages/AddPsych';
import { Blog } from './pages/Blog';
import { ADHDFun } from './pages/ADHDFun';
import { WhatsNew } from './pages/WhatsNew';
import { Community } from './pages/Community';
import { About } from './pages/About';
import { Contact } from './pages/Contact';
import { Privacy } from './pages/Privacy';
import RouteWithLayout from './components/RouteWithLayout';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<RouteWithLayout Component={Home} />} />
          <Route path="/find-expert" element={<RouteWithLayout Component={FindExpert} />} />
          <Route path="/add-psych" element={<RouteWithLayout Component={AddPsych} />} />
          <Route path="/blog" element={<RouteWithLayout Component={Blog} />} />
          <Route path="/adhd-fun" element={<RouteWithLayout Component={ADHDFun} />} />
          <Route path="/whats-new" element={<RouteWithLayout Component={WhatsNew} />} />
          <Route path="/community" element={<RouteWithLayout Component={Community} />} />
          <Route path="/about" element={<RouteWithLayout Component={About} />} />
          <Route path="/contact" element={<RouteWithLayout Component={Contact} />} />
          <Route path="/privacy" element={<RouteWithLayout Component={Privacy} />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
