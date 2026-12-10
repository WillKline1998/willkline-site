"use server";

import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import { createSession, destroySession, verifyPassword } from "@/lib/auth";
import { clearLimit, hit, HOUR, isLimited, MINUTE, visitorKey } from "@/lib/rate-limit";

// Brute-force brakes, persisted (see lib/rate-limit.ts): 5 wrong passwords for one
// email locks that email for the rest of a 15-minute window; 30 wrong passwords from
// one connection in an hour (password-spraying across many emails) locks the connection.
const PER_EMAIL = { max: 5, window: 15 * MINUTE };
const PER_VISITOR = { max: 30, window: HOUR };

export type LoginState = { error?: string; email?: string };

export async function login(_prev: LoginState, form: FormData): Promise<LoginState> {
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  const password = String(form.get("password") ?? "");
  const next = String(form.get("next") ?? "");

  const emailKey = `login:email:${email}`;
  const visitor = `login:ip:${await visitorKey()}`;
  if ((await isLimited(emailKey, PER_EMAIL.max)) || (await isLimited(visitor, PER_VISITOR.max))) {
    return { error: "Too many attempts. Try again in 15 minutes, or reset your password.", email };
  }

  const user = await db.user.findUnique({ where: { email } });
  if (!user || !(await verifyPassword(password, user.passwordHash))) {
    await Promise.all([hit(emailKey, PER_EMAIL.window), hit(visitor, PER_VISITOR.window)]);
    return { error: "That email and password don't match.", email };
  }
  await clearLimit(emailKey);
  await createSession(user.id);
  const home = user.role === "ADMIN" ? "/admin" : "/wall";
  redirect(next.startsWith("/") && !next.startsWith("//") ? next : home);
}

export async function logout() {
  await destroySession();
  redirect("/");
}
