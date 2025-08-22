import React, { useState, useEffect } from 'react';
import { Technician, Job, Invoice } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { 
  BarChart3,
  DollarSign,
  Clock,
  Star,
  TrendingUp,
  User,
  Award,
  Target
} from "lucide-react";

export default function TechnicianScorecard() {
  const [technicians, setTechnicians] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [invoices, setInvoices] = useState([]);
  const [selectedDivision, setSelectedDivision] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [techsData, jobsData, invoicesData] = await Promise.all([
        Technician.list(),
        Job.list(),
        Invoice.list()
      ]);
      setTechnicians(techsData);
      setJobs(jobsData);
      setInvoices(invoicesData);
    } catch (error) {
      console.error("Error loading scorecard data:", error);
    }
    setIsLoading(false);
  };

  const calculateTechStats = (techName) => {
    const techJobs = jobs.filter(job => job.assigned_technician === techName);
    const techInvoices = invoices.filter(invoice => {
      const job = jobs.find(j => j.id === invoice.job_id);
      return job?.assigned_technician === techName;
    });

    const totalRevenue = techInvoices
      .filter(inv => inv.status === 'paid')
      .reduce((sum, inv) => sum + (inv.total_amount || 0), 0);

    const completedJobs = techJobs.filter(job => job.status === 'completed').length;
    const avgJobValue = completedJobs > 0 ? totalRevenue / completedJobs : 0;
    const conversionRate = techJobs.length > 0 ? (completedJobs / techJobs.length) * 100 : 0;

    return {
      revenue: totalRevenue,
      totalJobs: techJobs.length,
      completedJobs,
      avgJobValue,
      conversionRate,
      // Mock additional metrics
      customerSatisfaction: 4.2 + Math.random() * 0.8,
      opportunities: Math.floor(Math.random() * 50) + 20
    };
  };

  const getPerformanceLevel = (value, benchmarks) => {
    if (value >= benchmarks.excellent) return { level: 'Excellent', color: 'bg-green-500' };
    if (value >= benchmarks.good) return { level: 'Good', color: 'bg-blue-500' };
    if (value >= benchmarks.fair) return { level: 'Fair', color: 'bg-yellow-500' };
    return { level: 'Needs Improvement', color: 'bg-red-500' };
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Technician Scorecards</h1>
            <p className="text-slate-600 mt-1">Track individual technician performance and key metrics</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedDivision} onValueChange={setSelectedDivision}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="All Divisions" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Divisions</SelectItem>
                <SelectItem value="plumbing">A- Plumbing Service</SelectItem>
                <SelectItem value="hvac">A- HVAC Service</SelectItem>
              </SelectContent>
            </Select>
            <Button className="bg-blue-600 hover:bg-blue-700">
              Change BU Mapping
            </Button>
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="lead-generation">Lead Generation</TabsTrigger>
            <TabsTrigger value="memberships">Memberships</TabsTrigger>
            <TabsTrigger value="productivity">Productivity</TabsTrigger>
            <TabsTrigger value="sales">Sales</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Technician Cards */}
      <div className="space-y-4">
        {isLoading ? (
          Array(3).fill(0).map((_, i) => (
            <Card key={i} className="p-6">
              <div className="animate-pulse space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
                  <div className="space-y-2">
                    <div className="h-5 bg-slate-200 rounded w-32"></div>
                    <div className="h-4 bg-slate-200 rounded w-24"></div>
                  </div>
                </div>
                <div className="grid grid-cols-6 gap-4">
                  {Array(6).fill(0).map((_, j) => (
                    <div key={j} className="h-16 bg-slate-200 rounded"></div>
                  ))}
                </div>
              </div>
            </Card>
          ))
        ) : (
          technicians.map(tech => {
            const stats = calculateTechStats(tech.name);
            const revenuePerf = getPerformanceLevel(stats.revenue, { excellent: 50000, good: 30000, fair: 15000 });
            const conversionPerf = getPerformanceLevel(stats.conversionRate, { excellent: 85, good: 70, fair: 50 });
            
            return (
              <Card key={tech.id} className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-slate-600" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{tech.name}</CardTitle>
                        <p className="text-slate-600">{tech.experience_level} • {tech.skills?.slice(0, 2).join(', ')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge className="bg-blue-100 text-blue-800">
                        <Star className="w-3 h-3 mr-1" />
                        {stats.customerSatisfaction.toFixed(1)}
                      </Badge>
                      <Badge className={`${revenuePerf.color} text-white`}>
                        {revenuePerf.level}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-6 gap-4">
                    <div className="text-center p-3 bg-slate-50 rounded-lg">
                      <div className="text-2xl font-bold text-slate-900">
                        ${stats.revenue.toLocaleString()}
                      </div>
                      <div className="text-sm text-slate-600">Revenue</div>
                      <Progress value={Math.min((stats.revenue / 60000) * 100, 100)} className="mt-2" />
                    </div>
                    
                    <div className="text-center p-3 bg-slate-50 rounded-lg">
                      <div className="text-2xl font-bold text-slate-900">
                        ${stats.avgJobValue.toLocaleString()}
                      </div>
                      <div className="text-sm text-slate-600">Total Job Avg.</div>
                      <Progress value={Math.min((stats.avgJobValue / 2000) * 100, 100)} className="mt-2" />
                    </div>
                    
                    <div className="text-center p-3 bg-slate-50 rounded-lg">
                      <div className="text-2xl font-bold text-slate-900">
                        ${stats.avgJobValue.toLocaleString()}
                      </div>
                      <div className="text-sm text-slate-600">Opp. Job Avg.</div>
                      <Progress value={Math.min((stats.avgJobValue / 2000) * 100, 100)} className="mt-2" />
                    </div>
                    
                    <div className="text-center p-3 bg-slate-50 rounded-lg">
                      <div className="text-2xl font-bold text-slate-900">
                        {stats.conversionRate.toFixed(0)}%
                      </div>
                      <div className="text-sm text-slate-600">Opp. Conversion Rate</div>
                      <Progress value={stats.conversionRate} className="mt-2" />
                    </div>
                    
                    <div className="text-center p-3 bg-slate-50 rounded-lg">
                      <div className="text-2xl font-bold text-slate-900">
                        {stats.opportunities}
                      </div>
                      <div className="text-sm text-slate-600"># Opps</div>
                      <Progress value={Math.min((stats.opportunities / 100) * 100, 100)} className="mt-2" />
                    </div>
                    
                    <div className="text-center p-3 bg-slate-50 rounded-lg">
                      <div className="text-2xl font-bold text-slate-900">
                        {stats.completedJobs}
                      </div>
                      <div className="text-sm text-slate-600">Converted Jobs</div>
                      <div className="flex items-center justify-center gap-1 mt-2">
                        <Award className="w-4 h-4 text-yellow-500" />
                        <span className="text-xs text-slate-600">Top Performer</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 pt-4 border-t flex items-center justify-between">
                    <div className="text-sm text-slate-600">
                      Customer Satisfaction: {stats.customerSatisfaction.toFixed(1)}/5.0
                    </div>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>

      {/* Summary Card */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <BarChart3 className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900 mb-2">Technician Scorecard Features</h3>
              <p className="text-blue-800 text-sm mb-3">
                The Modular Dashboards section allows you to filter from a variety of different pre-made dashboards to view, adjust metrics to specific time periods, or drill into specific business units.
              </p>
              <p className="text-blue-700 text-sm">
                Below this section, are real-time snapshots of business metrics and include revenue trends, sales numbers, booking and conversion rates, and other key performance indicators (KPIs).
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}