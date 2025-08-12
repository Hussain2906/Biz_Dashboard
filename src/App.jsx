import { Routes, Route, NavLink } from "react-router-dom";
import DashboardPage from "./features/dashboard/DashboardPage";
import ClientsPage from "./features/clients/ClientsPage";
import InvoicesPage from "./features/invoices/InvoicesPage";
import LoginPage from "./features/auth/LoginPage";
import AuthCallbackPage from "./features/auth/AuthCallbackPage";
import RequireAuth from "./features/auth/RequireAuth";
import { useAuth } from "./features/auth/AuthProvider";
import { supabase } from "./lib/supabase";

export default function App() {
  const { user } = useAuth();

  const navLink =
    "px-3 py-2 rounded-md text-sm font-medium hover:bg-gray-100";

  return (
    <div className="min-h-screen bg-white text-gray-900">
      {/* Topbar */}
      <header className="border-b">
        <div className="max-w-6xl mx-auto px-4 h-14 flex items-center gap-4">
          <h1 className="text-lg font-bold">BizDash</h1>

          {/* Left nav */}
          <nav className="flex gap-2">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `${navLink} ${isActive ? "bg-gray-200" : ""}`
              }
            >
              Dashboard
            </NavLink>
            <NavLink
              to="/clients"
              className={({ isActive }) =>
                `${navLink} ${isActive ? "bg-gray-200" : ""}`
              }
            >
              Clients
            </NavLink>
            <NavLink
              to="/invoices"
              className={({ isActive }) =>
                `${navLink} ${isActive ? "bg-gray-200" : ""}`
              }
            >
              Invoices
            </NavLink>
          </nav>

          {/* Right side: user info / auth actions */}
          <div className="ml-auto flex items-center gap-3">
            {user ? (
              <>
                <span className="text-sm text-gray-600">{user.email}</span>
                <button
                  onClick={async () => {
                    await supabase.auth.signOut();
                  }}
                  className="px-3 py-2 text-sm rounded-md border hover:bg-gray-50"
                >
                  Sign out
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  `${navLink} ${isActive ? "bg-gray-200" : ""}`
                }
              >
                Login
              </NavLink>
            )}
          </div>
        </div>
      </header>

      {/* Page area */}
      <main className="max-w-6xl mx-auto px-4 py-6">
        <Routes>
          {/* protected area */}
          <Route element={<RequireAuth />}>
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/clients" element={<ClientsPage />} />
            <Route path="/invoices" element={<InvoicesPage />} />
          </Route>

          {/* public */}
          <Route path="/login" element={<LoginPage />} />
          <Route path="/auth/callback" element={<AuthCallbackPage />} />

          {/* default */}
          <Route path="*" element={<DashboardPage />} />
        </Routes>
      </main>
    </div>
  );
}
