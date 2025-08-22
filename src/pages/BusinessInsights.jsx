import React, { useState, useEffect } from 'react';
import { Job, Invoice } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Info, HelpCircle } from "lucide-react";
import KpiCard from '../components/insights/KpiCard';
import RevenueTrendChart from '../components/insights/RevenueTrendChart';
import TechnicianScorecard from '../components/insights/TechnicianScorecard';
import { Skeleton } from '@/components/ui/skeleton';

export default function BusinessInsights() {
  const [jobs, setJobs] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      setIsLoading(true);
      const [jobsData, invoicesData] = await Promise.all([
        Job.list(),
        Invoice.list()
      ]);
      setJobs(jobsData);
      setInvoices(invoicesData);
      setIsLoading(false);
    }
    loadData();
  }, []);

  const totalRevenue = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + (inv.total_amount || 0), 0);
  
  const opportunityJobAvg = jobs.length > 0
    ? jobs.reduce((sum, job) => sum + (job.total_cost || 0), 0) / jobs.length
    : 0;

  return (
    <div className="p-6 space-y-6">
      <div className="bg-white p-4 rounded-xl shadow-sm border flex justify-between items-center">
        <div>
            <h1 className="text-2xl font-bold text-slate-800">Dashboard filters and controls</h1>
            <p className="text-slate-500 mt-1">Filter by date, metrics, and business units to drill down into performance.</p>
        </div>
        <div className="flex gap-2">
            <Button variant="outline">Month Trend</Button>
            <Button variant="ghost">Week Trend</Button>
        </div>
      </div>

      <RevenueTrendChart invoices={invoices} isLoading={isLoading} />
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        <KpiCard title="Total Revenue" value={`$${totalRevenue.toLocaleString('en-US', {maximumFractionDigits:0})}`} isLoading={isLoading} />
        <KpiCard title="Opportunity Job Avg." value={`$${opportunityJobAvg.toLocaleString('en-US', {maximumFractionDigits:0})}`} isLoading={isLoading} />
        <KpiCard title="Call Booking Rate" value="77%" isMocked isLoading={isLoading} />
        <KpiCard title="Total Conversion Rate" value="67%" isMocked isLoading={isLoading} />
        <KpiCard title="Customer Satisfaction" value="4.7" isMocked isLoading={isLoading} />
      </div>

      <TechnicianScorecard jobs={jobs} isLoading={isLoading} />
      
    </div>
  );
}