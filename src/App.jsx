import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

import Header from './Components/Header';
import Home from './Components/Homepage/Home';
import Footer from './Components/Footer';
import Support from './Components/Support.jsx';

// Extra pages
import Researchpage from './Components/Researchpage';
import TrainingandCertification from './Components/Training.jsx';
import RegularityInfo from './Components/RegularityInfo.jsx';
import AboutUs from './Components/AboutUs.jsx';
import Services from './Components/Services.jsx';
import IndustryInfo from './Components/IndustryInfo.jsx';

// Scroll to top component
import ScrollToTop from './Components/Features/ScrollToTop.jsx';

// 404 Not Found Page
function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center h-[70vh] text-center">
      <h1 className="text-6xl font-bold text-[#8DC63E]">404</h1>
      <p className="text-xl mt-4">Page Not Found</p>
      <a href="/" className="mt-4 text-[#8DC63E] underline">Go Back Home</a>
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop /> {/* <-- Add ScrollToTop here */}

      <div>
        {/* Top header */}
        <Header />

        {/* Page Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/research" element={<Researchpage />} />
          <Route path="/trainingandcertification" element={<TrainingandCertification />} />
          <Route path="/support" element={<Support />} />
          <Route path="/regularityinfo" element={<RegularityInfo />} />
          <Route path="/aboutus" element={<AboutUs />} />
          <Route path="/services" element={<Services />} />
          <Route path="/industryinfo" element={<IndustryInfo />} />

          {/* Catch-all route for 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Footer */}
        <Footer />
      </div>
    </Router>
  );
}

export default App;
