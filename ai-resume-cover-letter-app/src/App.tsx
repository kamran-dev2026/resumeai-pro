import { useState, useEffect } from 'react';
import { Page } from './types';
import Header from './components/Header';
import LandingPage from './components/LandingPage';
import ResumeBuilder from './components/ResumeBuilder';
import CoverLetterWriter from './components/CoverLetterWriter';
import { trackPageView, trackEvent } from './utils/analytics';

// Map each SPA "page" to a virtual path & title for GA4 reporting
const pageAnalytics: Record<Page, { path: string; title: string }> = {
  landing: { path: '/', title: 'Home — AI Resume & Cover Letter Writer' },
  resume: { path: '/resume', title: 'Resume Builder — AI Resume & Cover Letter Writer' },
  coverLetter: { path: '/cover-letter', title: 'Cover Letter Writer — AI Resume & Cover Letter Writer' },
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('landing');

  // Track page view on every page change (including the initial load)
  useEffect(() => {
    const { path, title } = pageAnalytics[currentPage];
    trackPageView(path, title);
  }, [currentPage]);

  const handleNavigate = (page: Page) => {
    if (page === 'resume' && currentPage !== 'resume') {
      trackEvent('resume_started');
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Header currentPage={currentPage} onNavigate={handleNavigate} />
      <main>
        {currentPage === 'landing' && (
          <LandingPage onNavigate={handleNavigate} />
        )}
        {currentPage === 'resume' && <ResumeBuilder />}
        {currentPage === 'coverLetter' && <CoverLetterWriter />}
      </main>
    </div>
  );
}
