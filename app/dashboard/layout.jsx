import DashboardShell from "../../components/dashboard/DashboardShell";

export const metadata = {
  title: "Dashboard | Growoxa",
  description: "Manage your Growoxa orders, services and balance.",
};

/* Server shell around the client dashboard: keeps the auth redirect in
 * middleware (fast) and renders the interactive parts client-side. */
export default function DashboardLayout({ children }) {
  return <DashboardShell>{children}</DashboardShell>;
}
