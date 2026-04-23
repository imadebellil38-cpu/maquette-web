import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { TopBar } from "@/components/TopBar";

const MEMBER_NAV = [
  { href: "/dashboard", label: "L'Hôtel" },
  { href: "/community", label: "Membres" },
  { href: "/school", label: "School" },
  { href: "/routines", label: "Routines" },
];

export default async function MemberLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const firstName = (user.user_metadata?.first_name as string) ?? "Membre";
  const initial = firstName.charAt(0).toUpperCase();
  const memberNumber = user.id.slice(0, 3).toUpperCase();

  return (
    <div className="min-h-screen flex flex-col">
      <TopBar
        nav={MEMBER_NAV}
        userInitial={initial}
        userBadge={memberNumber}
      />
      {children}
    </div>
  );
}
