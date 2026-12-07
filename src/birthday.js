import { BIRTHDAY_UNLOCK_AT } from "./config.js";

export const BIRTHDAY_TIME = Date.parse(BIRTHDAY_UNLOCK_AT);

export function isBirthdayUnlocked(now = Date.now()) {
  return Number.isFinite(BIRTHDAY_TIME) && now >= BIRTHDAY_TIME;
}
