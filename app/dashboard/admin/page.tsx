'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AlertCircle } from 'lucide-react';
import { useAuth } from '@/hooks/use-auth';

export default function AdminPanel() {
  const router = useRouter();
  const { role } = useAuth();
  const [stats, setStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (role === "ADMIN") {
      fetch("http://localhost:8000/api/admin/stats", {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("token")}`,
        },
      })
        .then(res => res.json())
        .then(data => {
          setStats(data);
          setLoading(false);
        })
        .catch(err => {
          console.error(err);
          setLoading(false);
        });
    }
  }, [role]);

  useEffect(() => {
    if (role && role !== 'ADMIN') {
      router.push('/dashboard');
    }
  }, [role, router]);

  if (role !== 'ADMIN') {
    return null;
  }

  if (loading) {
    return (
      <div className="p-6">
        <p className="text-muted-foreground">Loading admin statistics...</p>
      </div>
    );
  }

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-foreground">Admin Panel</h1>
        <p className="text-muted-foreground mt-2">
          Administrative controls and system settings
        </p>
      </div>

      {/* Admin Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* User Management */}
        <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">User Management</CardTitle>
            <CardDescription>Manage system users and permissions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Create, edit, and manage user accounts. Control role assignments and access levels.
            </p>
            <div className="p-4 rounded-lg bg-secondary/30 border border-border">
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">
                  Total Users: {stats?.totalUsers ?? 0}
                </p>
                <p className="text-sm font-medium text-foreground">
                  Admin: {stats?.totalAdmins ?? 0}
                </p>
                <p className="text-sm font-medium text-foreground">
                  Staff: {stats?.totalStaff ?? 0}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* System Settings */}
        <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">System Settings</CardTitle>
            <CardDescription>Configure system-wide preferences</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Adjust system settings, inventory rules, and notification preferences.
            </p>
            <div className="p-4 rounded-lg bg-secondary/30 border border-border">
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">
                  Low Stock Alert: 10 items
                </p>
                <p className="text-sm font-medium text-foreground">
                  Backup Schedule: Daily
                </p>
                <p className="text-sm font-medium text-foreground">
                  Log Retention: 90 days
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Reports & Analytics */}
        <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">Reports & Analytics</CardTitle>
            <CardDescription>View system reports and analytics</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Generate and download comprehensive inventory and activity reports.
            </p>
            <div className="p-4 rounded-lg bg-secondary/30 border border-border">
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">
                  Total Transactions: {stats?.totalTransactions ?? 0}
                </p>
                <p className="text-sm font-medium text-foreground">
                  Total Products: {stats?.totalProducts ?? 0}
                </p>
                <p className="text-sm font-medium text-foreground">
                  System Health: Good
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Backup & Security */}
        <Card className="border-0 shadow-sm hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-lg">Backup & Security</CardTitle>
            <CardDescription>Data backup and security options</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              Manage database backups, security certificates, and access logs.
            </p>
            <div className="p-4 rounded-lg bg-secondary/30 border border-border">
              <div className="space-y-2">
                <p className="text-sm font-medium text-foreground">
                  Last Backup: Feb 20, 2024
                </p>
                <p className="text-sm font-medium text-foreground">
                  Security Status: Secure
                </p>
                <p className="text-sm font-medium text-foreground">
                  SSL Certificate: Valid
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>

      {/* Info Card */}
      <Card className="border-0 shadow-sm bg-primary/5 border border-primary/20">
        <CardContent className="pt-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-foreground">Admin Features in Development</p>
            <p className="text-sm text-muted-foreground mt-1">
              This is a demonstration admin panel showing typical admin controls.
              Full administrative features including user management, system settings,
              and advanced analytics would be implemented in a production system.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}