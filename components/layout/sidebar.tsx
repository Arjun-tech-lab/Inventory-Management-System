'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, Package, History, Settings, ChevronLeft, Menu } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

interface SidebarProps {
  role: 'ADMIN' | 'STAFF';
}

export function Sidebar({ role }: SidebarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);

  const navItems = [
    {
      label: 'Dashboard',
      href: '/dashboard',
      icon: LayoutDashboard,
    },
    {
      label: 'Products',
      href: '/dashboard/products',
      icon: Package,
    },
    {
      label: 'Stock Logs',
      href: '/dashboard/logs',
      icon: History,
    },
    ...(role === 'ADMIN'
      ? [
          {
            label: 'Admin Panel',
            href: '/dashboard/admin',
            icon: Settings,
          },
        ]
      : []),
  ];

  const isActive = (href: string) => pathname === href;

  return (
    <>
      {/* Mobile toggle button */}
      <Button
        variant="ghost"
        size="icon"
        className="fixed top-4 left-4 z-40 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Menu className="w-5 h-5" />
      </Button>

      {/* Sidebar overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed left-0 top-0 h-screen bg-sidebar border-r border-sidebar-border w-64 z-40 transform transition-transform duration-200 md:relative md:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-sidebar-primary/20 flex items-center justify-center">
                <div className="w-5 h-5 rounded bg-sidebar-primary" />
              </div>
              <h1 className="text-lg font-semibold text-sidebar-foreground">Inventory</h1>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsOpen(false)}
              >
                <div
                  className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive(item.href)
                      ? 'bg-sidebar-primary/10 text-sidebar-primary font-medium'
                      : 'text-sidebar-foreground hover:bg-sidebar-accent'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </div>
              </Link>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-sidebar-border text-xs text-sidebar-foreground/60">
            <p>© 2024 Inventory Manager</p>
          </div>
        </div>
      </aside>

      {/* Close button on sidebar for mobile */}
      {isOpen && (
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4 z-50 md:hidden"
          onClick={() => setIsOpen(false)}
        >
          <ChevronLeft className="w-5 h-5" />
        </Button>
      )}
    </>
  );
}
