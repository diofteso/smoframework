import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import type { ReactNode } from "react";
import { useWorkspace } from "./state/workspace";
import Shell from "./components/Shell";
import { DashboardPage, CasesPage, NewCasePage } from "./pages/WorkspacePages";
import CaseDetailPage from "./pages/CaseDetailPage";
import { RegistryPage, PublicRecordPage } from "./pages/RecordPages";
import { MembershipPage, SecurityPage, AuthPage } from "./pages/AccountPages";
import AdminPage from "./pages/AdminPage";
import { HomePage, PublicLayout, ProgrammePage } from "./pages/PublicPages";
import PublicProfilePage from "./pages/PublicProfilePage";
import ProfilePage from "./pages/ProfilePage";
import { ConsentPage, PolicyPage } from "./pages/PolicyPages";
import { useConsent } from "./state/consent";
import { canEnterPortal, type Portal } from "./domain/portals";
import ReviewPage from "./pages/ReviewPage";
import {
  ReportsPage,
  FinancePage,
  ReviewerAccessPage,
  ReviewerDirectory,
  TreasuryPage,
} from "./pages/ProgrammePages";
import { tr } from "./i18n";

function PortalGate({
  portal,
  children,
}: {
  portal: Portal;
  children: ReactNode;
}) {
  const { actor } = useWorkspace();
  return canEnterPortal(portal, actor) ? (
    children
  ) : (
    <div className="locked-view">
      <h1>{tr("This workspace is not available for your role.")}</h1>
      <a className="button button-secondary" href="#/workspace">
        {tr("Personal workspace")}
      </a>
    </div>
  );
}

function WorkspaceGate({ children }: { children: ReactNode }) {
  const { signedIn } = useWorkspace();
  const { accepted } = useConsent();
  const location = useLocation();
  if (!signedIn) return <Navigate to="/" replace />;
  if (!accepted)
    return (
      <Navigate
        to={`/consent?next=${encodeURIComponent(location.pathname + location.search)}`}
        replace
      />
    );
  return children;
}

export default function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="programme" element={<ProgrammePage />} />
        <Route path="reviewers" element={<ReviewerDirectory />} />
        <Route path="reviewers/:id" element={<PublicProfilePage />} />
        <Route path="people/:username" element={<PublicProfilePage />} />
        <Route path="transparency" element={<TreasuryPage />} />
        <Route path="public/registry" element={<RegistryPage publicMode />} />
        <Route
          path="public/record/:id"
          element={<PublicRecordPage publicMode />}
        />
        <Route path="auth" element={<AuthPage />} />
        <Route path="terms" element={<PolicyPage document="terms" />} />
        <Route path="privacy" element={<PolicyPage document="privacy" />} />
        <Route path="consent" element={<ConsentPage />} />
      </Route>
      <Route
        element={
          <WorkspaceGate>
            <Shell />
          </WorkspaceGate>
        }
      >
        <Route path="workspace" element={<DashboardPage />} />
        <Route path="reports" element={<ReportsPage />} />
        <Route path="billing" element={<FinancePage view="personal" />} />
        <Route
          path="review/reports"
          element={
            <PortalGate portal="review">
              <ReportsPage staff />
            </PortalGate>
          }
        />
        <Route
          path="review/earnings"
          element={
            <PortalGate portal="review">
              <FinancePage view="review" />
            </PortalGate>
          }
        />
        <Route
          path="review/signoff"
          element={
            <PortalGate portal="review">
              <CasesPage key="signoff" queue view="signoff" />
            </PortalGate>
          }
        />
        <Route
          path="admin/reports"
          element={
            <PortalGate portal="admin">
              <ReportsPage staff />
            </PortalGate>
          }
        />
        <Route
          path="admin/finance"
          element={
            <PortalGate portal="admin">
              <FinancePage view="admin" />
            </PortalGate>
          }
        />
        <Route
          path="admin/reviewers"
          element={
            <PortalGate portal="admin">
              <ReviewerAccessPage />
            </PortalGate>
          }
        />
        <Route path="cases" element={<CasesPage />} />
        <Route path="cases/new" element={<NewCasePage />} />
        <Route path="cases/:id" element={<CaseDetailPage />} />
        <Route path="queue" element={<Navigate to="/review/queue" replace />} />
        <Route
          path="review"
          element={
            <PortalGate portal="review">
              <ReviewPage />
            </PortalGate>
          }
        />
        <Route
          path="review/queue"
          element={
            <PortalGate portal="review">
              <CasesPage key="review-queue" queue view="queue" />
            </PortalGate>
          }
        />
        <Route
          path="review/assigned"
          element={
            <PortalGate portal="review">
              <CasesPage key="review-assigned" queue view="assigned" />
            </PortalGate>
          }
        />
        <Route
          path="review/completed"
          element={
            <PortalGate portal="review">
              <CasesPage key="review-completed" queue view="completed" />
            </PortalGate>
          }
        />
        <Route
          path="review/collaboration"
          element={
            <PortalGate portal="review">
              <CasesPage
                key="review-collaboration"
                queue
                view="collaboration"
              />
            </PortalGate>
          }
        />
        <Route
          path="review/cases/:id"
          element={
            <PortalGate portal="review">
              <CaseDetailPage />
            </PortalGate>
          }
        />
        <Route
          path="review/registry"
          element={
            <PortalGate portal="review">
              <RegistryPage />
            </PortalGate>
          }
        />
        <Route
          path="review/record/:id"
          element={
            <PortalGate portal="review">
              <PublicRecordPage />
            </PortalGate>
          }
        />
        <Route path="registry" element={<RegistryPage />} />
        <Route path="record/:id" element={<PublicRecordPage />} />
        <Route path="membership" element={<MembershipPage />} />
        <Route path="security" element={<SecurityPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="profile/edit" element={<ProfilePage />} />
        <Route
          path="admin"
          element={
            <PortalGate portal="admin">
              <AdminPage />
            </PortalGate>
          }
        />
        <Route
          path="admin/:section"
          element={
            <PortalGate portal="admin">
              <AdminPage />
            </PortalGate>
          }
        />
        <Route
          path="admin/cases/:id"
          element={
            <PortalGate portal="admin">
              <CaseDetailPage />
            </PortalGate>
          }
        />
        <Route
          path="admin/record/:id"
          element={
            <PortalGate portal="admin">
              <PublicRecordPage />
            </PortalGate>
          }
        />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
