export const TOKEN_KEY = "learnweave_token";
export const STUDENT_KEY = "learnweave_student";

/** Returns the saved sign-in token (remembered or session-only), or null. */
export function getToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(TOKEN_KEY) || sessionStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

/** Returns the signed-in student's display name, or null if unknown. */
export function getStoredStudentName(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const saved =
      localStorage.getItem(STUDENT_KEY) || sessionStorage.getItem(STUDENT_KEY);
    if (!saved) return null;
    const student = JSON.parse(saved) as {
      name?: string;
      full_name?: string;
      email?: string;
    };
    return (
      student.full_name?.trim() ||
      student.name?.trim() ||
      student.email?.split("@")[0] ||
      null
    );
  } catch {
    return null;
  }
}

/** Removes every saved sign-in value from both storages. */
export function clearSession() {
  try {
    for (const storage of [localStorage, sessionStorage]) {
      storage.removeItem(TOKEN_KEY);
      storage.removeItem(STUDENT_KEY);
    }
  } catch {
    /* Storage can be unavailable in private windows. */
  }
}
