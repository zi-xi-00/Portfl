import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { getContent } from "@/lib/content";
import AdminDashboard from "@/components/admin/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const session = await auth();
  if (!session) {
    redirect("/admin/login");
  }

  const content = getContent();

  return <AdminDashboard initialContent={content} />;
}
