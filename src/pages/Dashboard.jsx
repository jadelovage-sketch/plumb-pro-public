
import React, { useState, useEffect } from "react";
import { Job, Customer, Technician, Invoice, Subscription } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  BarChart3,
  DollarSign,
  Users,
  Calendar,
  TrendingUp,
  Clock,
  MapPin,
  Wrench,
  AlertTriangle,
  CheckCircle2
} from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";

import StatsCard from "../components/dashboard/StatsCard";
import RecentJobs from "../components/dashboard/RecentJobs";
import TechnicianStatus from "../components/dashboard/TechnicianStatus";
import RevenueChart from "../components/dashboard/RevenueChart";

export default function Dashboard() {
  const [jobs, setJobs] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [subscription, setSubscription] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      // Fetching data sequentially to avoid network errors from concurrent requests
      const jobsData = await Job.list('-created_date', 20);
      const customersData = await Customer.list('-created_date', 10);
      const techniciansData = await Technician.list();
      const invoicesData = await Invoice.list('-created_date', 10);
      const subscriptionData = await Subscription.list(undefined, 1);
      
      setJobs(jobsData);
      setCustomers(customersData);
      setTechnicians(techniciansData);
      setInvoices(invoicesData);
      setSubscription(subscriptionData[0] || null);
    } catch (error) {
      console.error("Error loading dashboard data:", error);
    }
    setIsLoading(false);
  };

  const todaysJobs = jobs.filter(job => {
    const today = new Date().toISOString().split('T')[0];
    return job.scheduled_date?.split('T')[0] === today;
  });

  const monthlyRevenue = invoices
    .filter(inv => inv.status === 'paid')
    .reduce((sum, inv) => sum + (inv.total_amount || 0), 0);

  const pendingJobs = jobs.filter(job => job.status === 'scheduled').length;
  const completedJobs = jobs.filter(job => job.status === 'completed').length;

  return (
    <div className="p-6 space-y-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <p className="text-slate-600 mt-1">Welcome back! Here's your business overview.</p>
        </div>
        <div className="flex gap-3">
          <Link to={createPageUrl("Schedule")}>
            <Button variant="outline" className="gap-2">
              <Calendar className="w-4 h-4" />
              Schedule
            </Button>
          </Link>
          <Link to={createPageUrl("TechApp")}>
            <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 gap-2">
              <Wrench className="w-4 h-4" />
              Tech App
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Today's Jobs"
          value={todaysJobs.length}
          icon={Calendar}
          color="blue"
          trend="+12% from yesterday"
        />
        <StatsCard
          title="Monthly Revenue"
          value={`$${monthlyRevenue.toLocaleString()}`}
          icon={DollarSign}
          color="green"
          trend="+23% this month"
        />
        <StatsCard
          title="Active Customers"
          value={customers.length}
          icon={Users}
          color="purple"
          trend="+5 new this week"
        />
        <StatsCard
          title="Completed Jobs"
          value={completedJobs}
          icon={CheckCircle2}
          color="orange"
          trend={`${pendingJobs} pending`}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <RevenueChart invoices={invoices} isLoading={isLoading} />
          <RecentJobs jobs={jobs} isLoading={isLoading} />
        </div>

        <div className="space-y-6">
          <TechnicianStatus technicians={technicians} jobs={jobs} isLoading={isLoading} />
          
          {/* Subscription Status */}
          <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900 flex items-center gap-2">
                <BarChart3 className="w-5 h-5" />
                Subscription Status
              </CardTitle>
            </CardHeader>
            <CardContent>
              {subscription ? (
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-700 font-medium">Plan</span>
                    <span className="font-bold text-blue-900 capitalize">
                      {subscription.plan_name}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-700 font-medium">Monthly</span>
                    <span className="font-bold text-blue-900">
                      ${subscription.monthly_price}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-blue-700 font-medium">Status</span>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                      subscription.status === 'active' ? 'bg-green-100 text-green-800' :
                      subscription.status === 'trial' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-red-100 text-red-800'
                    }`}>
                      {subscription.status}
                    </span>
                  </div>
                </div>
              ) : (
                <div className="text-center py-4">
                  <p className="text-blue-700 mb-3">No active subscription</p>
                  <Link to={createPageUrl("Billing")}>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      Choose Plan
                    </Button>
                  </Link>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
