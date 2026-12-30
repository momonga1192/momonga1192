import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import ContactForm from './components/ContactForm';
import JosysRescue from './components/lp/JosysRescue';
import Mieruka from './components/lp/Mieruka';
import HajimeteAI from './components/lp/HajimeteAI';
import WebMadoguchi from './components/lp/WebMadoguchi';
import ArticlesIndex from './components/articles/ArticlesIndex';
import TrackArticleReading from './components/articles/TrackArticleReading';
import ArticleJosysGuide from './components/articles/ArticleJosysGuide';
import ArticleBIToolChoice from './components/articles/ArticleBIToolChoice';
import ArticleChatGPTPolicy from './components/articles/ArticleChatGPTPolicy';
import ArticleM365Migration from './components/articles/ArticleM365Migration';
import ArticleExcelToPowerBI from './components/articles/ArticleExcelToPowerBI';
import ArticleWebMonthlyVsOneTime from './components/articles/ArticleWebMonthlyVsOneTime';
import ArticleWebCompanyGuide from './components/articles/ArticleWebCompanyGuide';
import ArticleAIMeetingMinutes from './components/articles/ArticleAIMeetingMinutes';
import ArticlePasswordMFA from './components/articles/ArticlePasswordMFA';
import ArticleSalesVisualization from './components/articles/ArticleSalesVisualization';
import ArticleCopilotVsChatGPT from './components/articles/ArticleCopilotVsChatGPT';
import ArticleRetiredEmployeeM365 from './components/articles/ArticleRetiredEmployeeM365';
import ArticleFreeePowerBI from './components/articles/ArticleFreeePowerBI';
import ArticleJosysCostVsInHouse from './components/articles/ArticleJosysCostVsInHouse';
import ArticlePcReplacementSteps from './components/articles/ArticlePcReplacementSteps';
import ArticleSharedMailbox from './components/articles/ArticleSharedMailbox';
import ArticleItHandover from './components/articles/ArticleItHandover';
import ArticleSecurityAction from './components/articles/ArticleSecurityAction';
import ArticleM365PhishingSettings from './components/articles/ArticleM365PhishingSettings';
import ArticleGoogleBusinessProfileOwner from './components/articles/ArticleGoogleBusinessProfileOwner';
import ArticleItAssetInventory from './components/articles/ArticleItAssetInventory';
import ArticleOfficeWifiSecurity from './components/articles/ArticleOfficeWifiSecurity';
import ArticleKintoneVsExcel from './components/articles/ArticleKintoneVsExcel';
import ArticleDomainOwnershipCheck from './components/articles/ArticleDomainOwnershipCheck';
import ArticleGenaiExcelFormulas from './components/articles/ArticleGenaiExcelFormulas';
import ArticleWebsiteRenewalSeo from './components/articles/ArticleWebsiteRenewalSeo';
import ArticleDefectVisualization from './components/articles/ArticleDefectVisualization';
import WorksIndex from './components/works/WorksIndex';
import WorkDetail from './components/works/WorkDetail';
import HomeComic from './components/next/HomeComic';
import ServicesNext from './components/next/pages/ServicesNext';
import CompanyNext from './components/next/pages/CompanyNext';
import MessageNext from './components/next/pages/MessageNext';
import FlowNext from './components/next/pages/FlowNext';
import PrivacyNext from './components/next/pages/PrivacyNext';
import JosysNext from './components/next/pages/JosysNext';
import DataNext from './components/next/pages/DataNext';
import GenAINext from './components/next/pages/GenAINext';
import WebNext from './components/next/pages/WebNext';
import NextHeader from './components/next/NextHeader';
import PopMotion from './components/next/PopMotion';
import NextFooter from './components/next/NextFooter';
import ItCheck from './components/next/check/ItCheck';
import CheckBanner from './components/next/check/CheckBanner';
import { gaMeasurementId } from './ga';

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

// --- Scroll to top on route change ---
const ScrollToTop: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// --- SPA pageview tracking (GA4) ---
const TrackPageView: React.FC = () => {
  const location = useLocation();
  const measurementId = gaMeasurementId;

  useEffect(() => {
    if (!measurementId || typeof window === 'undefined' || typeof window.gtag !== 'function') {
      return;
    }

    window.gtag('event', 'page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: `${location.pathname}${location.search}`,
      send_to: measurementId
    });
  }, [location.pathname, location.search, measurementId]);

  return null;
};

// --- Main App Component ---

