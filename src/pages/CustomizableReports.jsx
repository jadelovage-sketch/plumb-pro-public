
import React, { useState, useEffect } from 'react';
import { Job, Customer, Technician, Invoice } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge"; // Added Badge import
import { 
  FileText,
  Download,
  Plus,
  Search,
  Settings,
  BarChart3,
  Calendar,
  Filter,
  Eye
} from "lucide-react";
import { format } from "date-fns";

const ReportResultsTable = ({ data, config }) => {
    if (!config || !data || data.length === 0) {
        return <p className="text-center text-slate-500 py-8">No data to display. Please generate a report with selected columns.</p>;
    }

    const { columns } = config;

    const columnDefs = {
        'title': { header: 'Job Title', cell: (job) => job.title },
        'status': { header: 'Status', cell: (job) => <Badge variant={job.status === 'completed' ? 'success' : job.status === 'scheduled' ? 'default' : 'secondary'}>{job.status}</Badge> },
        'priority': { header: 'Priority', cell: (job) => <Badge variant="secondary">{job.priority}</Badge> },
        'scheduled_date': { header: 'Scheduled Date', cell: (job) => job.scheduled_date ? format(new Date(job.scheduled_date), 'P p') : 'N/A' },
        'assigned_technician': { header: 'Technician', cell: (job) => job.assigned_technician || 'Unassigned' },
        'total_cost': { header: 'Total Cost', cell: (job) => `$${job.total_cost?.toFixed(2) || '0.00'}` },
    };
    
    // A simplified mapping from the checkbox ID to the column definition key
    const idToKeyMap = {
        'total-jobs-booked': ['title', 'status', 'scheduled_date', 'assigned_technician'],
        'booked-jobs-completed': ['title', 'status', 'total_cost', 'scheduled_date'],
        'wip-jobs': ['title', 'status', 'assigned_technician', 'priority'],
        'jobs-on-hold': ['title', 'status', 'priority'],
        'booked-jobs-cancelled': ['title', 'status'],
        'booked-jobs-recalled': ['title', 'status', 'assigned_technician'],
        // Add mappings for other columns as needed based on availableColumns
        'manual-calls-booked': ['title'],
        'online-bookings': ['title'],
        'booked-jobs-by-call': ['title'],
        'inbound-calls-booked': ['title'],
        'unique-inbound-calls': ['title'],
        'inbound-booking-rate': ['title'],
    };

    let displayColumnKeys = [];
    columns.forEach(id => {
        if(idToKeyMap[id]) {
            displayColumnKeys.push(...idToKeyMap[id]);
        }
    });
    displayColumnKeys = [...new Set(displayColumnKeys)]; // Remove duplicates
    
    if (displayColumnKeys.length === 0) {
        return <p className="text-center text-slate-500 py-8">No columns selected for display. Please select columns and generate the report.</p>;
    }

    return (
        <Table>
            <TableHeader>
                <TableRow>
                    {displayColumnKeys.map(key => <TableHead key={key}>{columnDefs[key]?.header}</TableHead>)}
                </TableRow>
            </TableHeader>
            <TableBody>
                {data.map(job => (
                    <TableRow key={job.id}>
                        {displayColumnKeys.map(key => <TableCell key={key}>{columnDefs[key]?.cell(job)}</TableCell>)}
                    </TableRow>
                ))}
            </TableBody>
        </Table>
    );
};


