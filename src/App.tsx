import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { ThemeProvider } from '@/context/ThemeContext';
import { RootLayout } from '@/layouts/RootLayout';
import { AboutPage } from '@/pages/AboutPage';
import { AscensionWorldPage } from '@/pages/AscensionWorldPage';
import { ContactPage } from '@/pages/ContactPage';
import { FallWorldPage } from '@/pages/FallWorldPage';
import { ForgeWorldPage } from '@/pages/ForgeWorldPage';
import { HomePage } from '@/pages/HomePage';
import { JournalArticlePage } from '@/pages/JournalArticlePage';
import { JournalIndexPage } from '@/pages/JournalIndexPage';
import { LabPage } from '@/pages/LabPage';
import { NotFoundPage } from '@/pages/NotFoundPage';
import { ProjectDetailPage } from '@/pages/ProjectDetailPage';
import { ProjectsPage } from '@/pages/ProjectsPage';
import { SparkWorldPage } from '@/pages/SparkWorldPage';

function DevlogSlugRedirect() {
  const { slug } = useParams<{ slug: string }>();
  return <Navigate to={slug ? `/journal/${slug}` : '/journal'} replace />;
}

export function App() {
  const routerBasename =
    import.meta.env.BASE_URL === '/'
      ? '/'
      : import.meta.env.BASE_URL.replace(/\/+$/, '');

  return (
    <ThemeProvider>
      <BrowserRouter basename={routerBasename}>
        <Routes>
          <Route element={<RootLayout />}>
            <Route index element={<HomePage />} />

            {/* Primary Three Worlds + The Spark */}
            <Route path="fall" element={<FallWorldPage />} />
            <Route path="forge" element={<ForgeWorldPage />} />
            <Route path="ascension" element={<AscensionWorldPage />} />
            <Route path="spark" element={<SparkWorldPage />} />

            {/* Core Studio Pages */}
            <Route path="journal" element={<JournalIndexPage />} />
            <Route path="journal/:slug" element={<JournalArticlePage />} />
            {/* Legacy /devlog compatibility redirect */}
            <Route path="devlog" element={<Navigate to="/journal" replace />} />
            <Route path="devlog/:slug" element={<DevlogSlugRedirect />} />

            <Route path="lab" element={<LabPage />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />

            {/* Secondary Utility Archive & World-Linked Project Detail Pages */}
            <Route path="projects" element={<ProjectsPage />} />
            <Route path="projects/:slug" element={<ProjectDetailPage />} />

            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;
