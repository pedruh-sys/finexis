import { useState, useEffect, createContext, useContext, ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Session, User } from "@supabase/supabase-js";

type UserRole = "admin" | "manager" | "viewer";

interface AuthContextType {
  user: User | null;
  roles: UserRole[];
  loading: boolean;
  hasRole: (role: UserRole) => boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  roles: [],
  loading: true,
  hasRole: () => false,
  signOut: async () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [roles, setRoles] = useState<UserRole[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchRoles = async (userId: string) => {
    try {
      const { data, error } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", userId);
      if (error) {
        console.error("Error fetching roles:", error);
        setRoles([]);
        return;
      }
      setRoles((data || []).map((r: any) => r.role as UserRole));
    } catch (err) {
      console.error("Exception fetching roles:", err);
      setRoles([]);
    }
  };

  useEffect(() => {
    let mounted = true;
    let initialSessionHandled = false;

    const applySession = async (session: Session | null) => {
      if (!mounted) return;

      const u = session?.user ?? null;
      setUser(u);

      if (u) {
        await fetchRoles(u.id);
      } else {
        setRoles([]);
      }

      if (mounted) {
        setLoading(false);
      }
    };

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      initialSessionHandled = true;
      // Avoid awaiting Supabase calls directly in onAuthStateChange callback.
      setTimeout(() => {
        void applySession(session);
      }, 0);
    });

    // Fallback: if onAuthStateChange doesn't fire quickly, handle it
    const timeout = setTimeout(() => {
      if (initialSessionHandled) return;

      void supabase.auth
        .getSession()
        .then(({ data: { session } }) => applySession(session))
        .catch(() => {
          if (mounted) setLoading(false);
        });
    }, 1000);

    return () => {
      mounted = false;
      subscription.unsubscribe();
      clearTimeout(timeout);
    };
  }, []);

  const hasRole = (role: UserRole) => roles.includes(role);

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setRoles([]);
  };

  return (
    <AuthContext.Provider value={{ user, roles, loading, hasRole, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
