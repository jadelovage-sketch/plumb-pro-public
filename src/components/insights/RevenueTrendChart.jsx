import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function RevenueTrendChart({ invoices, isLoading }) {
    const data = Array.from({ length: 12 }, (_, i) => {
        const d = new Date();
        d.setMonth(d.getMonth() - (11 - i));
        return { name: d.toLocaleString('default', { month: 'short' }), Revenue: 0 };
    });

    if (!isLoading) {
        invoices.forEach(invoice => {
            if (invoice.status === 'paid' && invoice.payment_date) {
                const monthIndex = new Date(invoice.payment_date).getMonth();
                const year = new Date(invoice.payment_date).getFullYear();
                const currentYear = new Date().getFullYear();
                if(year === currentYear || year === currentYear - 1){
                    const chartMonth = data.find(d => new Date(2000, data.indexOf(d)).getMonth() === monthIndex);
                    if(chartMonth) {
                       chartMonth.Revenue += invoice.total_amount;
                    }
                }
            }
        });
    }


    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Revenue</CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading ? <Skeleton className="h-[300px] w-full" /> : (
                    <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <XAxis dataKey="name" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                            <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${(value/1000)}k`} />
                            <Tooltip cursor={{fill: 'rgba(241, 245, 249, 0.5)'}} contentStyle={{background: '#fff', border: '1px solid #e2e8f0', borderRadius: '0.5rem'}}/>
                            <Bar dataKey="Revenue" fill="#1e3a8a" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                )}
            </CardContent>
        </Card>
    );
}