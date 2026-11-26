"use client";

import type { Owned } from "@deck60/engine";

/**
 * The collection builds itself: every card a player ticks in any deck is kept
 * here by card name and pre-fills the next deck they plan. Local only in
 * phase 1; synced to an account in phase 2.
 */
const KEY = "dk.collection.v1";

export function loadCollection(): Owned {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "{}") as Owned;
  } catch {
    return {};
  }
}

export function saveCollection(update: Owned) {
  try {
    const merged: Owned = { ...loadCollection(), ...update };
    const clean = Object.fromEntries(Object.entries(merged).filter(([, v]) => v > 0));
    localStorage.setItem(KEY, JSON.stringify(clean));
  } catch {
    /* storage unavailable: planning still works from the URL */
  }
}
