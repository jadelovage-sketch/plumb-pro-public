import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from '@/components/ui/skeleton';

export default function TechnicianScorecard({ jobs, isLoading }) {
    const scorecardData = jobs.reduce((acc, job) => {
        if (!job.assigned_technician) return acc;
        if (!acc[job.assigned_technician]) {
            acc[job.assigned_technician] = { jobs: 0, revenue: 0 };
        }
        acc[job.assigned_technician].jobs += 1;
        if (job.status === 'completed' && job.total_cost) {
            acc[job.assigned_technician].revenue += job.total_cost;
        }
        return acc;
    }, {});

    const tableData = Object.entries(scorecardData).map(([name, data]) => ({ name, ...data }));
    
    return (
        <Card className="shadow-sm">
            <CardHeader>
                <CardTitle>Technician Scorecards</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Technician</TableHead>
                            <TableHead>Jobs Assigned</TableHead>
                            <TableHead>Total Revenue</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {isLoading ? (
                            Array(3).fill(0).map((_, i) => (
                                <TableRow key={i}>
                                    <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                                    <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                                    <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                                </TableRow>
                            ))
                        ) : tableData.map(tech => (
                            <TableRow key={tech.name}>
                                <TableCell>{tech.name}</TableCell>
                                <TableCell>{tech.jobs}</TableCell>
                                <TableCell>${tech.revenue.toLocaleString()}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    );
}