'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { LogOut, User } from 'lucide-react';

interface NavbarProps {
  userEmail: string;
  userRole: 'ADMIN' | 'STAFF';
}

export function Navbar({ userEmail, userRole }: NavbarProps) {
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem('auth');
    router.push('/auth');
  };

  const getRoleBadgeColor = (role: string) => {
    return role === 'ADMIN'
      ? 'bg-primary/10 text-primary'
      : 'bg-secondary/50 text-foreground';
  };

  return (
    <nav className="border-b border-border bg-card">
      <div className="px-6 py-4 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Workspace</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
              <User className="w-4 h-4 text-primary" />
            </div>
            <div className="text-sm hidden md:block">
              <p className="font-medium text-foreground">{userEmail}</p>
              <p className="text-xs text-muted-foreground">{userRole}</p>
            </div>
          </div>

          <div className={`px-3 py-1 rounded-full text-xs font-medium ${getRoleBadgeColor(userRole)}`}>
            {userRole}
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={handleLogout}
            className="text-foreground hover:bg-secondary"
          >
            <LogOut className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </nav>
  );
}
