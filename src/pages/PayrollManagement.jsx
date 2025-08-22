
import React, { useState, useEffect } from 'react';
import { Technician, Job } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { 
  DollarSign,
  Clock,
  User,
  Settings,
  Calendar,
  Download,
  Edit,
  CheckCircle2
} from "lucide-react";

function SettingsPlaceholder({title}) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>{title}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-slate-500">Configuration settings for {title.toLowerCase()} will be available here.</p>
            </CardContent>
        </Card>
    )
}

export default function PayrollManagement() {
  const [technicians, setTechnicians] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [selectedPeriod, setSelectedPeriod] = useState('current');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [techsData, jobsData] = await Promise.all([
        Technician.list(),
        Job.list()
      ]);
      setTechnicians(techsData);
      setJobs(jobsData);
    } catch (error) {
      console.error("Error loading payroll data:", error);
    }
    setIsLoading(false);
  };

  const calculatePayrollData = (techName) => {
    const techJobs = jobs.filter(job => 
      job.assigned_technician === techName && 
      job.status === 'completed'
    );
    
    const regularHours = Math.min(40, techJobs.length * 8); // Mock regular hours
    const overtimeHours = Math.max(0, (techJobs.length * 8) - 40);
    const hourlyRate = 25; // Mock hourly rate
    const regularPay = regularHours * hourlyRate;
    const overtimePay = overtimeHours * hourlyRate * 1.5;
    const commissions = techJobs.length * 50; // Mock commission per job
    const totalPay = regularPay + overtimePay + commissions;

    return {
      regularHours,
      overtimeHours,
      hourlyRate,
      regularPay,
      overtimePay,
      commissions,
      totalPay,
      jobsCompleted: techJobs.length
    };
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Payroll Management</h1>
            <p className="text-slate-600 mt-1">Manage employee payroll settings and track performance pay</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedPeriod} onValueChange={setSelectedPeriod}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Pay Period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="current">Current Pay Period</SelectItem>
                <SelectItem value="last">Last Pay Period</SelectItem>
                <SelectItem value="ytd">Year to Date</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export Payroll
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
              <Settings className="w-4 h-4" />
              Payroll Settings
            </Button>
          </div>
        </div>

        <Tabs defaultValue="overview" className="w-full">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="employee-settings">Employee Settings</TabsTrigger>
            <TabsTrigger value="overtime">Overtime Settings</TabsTrigger>
            <TabsTrigger value="timesheets">Timesheet Codes</TabsTrigger>
          </TabsList>
          <TabsContent value="overview" className="mt-6">
              {/* Payroll Overview */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card>
                  <CardContent className="p-4 text-center">
                    <DollarSign className="w-8 h-8 mx-auto mb-2 text-green-600" />
                    <div className="text-2xl font-bold text-slate-900">
                      ${technicians.reduce((sum, tech) => sum + calculatePayrollData(tech.name).totalPay, 0).toLocaleString()}
                    </div>
                    <div className="text-sm text-slate-600">Total Payroll</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                    <div className="text-2xl font-bold text-slate-900">
                      {technicians.reduce((sum, tech) => sum + calculatePayrollData(tech.name).regularHours, 0)}
                    </div>
                    <div className="text-sm text-slate-600">Regular Hours</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <Clock className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                    <div className="text-2xl font-bold text-slate-900">
                      {technicians.reduce((sum, tech) => sum + calculatePayrollData(tech.name).overtimeHours, 0)}
                    </div>
                    <div className="text-sm text-slate-600">Overtime Hours</div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardContent className="p-4 text-center">
                    <User className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                    <div className="text-2xl font-bold text-slate-900">{technicians.length}</div>
                    <div className="text-sm text-slate-600">Active Employees</div>
                  </CardContent>
                </Card>
              </div>

              {/* Employee Payroll Table */}
              <Card className="mt-6">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>Employee Payroll Summary</span>
                    <Badge className="bg-green-100 text-green-800">
                      <CheckCircle2 className="w-3 h-3 mr-1" />
                      Ready to Process
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Employee</TableHead>
                          <TableHead>Regular Hours</TableHead>
                          <TableHead>Overtime Hours</TableHead>
                          <TableHead>Regular Pay</TableHead>
                          <TableHead>Overtime Pay</TableHead>
                          <TableHead>Commissions</TableHead>
                          <TableHead>Total Pay</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {isLoading ? (
                          Array(4).fill(0).map((_, i) => (
                            <TableRow key={i}>
                              <TableCell><div className="h-4 bg-slate-200 rounded animate-pulse"></div></TableCell>
                              <TableCell><div className="h-4 bg-slate-200 rounded animate-pulse"></div></TableCell>
                              <TableCell><div className="h-4 bg-slate-200 rounded animate-pulse"></div></TableCell>
                              <TableCell><div className="h-4 bg-slate-200 rounded animate-pulse"></div></TableCell>
                              <TableCell><div className="h-4 bg-slate-200 rounded animate-pulse"></div></TableCell>
                              <TableCell><div className="h-4 bg-slate-200 rounded animate-pulse"></div></TableCell>
                              <TableCell><div className="h-4 bg-slate-200 rounded animate-pulse"></div></TableCell>
                              <TableCell><div className="h-4 bg-slate-200 rounded animate-pulse"></div></TableCell>
                            </TableRow>
                          ))
                        ) : (
                          technicians.map(tech => {
                            const payrollData = calculatePayrollData(tech.name);
                            return (
                              <TableRow key={tech.id}>
                                <TableCell>
                                  <div className="font-medium text-slate-900">{tech.name}</div>
                                  <div className="text-sm text-slate-500">{tech.experience_level}</div>
                                </TableCell>
                                <TableCell>{payrollData.regularHours}h</TableCell>
                                <TableCell>{payrollData.overtimeHours}h</TableCell>
                                <TableCell>${payrollData.regularPay.toLocaleString()}</TableCell>
                                <TableCell>${payrollData.overtimePay.toLocaleString()}</TableCell>
                                <TableCell>${payrollData.commissions.toLocaleString()}</TableCell>
                                <TableCell className="font-semibold">
                                  ${payrollData.totalPay.toLocaleString()}
                                </TableCell>
                                <TableCell>
                                  <Button variant="ghost" size="icon">
                                    <Edit className="w-4 h-4" />
                                  </Button>
                                </TableCell>
                              </TableRow>
                            );
                          })
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
          </TabsContent>
           <TabsContent value="employee-settings" className="mt-6">
                <SettingsPlaceholder title="Employee Payroll Settings" />
            </TabsContent>
            <TabsContent value="overtime" className="mt-6">
                <SettingsPlaceholder title="Overtime Settings" />
            </TabsContent>
            <TabsContent value="timesheets" className="mt-6">
                <SettingsPlaceholder title="Timesheet Codes" />
            </TabsContent>
        </Tabs>
      </div>

      {/* Payroll Management Info */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <DollarSign className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900 mb-2">Payroll Management</h3>
              <p className="text-blue-800 text-sm mb-3">
                With our operation management tools, you'll always have control of how your business operates with ServiceTitan. Use configurable payroll settings to manage performance pay for your team, from sales technicians to installers to service and maintenance techs.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">Features Include:</h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Automated time tracking integration</li>
                    <li>• Customizable overtime calculations</li>
                    <li>• Commission and bonus tracking</li>
                    <li>• Performance-based pay structures</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">Integration Benefits:</h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Direct export to payroll providers</li>
                    <li>• Real-time cost tracking</li>
                    <li>• Compliance reporting tools</li>
                    <li>• Multi-location support</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
