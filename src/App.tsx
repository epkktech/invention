/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import Navbar, { PageId } from './components/Navbar';
import HeroSection from './components/HeroSection';
import SubmissionAndOverviewSection from './components/SubmissionAndOverviewSection';
import ProjectDatabaseSection from './components/ProjectDatabaseSection';
import EventScheduleSection from './components/EventScheduleSection';
import GallerySection from './components/GallerySection';
import CourseSyllabusSection from './components/CourseSyllabusSection';
import Footer from './components/Footer';

const VALID_PAGES: PageId[] = ['home', 'database', 'schedule', 'gallery', 'course'];

function parsePageFromHash(): PageId {
  const raw = window.location.hash.replace(/^#/, '').toLowerCase();
  if (raw === 'submit') return 'home';
  if (VALID_PAGES.includes(raw as PageId)) {
    return raw as PageId;
  }
  return 'home';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(() =>
    typeof window !== 'undefined' ? parsePageFromHash() : 'home'
  );

  const navigate = useCallback((page: PageId, scrollTargetId?: string) => {
    setActivePage(page);
    const nextHash = scrollTargetId ? `#${scrollTargetId}` : `#${page}`;
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    if (scrollTargetId) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          document
            .getElementById(scrollTargetId)
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 40);
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const raw = window.location.hash.replace(/^#/, '').toLowerCase();
      const nextPage = parsePageFromHash();
      setActivePage(nextPage);
      if (raw === 'submit') {
        requestAnimationFrame(() => {
          setTimeout(() => {
            document
              .getElementById('submit')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 40);
        });
      } else {
        window.scrollTo({ top: 0 });
      }
    };
    window.addEventListener('hashchange', onHashChange);
    window.addEventListener('popstate', onHashChange);
    return () => {
      window.removeEventListener('hashchange', onHashChange);
      window.removeEventListener('popstate', onHashChange);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800">
      <Navbar activePage={activePage} onNavigate={navigate} />
      <main className="flex-1">
        {activePage === 'home' && (
          <>
            <HeroSection onNavigate={navigate} />
            <SubmissionAndOverviewSection />
          </>
        )}
        {activePage === 'database' && <ProjectDatabaseSection />}
        {activePage === 'schedule' && <EventScheduleSection />}
        {activePage === 'gallery' && <GallerySection />}
        {activePage === 'course' && <CourseSyllabusSection />}
      </main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
