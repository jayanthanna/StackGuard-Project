"use server";

import { cookies } from "next/headers";

export async function setAuthCookie(token: string) {
  const jar = await cookies();
  jar.set("sg_token", token, { httpOnly: true, sameSite: "lax", path: "/" });
}

export async function clearAuthCookies() {
  const jar = await cookies();
  jar.delete("sg_token");
  jar.delete("sg_configured");
}

export async function setConfiguredCookie(v: boolean) {
  const jar = await cookies();
  jar.set("sg_configured", String(v), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
  });
}
