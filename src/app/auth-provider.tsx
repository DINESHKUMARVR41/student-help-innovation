'use client';

import { useUser } from '@/firebase/auth/use-user';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const { user, loading } = useUser();
  const router = useRouter();
  const pathname = usePathname();

  const isAuthPage = pathname === '/login' || pathname === '/register';
  const isAppPage = !isAuthPage;

  useEffect(() => {
    if (loading) {
      return;
    }
    
    if (!user && isAppPage) {
      router.push('/login');
    }
    
    if (user && isAuthPage) {
      router.push('/');
    }
  }, [user, loading, router, isAuthPage, isAppPage, pathname]);

  if (loading || (!user && isAppPage)) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <p>Loading...</p>
      </div>
    );
  }
  
  if (user && isAuthPage) {
     return (
      <div className="flex h-screen items-center justify-center bg-background">
        <p>Loading...</p>
      </div>
    );
  }

  return <>{children}</>;
}
