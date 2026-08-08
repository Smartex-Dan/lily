// Anonymous guest-session handling.
//
// LILY is a storefront with no login system — every visitor gets a
// persistent, signed guest-session cookie so their cart survives across
// page loads without ever asking them to sign in.

import { COOKIE_NAME, ONE_YEAR_MS } from "@shared/const";
import type { Request, Response } from "express";
import { parse as parseCookieHeader } from "cookie";
import { SignJWT, jwtVerify } from "jose";
import { nanoid } from "nanoid";
import type { User } from "../../drizzle/schema";
import * as db from "../db";
import { ENV } from "./env";
import { getSessionCookieOptions } from "./cookies";

function getSecretKey() {
  const secret = ENV.sessionSecret || "insecure-dev-secret-change-me";
  return new TextEncoder().encode(secret);
}

async function signGuestId(guestId: string): Promise<string> {
  const expirationSeconds = Math.floor((Date.now() + ONE_YEAR_MS) / 1000);
  return new SignJWT({ guestId })
    .setProtectedHeader({ alg: "HS256", typ: "JWT" })
    .setExpirationTime(expirationSeconds)
    .sign(getSecretKey());
}

async function verifyGuestToken(token: string | undefined): Promise<string | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecretKey(), {
      algorithms: ["HS256"],
    });
    const guestId = payload.guestId;
    return typeof guestId === "string" && guestId.length > 0 ? guestId : null;
  } catch {
    return null;
  }
}

/**
 * Resolves the guest session for a request, minting a new signed cookie the
 * first time a visitor shows up. No credentials, no redirects, no OAuth.
 */
export async function getOrCreateGuestUser(req: Request, res: Response): Promise<User> {
  const cookies = parseCookieHeader(req.headers.cookie || "");
  const existingToken = cookies[COOKIE_NAME];
  let guestId = await verifyGuestToken(existingToken);

  if (!guestId) {
    guestId = `guest_${nanoid(21)}`;
    const token = await signGuestId(guestId);
    res.cookie(COOKIE_NAME, token, {
      ...getSessionCookieOptions(req),
      maxAge: ONE_YEAR_MS,
    });
  }

  let user = await db.getUserByOpenId(guestId);
  if (!user) {
    await db.upsertUser({
      openId: guestId,
      loginMethod: "guest",
      lastSignedIn: new Date(),
    });
    user = await db.getUserByOpenId(guestId);
  }

  if (!user) {
    throw new Error("Failed to create guest session");
  }

  return user;
}
