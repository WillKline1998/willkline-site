import type { Metadata } from "next";
import Link from "next/link";
import { LoginForm } from "./LoginForm";
import { signupsOpen } from "@/lib/wall";

export const metadata: Metadata = { title: "Log in", robots: { index: false } };

export default async function LoginPage(props: PageProps<"/login">) {
  const sp = await props.searchParams;
  const next = typeof sp.next === "string" ? sp.next : "";
  return (
    <section className="page">
      <h1 className="page-title">Log in</h1>
      {sp.reset === "1" && <p className="admin-note" role="status">Password changed. Log in with your new password.</p>}
      {sp.deleted === "1" && <p className="admin-note" role="status">Your account and everything you added are deleted. Thanks for stopping by.</p>}
      <LoginForm next={next} />
      <p className="small muted"><Link href="/forgot">Forgot your password?</Link></p>
      {(await signupsOpen()) && <p className="small muted">New here? <Link href="/signup">Make an account</Link></p>}
    </section>
  );
}
