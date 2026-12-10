"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSession, destroySession, hashPassword, requireUser, verifyPassword } from "@/lib/auth";
import { deleteFile, keyFromUrl } from "@/lib/storage";
import { looksLikeWill } from "@/lib/wall";
import { parse, passwordField } from "@/lib/validation";
import { z } from "zod";

// A member's own settings: display name, password, and leaving for good.
// Results come back as a redirect query, which /account turns into a note.

const back = (q: string): never => redirect(`/account?${q}`);
const failed = (msg: string): never => back(`error=${encodeURIComponent(msg)}`);

const NameForm = z
  .string()
  .trim()
  .min(1, "Add a display name.")
  .transform((s) => s.slice(0, 60));

export async function updateName(form: FormData) {
  const user = await requireUser("/account");
  const parsed = parse(NameForm, form.get("name") ?? "");
  if (parsed.error !== undefined) failed(parsed.error);
  if (user.role !== "ADMIN" && looksLikeWill(parsed.data!)) failed("That name is reserved for the site's owner. Pick another.");
  await db.user.update({ where: { id: user.id }, data: { name: parsed.data } });
  revalidatePath("/", "layout"); // the name shows on cards across the site
  back("saved=name");
}

export async function changePassword(form: FormData) {
  const user = await requireUser("/account");
  if (!(await verifyPassword(String(form.get("current") ?? ""), user.passwordHash))) failed("Your current password isn't right.");
  const next = parse(passwordField, form.get("password") ?? "");
  if (next.error !== undefined) failed(next.error);
  if (next.data !== String(form.get("confirm") ?? "")) failed("Those new passwords don't match.");
  await db.user.update({ where: { id: user.id }, data: { passwordHash: await hashPassword(next.data!) } });
  // Sign out every other device (someone else might have known the old one); keep this one.
  await db.session.deleteMany({ where: { userId: user.id } });
  await createSession(user.id);
  back("saved=password");
}

/** Deletes the member and everything they made (posts, recipes, clean-ups, saves), uploads included. */
export async function deleteAccount(form: FormData) {
  const user = await requireUser("/account");
  if (user.role === "ADMIN") failed("The admin account can't be deleted from here.");
  if (
    String(form.get("confirm") ?? "")
      .trim()
      .replace(/^@/, "")
      .toLowerCase() !== user.handle
  )
    failed(`Type your handle (${user.handle}) to confirm.`);
  if (!(await verifyPassword(String(form.get("password") ?? ""), user.passwordHash))) failed("Your password isn't right.");

  const [posts, recipes] = await Promise.all([
    db.wallPost.findMany({ where: { authorId: user.id }, select: { imageUrl: true } }),
    db.recipe.findMany({ where: { authorId: user.id }, select: { imageUrl: true } }),
  ]);
  await destroySession();
  await db.user.delete({ where: { id: user.id } }); // rows cascade (schema.prisma)
  // Files aren't rows: remove them through storage so none are left orphaned.
  for (const { imageUrl } of [...posts, ...recipes]) {
    const key = imageUrl && keyFromUrl(imageUrl);
    if (key) await deleteFile(key);
  }
  revalidatePath("/", "layout");
  redirect("/login?deleted=1");
}
