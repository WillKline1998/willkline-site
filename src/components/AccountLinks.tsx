import Link from "next/link";
import { currentUser } from "@/lib/auth";
import { logout } from "@/app/login/actions";
import { signupsOpen } from "@/lib/wall";

// Quiet site-wide account corner (bottom of the sidebar / inside the phone menu).
export async function AccountLinks() {
  const user = await currentUser();
  if (!user) {
    return (
      <span className="account">
        <Link href="/login" className="account-link">Log in</Link>
        {(await signupsOpen()) && <Link href="/signup" className="account-link">Join</Link>}
      </span>
    );
  }
  return (
    <span className="account">
      {user.role === "ADMIN" ? (
        <Link href="/admin" className="account-link">Admin</Link>
      ) : (
        user.handle && <Link href={`/wall/u/${user.handle}`} className="account-link">@{user.handle}</Link>
      )}
      <Link href="/account" className="account-link">Account</Link>
      <form action={logout}>
        <button className="account-link link-button">Log out</button>
      </form>
    </span>
  );
}
