'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ArrowUp, ArrowDown, Plus, Trash2, Search } from 'lucide-react';

interface StockLog {
  _id: string;
  product: {
    _id: string;
    name: string;
  };
  user: {
    _id: string;
    name: string;
  };
  oldStock: number;
  newStock: number;
  action: string;
  createdAt: string;
}

export default function StockLogsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState<
    'all' | 'INCREASE' | 'DECREASE' | 'CREATE' | 'DELETE'
  >('all');
  const [logs, setLogs] = useState<StockLog[]>([]);

  const token =
    typeof window !== 'undefined' ? localStorage.getItem('token') : null;

  // 🔥 Fetch logs from backend
  useEffect(() => {
    const fetchLogs = async () => {
      try {
        const res = await fetch('http://localhost:8000/api/stocklogs', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
          cache: 'no-store',
        });

        const data = await res.json();

        if (data.logs && Array.isArray(data.logs)) {
          setLogs(data.logs);
        } else {
          setLogs([]);
        }
      } catch (err) {
        console.error(err);
        setLogs([]);
      }
    };

    if (token) fetchLogs();
  }, [token]);

const filteredLogs = logs.filter((log) => {
  const productName = log.product?.name || 'Unknown Product';
  const userName = log.user?.name || 'Unknown User';

  const matchesSearch =
    productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    userName.toLowerCase().includes(searchTerm.toLowerCase());

  const matchesFilter =
    filterType === 'all' || log.action === filterType;

  return matchesSearch && matchesFilter;
});
  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleString();

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'INCREASE':
        return <ArrowUp className="w-4 h-4 text-green-600" />;
      case 'DECREASE':
        return <ArrowDown className="w-4 h-4 text-orange-600" />;
      case 'CREATE':
        return <Plus className="w-4 h-4 text-primary" />;
      case 'DELETE':
        return <Trash2 className="w-4 h-4 text-destructive" />;
      default:
        return null;
    }
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'INCREASE':
        return 'text-green-600';
      case 'DECREASE':
        return 'text-orange-600';
      case 'CREATE':
        return 'text-primary';
      case 'DELETE':
        return 'text-destructive';
      default:
        return 'text-foreground';
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Stock Logs</h1>
        <p className="text-muted-foreground mt-2">
          History of stock changes
        </p>
      </div>

      <Card>
        <CardContent className="pt-6">
          <div className="relative">
            <Search className="absolute left-3 top-3 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by product or user..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Stock Changes</CardTitle>
          <CardDescription>
            {filteredLogs.length} log
            {filteredLogs.length !== 1 ? 's' : ''} found
          </CardDescription>
        </CardHeader>

        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-3 px-4">Product</th>
                  <th className="text-left py-3 px-4">Changed By</th>
                  <th className="text-center py-3 px-4">Old Stock</th>
                  <th className="text-center py-3 px-4">New Stock</th>
                  <th className="text-center py-3 px-4">Action</th>
                  <th className="text-left py-3 px-4">Timestamp</th>
                </tr>
              </thead>

              <tbody>
                {filteredLogs.length > 0 ? (
                  filteredLogs.map((log) => (
                    <tr key={log._id} className="border-b border-border">
                      <td className="py-4 px-4">
  {log.product?.name || 'Deleted Product'}
</td>

<td className="py-4 px-4">
  {log.user?.name || 'Deleted User'}
</td>
                      <td className="py-4 px-4 text-center">
                        {log.oldStock}
                      </td>
                      <td className="py-4 px-4 text-center font-semibold">
                        {log.newStock}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center gap-2">
                          {getActionIcon(log.action)}
                          <span
                            className={`font-medium ${getActionColor(
                              log.action
                            )}`}
                          >
                            {log.action}
                          </span>
                        </div>
                      </td>
                      <td className="py-4 px-4">
                        {formatDate(log.createdAt)}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="text-center py-8">
                      No logs found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}