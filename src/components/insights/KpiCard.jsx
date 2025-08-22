import React from 'react';
import { HelpCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function KpiCard({ title, value, isMocked, isLoading }) {
  if (isLoading) {
    return (
        <Card className="shadow-sm">
            <CardContent className="p-4">
                <Skeleton className="h-4 w-3/4 mb-2" />
                <Skeleton className="h-8 w-1/2" />
            </CardContent>
        </Card>
    )
  }
  
  return (
    <Card className="shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-center justify-between text-sm text-slate-500 mb-1">
          <span>{title}</span>
          {isMocked && <HelpCircle className="w-4 h-4 text-slate-400" title="This is a sample metric" />}
        </div>
        <p className="text-2xl font-bold text-slate-800">{value}</p>
      </CardContent>
    </Card>
  );
}