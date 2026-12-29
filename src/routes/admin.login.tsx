import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { adminRequestPasswordReset, adminSignIn, getAdminSession } from "@/lib/admin-store";
import { isSupabaseConfigured } from "@/lib/supabase";

export const Route = createFileRoute("/admin/login")({
  head: () => ({
    meta: [
      { title: "Admin Sign In — Ali Nawar" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [resetMode, setResetMode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [notice, setNotice] = useState<string>();
  const connected = isSupabaseConfigured();

  useEffect(() => {
    void getAdminSession().then((session) => {
      if (session) {
        void navigate({ to: "/admin" });
      }
    });
  }, [navigate]);

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError(undefined);
    setNotice(undefined);
    setLoading(true);

    if (resetMode) {
      const res = await adminRequestPasswordReset(email);
      setLoading(false);
      if (!res.ok) {
        setError(res.error ?? "Unable to send password reset email.");
      } else {
        setNotice("Password reset link sent. Check your inbox.");
      }
      return;
    }

    const result = await adminSignIn(email, password);
    setLoading(false);

    if (!result.ok) {
      setError(result.error ?? "Invalid administrator credentials.");
      return;
    }

    void navigate({ to: "/admin" });
  }

  return (
    <div className="flex min-h-screen flex-col justify-between bg-background px-6 py-10 text-foreground">
      <div className="mx-auto flex w-full max-w-md items-center justify-between">
        <Link to="/" className="name-link">
          Ali Nawar<span className="text-muted-foreground">Admin Console</span>
        </Link>
        <Link to="/" className="editorial-link">
          ← Back to site
        </Link>
      </div>

      <main className="mx-auto w-full max-w-md border border-border p-8 sm:p-10">
        <p className="eyebrow text-muted-foreground">Restricted Access</p>
        <h1 className="font-display mt-3 text-3xl font-medium tracking-tight">
          {resetMode ? "Reset Password" : "Administrator Sign In"}
        </h1>

        {!connected ? (
          <div className="mt-6 space-y-4 border-t border-border pt-6 text-sm leading-7 text-muted-foreground">
            <p className="font-medium text-foreground">
              Backend authentication is not connected yet.
            </p>
            <p>To enable secure login:</p>
            <ol className="list-decimal space-y-2 pl-5 text-xs leading-6">
              <li>
                Create a Supabase project and run <code>supabase/schema.sql</code>.
              </li>
              <li>
                Add <code>VITE_SUPABASE_URL</code> and <code>VITE_SUPABASE_ANON_KEY</code> to{" "}
                <code>.env</code>.
              </li>
              <li>
                In Supabase Dashboard → <strong>Authentication → Users</strong>, click{" "}
                <strong>Add user</strong> (disable public signups in Auth Providers).
              </li>
            </ol>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="space-y-2">
              <Label htmlFor="admin-email" className="eyebrow text-muted-foreground">
                Administrator Email
              </Label>
              <Input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                placeholder="ali@domain.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-11 rounded-none"
              />
            </div>

            {!resetMode && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <Label htmlFor="admin-password" className="eyebrow text-muted-foreground">
                    Password
                  </Label>
                  <button
                    type="button"
                    onClick={() => {
                      setResetMode(true);
                      setError(undefined);
                      setNotice(undefined);
                    }}
                    className="text-xs text-muted-foreground underline hover:text-foreground"
                  >
                    Forgot password?
                  </button>
                </div>
                <Input
                  id="admin-password"
                  type="password"
                  required
                  autoComplete="current-password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 rounded-none"
                />
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="border-l-2 border-destructive pl-3 text-xs font-medium text-destructive"
              >
                {error}
              </p>
            )}

            {notice && (
              <p
                role="status"
                className="border-l-2 border-primary bg-secondary py-2 pl-3 text-xs text-foreground"
              >
                {notice}
              </p>
            )}

            <Button type="submit" disabled={loading} className="h-11 w-full">
              {loading ? "Please wait..." : resetMode ? "Send Reset Link" : "Sign In to Dashboard"}
            </Button>

            {resetMode && (
              <button
                type="button"
                onClick={() => {
                  setResetMode(false);
                  setError(undefined);
                  setNotice(undefined);
                }}
                className="block w-full text-center text-xs text-muted-foreground hover:text-foreground"
              >
                ← Back to Sign In
              </button>
            )}
          </form>
        )}
      </main>

      <p className="text-center text-xs text-muted-foreground">
        Protected Area · Unauthorized access is prohibited
      </p>
    </div>
  );
}