export const AppContent: React.FC = () => (
  <div className="relative min-h-screen bg-cream print:bg-white text-sumi">
    <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:z-[200] focus:top-4 focus:left-4 focus:bg-white focus:text-gray-900 focus:px-4 focus:py-2 focus:rounded focus:shadow-lg focus:text-sm focus:font-medium">
      メインコンテンツへスキップ
    </a>
    <ScrollToTop />
    <TrackPageView />
    <TrackArticleReading />
    <PopMotion />
    <NextHeader />
    <main id="main-content">
      <Routes>
        <Route path="/" element={<HomeComic />} />
        <Route path="/services" element={<ServicesNext />} />
        <Route path="/josys" element={<JosysNext />} />
        <Route path="/data-consulting" element={<DataNext />} />
        <Route path="/gen-ai" element={<GenAINext />} />
        <Route path="/web-production" element={<WebNext />} />
        <Route path="/web-production/meishi" element={<WebNext campaign />} />
        <Route path="/company" element={<CompanyNext />} />
        <Route path="/company/message" element={<MessageNext />} />
        <Route path="/flow" element={<FlowNext />} />
        <Route path="/privacy" element={<PrivacyNext />} />
        <Route path="/contact" element={<ContactForm />} />
        <Route path="/it-check" element={<ItCheck />} />
        <Route path="/articles" element={<ArticlesIndex />} />
        <Route path="/articles/ichinomiya-josys-outsourcing-guide" element={<ArticleJosysGuide />} />
        <Route path="/articles/sme-bi-tableau-powerbi" element={<ArticleBIToolChoice />} />
        <Route path="/articles/chatgpt-security-policy-sme" element={<ArticleChatGPTPolicy />} />
        <Route path="/articles/microsoft-365-migration-sme" element={<ArticleM365Migration />} />
        <Route path="/articles/excel-report-automation-power-bi" element={<ArticleExcelToPowerBI />} />
        <Route path="/articles/monthly-vs-one-time-website" element={<ArticleWebMonthlyVsOneTime />} />
        <Route path="/articles/website-company-guide-aichi-tokai" element={<ArticleWebCompanyGuide />} />
        <Route path="/articles/ai-meeting-minutes-guide" element={<ArticleAIMeetingMinutes />} />
        <Route path="/articles/sme-password-management-mfa" element={<ArticlePasswordMFA />} />
        <Route path="/articles/sales-data-visualization-first-steps" element={<ArticleSalesVisualization />} />
        <Route path="/articles/copilot-vs-chatgpt-sme" element={<ArticleCopilotVsChatGPT />} />
        <Route path="/articles/retired-employee-m365-account" element={<ArticleRetiredEmployeeM365 />} />
        <Route path="/articles/freee-data-power-bi" element={<ArticleFreeePowerBI />} />
        <Route path="/articles/josys-cost-vs-in-house" element={<ArticleJosysCostVsInHouse />} />
        <Route path="/articles/pc-replacement-steps-sme" element={<ArticlePcReplacementSteps />} />
        <Route path="/articles/shared-mailbox-info-address" element={<ArticleSharedMailbox />} />
        <Route path="/articles/it-handover-when-staff-leaves" element={<ArticleItHandover />} />
        <Route path="/articles/security-action-declaration" element={<ArticleSecurityAction />} />
        <Route path="/articles/m365-phishing-settings" element={<ArticleM365PhishingSettings />} />
        <Route path="/articles/google-business-profile-owner-transfer" element={<ArticleGoogleBusinessProfileOwner />} />
        <Route path="/articles/it-asset-inventory-sme" element={<ArticleItAssetInventory />} />
        <Route path="/articles/office-wifi-security" element={<ArticleOfficeWifiSecurity />} />
        <Route path="/articles/kintone-vs-excel" element={<ArticleKintoneVsExcel />} />
        <Route path="/articles/domain-ownership-check" element={<ArticleDomainOwnershipCheck />} />
        <Route path="/articles/genai-excel-formulas" element={<ArticleGenaiExcelFormulas />} />
        <Route path="/articles/website-renewal-keep-search-ranking" element={<ArticleWebsiteRenewalSeo />} />
        <Route path="/articles/manufacturing-defect-visualization" element={<ArticleDefectVisualization />} />
        <Route path="/works" element={<WorksIndex />} />
        <Route path="/works/:slug" element={<WorkDetail />} />
        <Route path="/lp/josys-rescue" element={<JosysRescue />} />
        <Route path="/lp/mieruka" element={<Mieruka />} />
        <Route path="/lp/hajimete-ai" element={<HajimeteAI />} />
        <Route path="/lp/web-madoguchi" element={<WebMadoguchi />} />
      </Routes>
    </main>
    <NextFooter />
    <CheckBanner />
  </div>
);

const App: React.FC = () => {
  return (
    <HelmetProvider>
      <Router>
        <AppContent />
      </Router>
    </HelmetProvider>
  );
};

export default App;
