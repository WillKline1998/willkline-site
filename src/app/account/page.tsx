import type { Metadata } from "next";
import Link from "next/link";
import { requireUser } from "@/lib/auth";
import { changePassword, deleteAccount, updateName } from "./actions";

export const metadata: Metadata = { title: "Your account", robots: { index: false } };
export const dynamic = "force-dynamic";

const SAVED: Record<string, string> = { name: "Display name saved.", password: "Password changed. Other devices were signed out." };

export default async function AccountPage(props: PageProps<"/account">) {
  const user = await requireUser("/account");
  const sp = await props.searchParams;
  const saved = typeof sp.saved === "string" ? SAVED[sp.saved] : undefined;
  const error = typeof sp.error === "string" ? sp.error : undefined;
  return (
    <section className="page">
      <h1 className="page-title">Your account</h1>
      <p className="lede">
        {user.handle ? (
          <>
            Signed in as <Link href={`/wall/u/${user.handle}`}>@{user.handle}</Link>
          </>
        ) : (
          "Signed in"
        )}{" "}
        · {user.email}
      </p>
      {saved && (
        <p className="admin-note" role="status">
          {saved}
        </p>
      )}
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}

      <h2 className="section-label">Display name</h2>
      <form action={updateName} className="admin-form">
        <label>
          Shown on your posts and your page
          <input type="text" name="name" required maxLength={60} defaultValue={user.name ?? ""} autoComplete="name" />
        </label>
        <button className="btn">Save name</button>
      </form>

      <h2 className="section-label">Password</h2>
      <form action={changePassword} className="admin-form">
        <input type="text" name="username" autoComplete="username" defaultValue={user.email} hidden readOnly />
        <label>
          Current password
          <input type="password" name="current" required autoComplete="current-password" />
        </label>
        <label>
          New password (10+ characters)
          <input type="password" name="password" required minLength={10} autoComplete="new-password" />
        </label>
        <label>
          Type it again
          <input type="password" name="confirm" required minLength={10} autoComplete="new-password" />
        </label>
        <button className="btn">Change password</button>
      </form>

      {user.role !== "ADMIN" && (
        <>
          <h2 className="section-label">Delete account</h2>
          <p className="small muted">
            Removes your account and everything you&apos;ve added: Wall posts, saves, recipes and clean-ups. This can&apos;t be undone.
          </p>
          <form action={deleteAccount} className="admin-form">
            <label>
              Type your handle ({user.handle}) to confirm
              <input type="text" name="confirm" required autoCapitalize="none" autoComplete="off" />
            </label>
            <label>
              Password
              <input type="password" name="password" required autoComplete="current-password" />
            </label>
            <button className="btn btn-danger">Delete my account</button>
          </form>
        </>
      )}
    </section>
  );
}
