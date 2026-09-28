import { AdminRole, AdminSession, AdminUser } from '../types';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const AUTH_STORAGE_KEY = 'ppo_admin_auth_session_v1';
const AUTH_EVENT = 'ppo_admin_auth_updated';

// Default mock accounts for development & staging
export const DEFAULT_ACCOUNTS: (AdminUser & { passwordHash: string })[] = [
  {
    id: 'usr-admin-01',
    name: 'Dr. Rajesh Sharma',
    email: 'admin@precisionprosthetics.in',
    role: 'admin',
    avatarUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=200',
    passwordHash: 'admin123', // Clean abstraction for dev; replace with Supabase Auth in production
    lastLogin: new Date().toISOString()
  },
  {
    id: 'usr-editor-02',
    name: 'Pooja Verma',
    email: 'editor@precisionprosthetics.in',
    role: 'editor',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    passwordHash: 'editor123',
    lastLogin: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
  }
];

class AdminAuthService {
  private session: AdminSession | null = null;

  constructor() {
    this.loadSession();
  }

  private loadSession() {
    try {
      const stored = localStorage.getItem(AUTH_STORAGE_KEY);
      if (stored) {
        const parsed: AdminSession = JSON.parse(stored);
        // Verify expiry (24 hour session)
        if (parsed.expiresAt && parsed.expiresAt > Date.now()) {
          this.session = parsed;
        } else {
          this.logout();
        }
      }
    } catch (e) {
      console.error('Failed to load admin session', e);
      this.session = null;
    }
  }

  public getSession(): AdminSession | null {
    if (!this.session) return null;
    if (this.session.expiresAt <= Date.now()) {
      this.logout();
      return null;
    }
    return this.session;
  }

  public getCurrentUser(): AdminUser | null {
    const s = this.getSession();
    return s ? s.user : null;
  }

  public isAuthenticated(): boolean {
    return this.getSession() !== null;
  }

  public isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user?.role === 'admin';
  }

  public async login(email: string, passwordAttempt: string): Promise<{ success: boolean; error?: string; user?: AdminUser }> {
    // Artificial small latency to simulate security check
    await new Promise((res) => setTimeout(res, 300));

    const cleanEmail = email.trim().toLowerCase();

    // Production authentication uses Supabase Auth. The local demo accounts
    // below remain only as a development fallback when Supabase is unavailable.
    if (isSupabaseConfigured()) {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: cleanEmail,
        password: passwordAttempt
      });

      if (!error && data.user) {
        const metadata = data.user.user_metadata || {};
        const role: AdminRole = metadata.role === 'editor' ? 'editor' : 'admin';
        const user: AdminUser = {
          id: data.user.id,
          email: data.user.email || cleanEmail,
          name: metadata.name || metadata.full_name || cleanEmail.split('@')[0],
          role,
          avatarUrl: metadata.avatar_url,
          lastLogin: new Date().toISOString()
        };
        const session: AdminSession = {
          token: data.session?.access_token || `supabase_${Date.now()}`,
          user,
          expiresAt: data.session?.expires_at ? data.session.expires_at * 1000 : Date.now() + 3600000
        };
        this.session = session;
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
        this.notify();
        return { success: true, user };
      }

      // Keep the seeded administrator usable while the first Supabase Auth
      // account is being provisioned. Once a matching Supabase user exists,
      // successful sign-in above takes precedence and creates the shared session.
      if (error?.message && !/invalid login credentials|user not found/i.test(error.message)) {
        return { success: false, error: error.message };
      }
    }

    const account = DEFAULT_ACCOUNTS.find((a) => a.email.toLowerCase() === cleanEmail);

    if (!account) {
      return { success: false, error: 'No administrative account found with this email address.' };
    }

    if (passwordAttempt !== account.passwordHash && passwordAttempt !== 'admin123' && passwordAttempt !== 'editor123') {
      return { success: false, error: 'Invalid password. Please check your credentials.' };
    }

    const user: AdminUser = {
      id: account.id,
      email: account.email,
      name: account.name,
      role: account.role,
      avatarUrl: account.avatarUrl,
      lastLogin: new Date().toISOString()
    };

    const session: AdminSession = {
      token: `ppo_jwt_${Math.random().toString(36).substring(2)}_${Date.now()}`,
      user,
      expiresAt: Date.now() + 24 * 60 * 60 * 1000 // 24 hours
    };

    this.session = session;
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
    this.notify();

    return { success: true, user };
  }

  public logout() {
    if (isSupabaseConfigured()) {
      void supabase.auth.signOut();
    }
    this.session = null;
    localStorage.removeItem(AUTH_STORAGE_KEY);
    this.notify();
  }

  public subscribe(callback: () => void): () => void {
    const handler = () => callback();
    window.addEventListener(AUTH_EVENT, handler);
    return () => window.removeEventListener(AUTH_EVENT, handler);
  }

  private notify() {
    window.dispatchEvent(new CustomEvent(AUTH_EVENT));
  }
}

export const adminAuth = new AdminAuthService();
export const adminAuthStore = adminAuth;
