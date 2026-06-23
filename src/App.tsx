import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from './pages/HomePage';
import DirectoratesPage from './pages/DirectoratesPage';
import DirectorateDetailPage from './pages/DirectorateDetailPage';
import CertificateVerificationPage from './pages/CertificateVerificationPage';
import WorkplaceRegistrationPage from './pages/WorkplaceRegistrationPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import AccidentReportingPage from './pages/AccidentReportingPage';
import ComplaintsPage from './pages/ComplaintsPage';
import TrainingPage from './pages/TrainingPage';
import PublicationsPage from './pages/PublicationsPage';
import NewsPage from './pages/NewsPage';
import KnowledgeCentrePage from './pages/KnowledgeCentrePage';
import RegionalOfficesPage from './pages/RegionalOfficesPage';
import NwcsmsPage from './pages/NwcsmsPage';
import CareersPage from './pages/CareersPage';
import ContactPage from './pages/ContactPage';
import LegislationPage from './pages/LegislationPage';
import SafetyAlertsPage from './pages/SafetyAlertsPage';
import InspectionsPage from './pages/InspectionsPage';
import TechnicalServicesPage from './pages/TechnicalServicesPage';
import VerifyOfficerPage from './pages/VerifyOfficerPage';
import PaymentsPage from './pages/PaymentsPage';
import PlaceholderPage from './pages/PlaceholderPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/directorates" element={<DirectoratesPage />} />
      <Route path="/directorates/:slug" element={<DirectorateDetailPage />} />

      <Route path="/services" element={<ServicesPage />} />
      <Route path="/services/workplace-registration" element={<WorkplaceRegistrationPage />} />
      <Route path="/services/technical-services" element={<TechnicalServicesPage />} />
      <Route path="/services/inspections" element={<InspectionsPage />} />
      <Route path="/certificate-verification" element={<CertificateVerificationPage />} />
      <Route path="/verify-officer" element={<VerifyOfficerPage />} />
      <Route path="/payments" element={<PaymentsPage />} />

      <Route path="/accident-reporting" element={<AccidentReportingPage />} />
      <Route path="/emergency" element={<AccidentReportingPage />} />
      <Route path="/complaints" element={<ComplaintsPage />} />

      <Route path="/training" element={<TrainingPage />} />
      <Route path="/publications" element={<PublicationsPage />} />
      <Route path="/knowledge-centre" element={<KnowledgeCentrePage />} />
      <Route path="/news" element={<NewsPage />} />
      <Route path="/legislation" element={<LegislationPage />} />
      <Route path="/safety-alerts" element={<SafetyAlertsPage />} />

      <Route path="/regional-offices" element={<RegionalOfficesPage />} />

      {/* NWCSMS — unified login (role resolved server-side after auth) */}
      <Route path="/nwcsms" element={<NwcsmsPage />} />
      <Route path="/nwcsms/:role" element={<Navigate to="/nwcsms" replace />} />

      <Route path="/careers" element={<CareersPage />} />
      <Route path="/contact" element={<ContactPage />} />

      <Route path="/assistant" element={<PlaceholderPage breadcrumb="Home / AI Assistant" title="Ask DFI Assistant" subtitle="Use the chat widget in the bottom right corner to ask the AI-powered DFI Assistant a question." />} />
      <Route path="/faq" element={<PlaceholderPage breadcrumb="Home / FAQ" title="Frequently Asked Questions" subtitle="Common questions about DFI services, registration and compliance." />} />
      <Route path="/help" element={<PlaceholderPage breadcrumb="Home / Help" title="Help Centre" subtitle="Guidance on using the DFI website and NWCSMS platform." />} />
      <Route path="/report-unsafe-workplace" element={<AccidentReportingPage />} />
      <Route path="*" element={<PlaceholderPage breadcrumb="Home" title="Page Not Found" subtitle="The page you are looking for could not be found." />} />
    </Routes>
  );
}