export default function CustomizableReports() {
  const [selectedReportType, setSelectedReportType] = useState('jobs');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedColumns, setSelectedColumns] = useState([]);
  const [isCreateReportOpen, setIsCreateReportOpen] = useState(false);
  const [reportData, setReportData] = useState([]);
  const [generatedReportConfig, setGeneratedReportConfig] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const reportTypes = [
    { id: 'technicians', name: 'Technicians', icon: 'user' },
    { id: 'jobs', name: 'Jobs', icon: 'wrench' },
    { id: 'business-units', name: 'Business Units', icon: 'building' },
    { id: 'accounting', name: 'Accounting', icon: 'calculator' },
    { id: 'job-costing', name: 'Job Costing & Inventory', icon: 'package' },
    { id: 'sales-opportunities', name: 'Sales, Opportunities and Revenue', icon: 'trending-up' },
    { id: 'marketing', name: 'Marketing', icon: 'megaphone' },
    { id: 'lead-generation', name: 'Lead Generation', icon: 'users' },
    { id: 'memberships', name: 'Memberships', icon: 'card' },
    { id: 'customers', name: 'Customers', icon: 'user-check' },
    { id: 'calls', name: 'Calls', icon: 'phone' },
    { id: 'estimates', name: 'Estimates', icon: 'file-text' }
  ];

  const reportTemplates = [
    { id: 'month-analysis', name: 'Month-over-Month Analysis', category: 'Business Units' },
    { id: 'office-audit', name: 'Office Audit Trail', category: 'Accounting' },
    { id: 'office-performance', name: 'Office Performance', category: 'Business Units' },
    { id: 'project-costing', name: 'Project Job Costing', category: 'Job Costing & Inventory' },
    { id: 'recurring-events', name: 'Recurring Service Events', category: 'Sales, Opportunities and Revenue' },
    { id: 'technician-performance', name: 'Technician Performance', category: 'Technicians' },
    { id: 'timesheets', name: 'Timesheets', category: 'Technicians' }
  ];

  const availableColumns = {
    'Campaign Summary': [
      { id: 'manual-calls-booked', name: 'Manual Calls Booked', category: 'JOB TOTALS' },
      { id: 'online-bookings', name: 'Online Bookings', category: 'JOB TOTALS' },
      { id: 'booked-jobs-by-call', name: 'Booked Jobs By Call', category: 'JOB TOTALS' },
      { id: 'inbound-calls-booked', name: 'Inbound Calls Booked', category: 'JOB TOTALS' },
      { id: 'unique-inbound-calls', name: 'Unique Inbound Calls Booked', category: 'JOB TOTALS' },
      { id: 'inbound-booking-rate', name: 'Inbound Booking Rate', category: 'JOB TOTALS' },
      { id: 'total-jobs-booked', name: 'Total Jobs Booked', category: 'JOB TOTALS', selected: true },
      { id: 'booked-jobs-completed', name: 'Booked Jobs Completed', category: 'JOB TOTALS' },
      { id: 'wip-jobs', name: 'WIP Jobs', category: 'JOB TOTALS' },
      { id: 'jobs-on-hold', name: 'Jobs on Hold', category: 'JOB TOTALS' },
      { id: 'booked-jobs-cancelled', name: 'Booked Jobs Cancelled', category: 'JOB TOTALS' },
      { id: 'booked-jobs-recalled', name: 'Booked Jobs Recalled', category: 'JOB TOTALS' }
    ]
  };

  // Removed useEffect that was previously here, as generateReport now explicitly triggers data load

  const loadReportData = async () => {
    setIsLoading(true);
    setReportData([]); // Clear previous data
    try {
      const jobs = await Job.list();
      setReportData(jobs);
    } catch (error) {
      console.error("Error loading report data:", error);
    }
    setIsLoading(false);
  };

  const handleColumnToggle = (columnId, checked) => {
    if (checked) {
      setSelectedColumns([...selectedColumns, columnId]);
    } else {
      setSelectedColumns(selectedColumns.filter(id => id !== columnId));
    }
  };

  const generateReport = () => {
    loadReportData();
    setGeneratedReportConfig({ columns: selectedColumns });
    setIsCreateReportOpen(false);
  };

  // Set initial selected columns for the Campaign Summary to "Total Jobs Booked"
  useEffect(() => {
    const initialSelected = availableColumns['Campaign Summary']
        .filter(col => col.selected)
        .map(col => col.id);
    setSelectedColumns(initialSelected);
  }, []); // Run only once on mount

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Customizable Reports</h1>
            <p className="text-slate-600 mt-1">Create custom reports for all aspects of your business with the report builder</p>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" className="gap-2">
              <Download className="w-4 h-4" />
              Export Report
            </Button>
            <Dialog open={isCreateReportOpen} onOpenChange={setIsCreateReportOpen}>
              <DialogTrigger asChild>
                <Button className="bg-blue-600 hover:bg-blue-700 gap-2">
                  <Plus className="w-4 h-4" />
                  Create Report
                </Button>
              </DialogTrigger>
              <DialogContent className="sm:max-w-4xl">
                <DialogHeader>
                  <DialogTitle>Create Custom Report</DialogTitle>
                </DialogHeader>
                <div className="grid grid-cols-4 gap-6 py-4">
                  {/* Report Types */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-800">Choose report type</h3>
                    <div className="space-y-2">
                      {reportTypes.map(type => (
                        <div key={type.id} className="flex items-center space-x-2">
                          <Checkbox 
                            id={type.id}
                            checked={selectedReportType === type.id}
                            onCheckedChange={() => setSelectedReportType(type.id)}
                          />
                          <label htmlFor={type.id} className="text-sm text-slate-700 cursor-pointer">
                            {type.name}
                          </label>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Report Templates */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-slate-800">Report template</h3>
                    <div className="space-y-2">
                      {reportTemplates.map(template => (
                        <div key={template.id} className="p-2 border rounded hover:bg-slate-50 cursor-pointer">
                          <div className="font-medium text-sm">{template.name}</div>
                          <div className="text-xs text-slate-500">{template.category}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Columns */}
                  <div className="col-span-2 space-y-4">
                    <div className="flex justify-between items-center">
                      <h3 className="font-semibold text-slate-800">Columns to be displayed in the report</h3>
                      <div className="relative">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <Input placeholder="Search columns" className="pl-10 w-64" />
                      </div>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-lg">
                      <h4 className="font-medium text-slate-800 mb-3 flex items-center gap-2">
                        Campaign Summary
                        <Button variant="ghost" size="sm" className="text-blue-600" onClick={() => setSelectedColumns([])}>
                          Deselect All
                        </Button>
                      </h4>
                      
                      <div className="space-y-3">
                        <div>
                          <h5 className="text-sm font-medium text-slate-700 mb-2">Recommended columns</h5>
                          <div className="space-y-2">
                            {availableColumns['Campaign Summary']?.slice(0, 3).map(column => (
                              <div key={column.id} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={column.id}
                                  checked={selectedColumns.includes(column.id)}
                                  onCheckedChange={(checked) => handleColumnToggle(column.id, checked)}
                                />
                                <label htmlFor={column.id} className="text-sm text-slate-700 cursor-pointer">
                                  {column.name}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h5 className="text-sm font-medium text-slate-700 mb-2 text-blue-600">JOB TOTALS</h5>
                          <div className="grid grid-cols-2 gap-2">
                            {availableColumns['Campaign Summary']?.slice(3).map(column => (
                              <div key={column.id} className="flex items-center space-x-2">
                                <Checkbox 
                                  id={column.id}
                                  checked={selectedColumns.includes(column.id)}
                                  onCheckedChange={(checked) => handleColumnToggle(column.id, checked)}
                                />
                                <label htmlFor={column.id} className="text-sm text-slate-700 cursor-pointer">
                                  {column.name}
                                </label>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-4">
                      <Button variant="outline" onClick={() => setIsCreateReportOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={generateReport}>
                        Generate Report
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">1</div>
            <span className="text-blue-600 font-medium">Report type</span>
          </div>
          <div className="w-12 h-px bg-slate-300"></div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-600 text-white rounded-full flex items-center justify-center text-xs">2</div>
            <span className="text-blue-600 font-medium">Report template</span>
          </div>
          <div className="w-12 h-px bg-slate-300"></div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-300 text-slate-600 rounded-full flex items-center justify-center text-xs">3</div>
            <span className="text-slate-600">Columns</span>
          </div>
          <div className="w-12 h-px bg-slate-300"></div>
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-slate-300 text-slate-600 rounded-full flex items-center justify-center text-xs">4</div>
            <span className="text-slate-600">Details</span>
          </div>
        </div>
      </div>

      {/* Report Data */}
      <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Report Results
            </CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? <p className="text-center py-8">Loading data...</p> : 
                <ReportResultsTable data={reportData} config={generatedReportConfig} />
            }
          </CardContent>
        </Card>


      {/* Feature Description */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900 mb-2">Customizable Reports</h3>
              <p className="text-blue-800 text-sm mb-3">
                You can create custom reports for all aspects of your business with the report builder. Using templates with customizable columns, you can track marketing costs, payroll, purchasing, payments, and more.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">Report Categories:</h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Technician performance reports</li>
                    <li>• Job costing and inventory tracking</li>
                    <li>• Sales opportunities and revenue</li>
                    <li>• Marketing campaign analysis</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-medium text-blue-900 mb-2">Export Options:</h4>
                  <ul className="text-blue-700 text-sm space-y-1">
                    <li>• Excel spreadsheet format</li>
                    <li>• PDF report generation</li>
                    <li>• Scheduled automated reports</li>
                    <li>• Real-time data synchronization</li>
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
