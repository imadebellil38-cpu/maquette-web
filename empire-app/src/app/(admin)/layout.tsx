import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TopBar } from "@/components/TopBar";

const ADMIN_NAV = [
  { href: "/admin", label: "Vue d'ensemble" },
  { href: "/admin/members", label: "Membres" },
  { href: "/admin/content", label: "Contenu" },
  { href: "/admin/settings", label: "Paramètres" },
];

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  // Check admin status — fallback to false if schema not loaded
  let isAdmin = false;
  try {
    const { data } = await supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", user.id)
      .single();
    isAdmin = data?.is_admin === true;
  } catch {
    // schema not loaded yet
  }

  if (!isAdmin) redirect("/dashboard");

  const firstName = (user.user_metadata?.first_name as string) ?? "Admin";
  const initial = firstName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen flex flex-col">
      <div className="bg-[var(--color-ink-2)] border-b border-[var(--color-hairline-strong)]">
        <TopBar
          nav={ADMIN_NAV}
          userInitial={initial}
          userBadge={firstName}
        />
      </div>
      {children}
    </div>
  );
}
