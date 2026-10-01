/** Client-side auth helpers — passwords stored as SHA-256 hashes only (demo; use a real backend in production). */

export async function hashPassword(password) {
  const data = new TextEncoder().encode(password);
  const buf = await crypto.subtle.digest("SHA-256", data);
  return Array.from(new Uint8Array(buf))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function stripSensitiveUserFields(user) {
  if (!user) return null;
  const { password, passwordHash, ...safe } = user;
  return safe;
}

export async function verifyPassword(storedUser, plainPassword) {
  if (!storedUser || !plainPassword) return false;
  if (storedUser.passwordHash) {
    const hash = await hashPassword(plainPassword);
    return storedUser.passwordHash === hash;
  }
  if (storedUser.password) {
    return storedUser.password === plainPassword;
  }
  return false;
}

export async function withPasswordHash(userFields, plainPassword) {
  const passwordHash = await hashPassword(plainPassword);
  const { password, ...rest } = userFields;
  return { ...rest, passwordHash };
}

/** Migrate legacy plaintext passwords to hashes in registered_users */
export async function migrateRegisteredUsers() {
  try {
    const raw = localStorage.getItem("registered_users");
    if (!raw) return;
    const users = JSON.parse(raw);
    let changed = false;
    const migrated = await Promise.all(
      users.map(async (u) => {
        if (u.password && !u.passwordHash) {
          changed = true;
          const passwordHash = await hashPassword(u.password);
          const { password, ...safe } = u;
          return { ...safe, passwordHash };
        }
        if (u.password) {
          changed = true;
          const { password, ...safe } = u;
          return safe;
        }
        return u;
      }),
    );
    if (changed) {
      localStorage.setItem("registered_users", JSON.stringify(migrated));
    }
  } catch {
    /* ignore */
  }
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

export function isValidPassword(password) {
  return password.length >= 4;
}
