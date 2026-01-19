import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ModalProvider } from './context/ModalContext';
import LeadModal from './components/LeadModal';
import Layout from './components/Layout';
import Home from './pages/Home';
import Blog from './pages/Blog';
import BlogPost from './pages/BlogPost';
import ServiceDetail from './pages/ServiceDetail';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Legal from './pages/Legal';

function App() {
  return (
    <ModalProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="blog" element={<Blog />} />
            <Route path="blog/:slug" element={<BlogPost />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="work/:slug" element={<CaseStudyDetail />} />
            <Route path="privacy" element={<Legal />} />
            <Route path="terms" element={<Legal />} />
          </Route>
        </Routes>
      </BrowserRouter>
      <LeadModal />
    </ModalProvider>
  );
}

export default App;
