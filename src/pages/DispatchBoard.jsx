import React, { useState, useEffect } from 'react';
import { Job, Technician, Customer } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Calendar,
  Clock,
  MapPin,
  User,
  Phone,
  ChevronLeft,
  ChevronRight,
  Settings,
  Navigation,
  AlertCircle
} from "lucide-react";
import { format, addDays, subDays, startOfDay } from "date-fns";

export default function DispatchBoard() {
  const [jobs, setJobs] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedTech, setSelectedTech] = useState('all');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [jobsData, techsData, customersData] = await Promise.all([
        Job.list('-scheduled_date'),
        Technician.list(),
        Customer.list()
      ]);
      setJobs(jobsData);
      setTechnicians(techsData);
      setCustomers(customersData);
    } catch (error) {
      console.error("Error loading dispatch data:", error);
    }
    setIsLoading(false);
  };

  const getCustomer = (customerId) => {
    return customers.find(c => c.id === customerId);
  };

  const filteredJobs = jobs.filter(job => {
    const jobDate = job.scheduled_date ? startOfDay(new Date(job.scheduled_date)).getTime() : null;
    const selectedDateTime = startOfDay(selectedDate).getTime();
    const dateMatch = jobDate === selectedDateTime;
    const techMatch = selectedTech === 'all' || job.assigned_technician === selectedTech;
    return dateMatch && techMatch;
  });

  const statusColors = {
    scheduled: "bg-blue-100 text-blue-800",
    in_progress: "bg-yellow-100 text-yellow-800", 
    completed: "bg-green-100 text-green-800",
    cancelled: "bg-red-100 text-red-800"
  };

  const priorityColors = {
    low: "border-l-4 border-l-blue-400",
    medium: "border-l-4 border-l-yellow-400",
    high: "border-l-4 border-l-orange-400",
    emergency: "border-l-4 border-l-red-500"
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header Controls */}
      <div className="bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex justify-between items-center mb-4">
          <h1 className="text-2xl font-bold text-slate-800">Smart Dispatch Board</h1>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">
              <Settings className="w-4 h-4 mr-2" />
              Settings
            </Button>
            <Button className="bg-blue-600 hover:bg-blue-700" size="sm">
              <Navigation className="w-4 h-4 mr-2" />
              Route Optimization
            </Button>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => setSelectedDate(subDays(selectedDate, 1))}
            >
              <ChevronLeft className="w-4 h-4" />
            </Button>
            <span className="font-medium text-lg px-4">
              {format(selectedDate, 'EEEE, MMMM d, yyyy')}
            </span>
            <Button 
              variant="outline" 
              size="icon"
              onClick={() => setSelectedDate(addDays(selectedDate, 1))}
            >
              <ChevronRight className="w-4 h-4" />
            </Button>
          </div>

          <Select value={selectedTech} onValueChange={setSelectedTech}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="All Technicians" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Technicians</SelectItem>
              {technicians.map(tech => (
                <SelectItem key={tech.id} value={tech.name}>{tech.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Jobs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          Array(6).fill(0).map((_, i) => (
            <Card key={i} className="p-4">
              <div className="animate-pulse space-y-3">
                <div className="h-5 bg-slate-200 rounded w-3/4"></div>
                <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                <div className="h-4 bg-slate-200 rounded w-2/3"></div>
              </div>
            </Card>
          ))
        ) : filteredJobs.length > 0 ? (
          filteredJobs.map(job => {
            const customer = getCustomer(job.customer_id);
            return (
              <Card key={job.id} className={`hover:shadow-lg transition-shadow ${priorityColors[job.priority]}`}>
                <CardHeader className="pb-3">
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{job.title}</CardTitle>
                      <p className="text-sm text-slate-600">{customer?.name}</p>
                    </div>
                    <div className="flex gap-2">
                      {job.priority === 'emergency' && (
                        <AlertCircle className="w-5 h-5 text-red-500" />
                      )}
                      <Badge className={statusColors[job.status]} variant="secondary">
                        {job.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <Clock className="w-4 h-4" />
                    {job.scheduled_date ? format(new Date(job.scheduled_date), 'h:mm a') : 'Not scheduled'}
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <User className="w-4 h-4" />
                    {job.assigned_technician || 'Unassigned'}
                  </div>

                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4" />
                    {job.location_address || customer?.address || 'No address'}
                  </div>

                  {customer?.phone && (
                    <div className="flex items-center gap-2 text-sm text-slate-600">
                      <Phone className="w-4 h-4" />
                      {customer.phone}
                    </div>
                  )}

                  <div className="pt-2 border-t">
                    <p className="text-sm text-slate-700">{job.description}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })
        ) : (
          <div className="col-span-full text-center py-12">
            <Calendar className="w-12 h-12 mx-auto mb-3 text-slate-400" />
            <h3 className="text-lg font-semibold text-slate-700 mb-2">No Jobs Scheduled</h3>
            <p className="text-slate-500">No jobs found for the selected date and technician filter.</p>
          </div>
        )}
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-blue-600">{filteredJobs.length}</div>
            <div className="text-sm text-slate-600">Total Jobs</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-yellow-600">
              {filteredJobs.filter(j => j.status === 'in_progress').length}
            </div>
            <div className="text-sm text-slate-600">In Progress</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-green-600">
              {filteredJobs.filter(j => j.status === 'completed').length}
            </div>
            <div className="text-sm text-slate-600">Completed</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <div className="text-2xl font-bold text-red-600">
              {filteredJobs.filter(j => j.priority === 'emergency').length}
            </div>
            <div className="text-sm text-slate-600">Emergency</div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}