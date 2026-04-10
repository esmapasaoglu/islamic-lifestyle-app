// Sufi App — Auth Servisleri (DEVRE DIŞI)
// Kullanıcı girişi tamamen kaldırıldı.

export const STORAGE_KEYS = {
  GUEST_SESSION: '@sufi-app/guest_session',
  ONBOARDING_DATA: '@sufi-app/onboarding_data',
  GUEST_TASKS: '@sufi-app/guest_tasks',
  GUEST_STREAK: '@sufi-app/guest_streak',
  GUEST_BADGES: '@sufi-app/guest_badges',
  NUDGE_DISMISSED_AT: '@sufi-app/nudge_dismissed_at',
} as const;

export interface AuthResult {
  success: boolean;
  userId?: string;
  error?: string;
  isGuest?: boolean;
}

export async function signInWithApple(): Promise<AuthResult> { return { success: false, error: 'Disabled' }; }
export async function signInWithGoogle(): Promise<AuthResult> { return { success: false, error: 'Disabled' }; }
export async function signInAsGuest(): Promise<AuthResult> { return { success: true, userId: 'local-user', isGuest: true }; }
export async function signOut(): Promise<void> { }
export async function saveOnboardingData(data: any): Promise<void> { }
export async function loadOnboardingData(): Promise<any> { return null; }
export async function migrateGuestData(userId: string): Promise<void> { }
export async function dismissNudge(): Promise<void> { }
export async function getNudgeDismissedAt(): Promise<number | null> { return null; }
export function shouldShowNudge(): boolean { return false; }
export async function getExistingSession(): Promise<AuthResult | null> { return { success: true, userId: 'local-user', isGuest: true }; }
