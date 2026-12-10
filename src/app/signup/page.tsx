import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { currentUser } from "@/lib/auth";
import { signupsOpen } from "@/lib/wall";
import { SignupForm } from "./SignupForm";

export const metadata: Metadata = { title: "Join", robots: { index: false } };
export const dynamic = "force-dynamic";

export default async function SignupPage() {
  if (await currentUser()) redirect("/wall");
  const open = await signupsOpen();
  return (
    <section className="page">
      <h1 className="page-title">Join</h1>
      <p className="lede">
        A free account gets you a page of your own here. Share art and music you love on the <Link href="/wall">Inspiration Wall</Link>, save
        other people&apos;s finds, post <Link href="/recipes">recipes</Link>, and log litter pick-ups on the <Link href="/cleanup">Cleanup Map</Link>.
      </p>
      {open ? <SignupForm /> : <p className="admin-note">Sign-ups are closed for now. Check back soon!</p>}
      <p className="small muted">Already have an account? <Link href="/login?next=/wall">Log in</Link></p>
    </section>
  );
}
