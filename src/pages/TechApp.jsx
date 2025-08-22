
import React, { useState, useEffect } from "react";
import { Job, Customer, Invoice } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import {
  Phone,
  MapPin,
  Clock,
  Camera,
  FileText,
  DollarSign,
  CheckCircle2,
  Navigation,
  User,
  Wrench
} from "lucide-react";

import TechJobCard from "../components/tech/TechJobCard";
import TechNavigation from "../components/tech/TechNavigation";
import JobDetails from "../components/tech/JobDetails";

export default function TechApp() {
  const [jobs, setJobs] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedJob, setSelectedJob] = useState(null);
  const [currentView, setCurrentView] = useState('jobs');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      // Fetching data sequentially to avoid network errors
      const jobsData = await Job.filter({ status: 'scheduled' }, '-scheduled_date');
      const customersData = await Customer.list();
      setJobs(jobsData);
      setCustomers(customersData);
    } catch (error) {
      console.error("Error loading tech app data:", error);
    }
    setIsLoading(false);
  };

  const todaysJobs = jobs.filter(job => {
    const today = new Date().toISOString().split('T')[0];
    return job.scheduled_date?.split('T')[0] === today;
  });

  const upcomingJobs = jobs.filter(job => {
    const today = new Date().toISOString().split('T')[0];
    return job.scheduled_date?.split('T')[0] > today;
  });

  const getCustomer = (customerId) => {
    return customers.find(c => c.id === customerId);
  };

  if (selectedJob) {
    return (
      <JobDetails 
        job={selectedJob}
        customer={getCustomer(selectedJob.customer_id)}
        onBack={() => setSelectedJob(null)}
        onJobUpdate={loadData}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Mobile Header */}
      <div className="bg-white border-b border-slate-200 p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-blue-700 rounded-xl flex items-center justify-center">
              <Phone className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-900">Tech App</h1>
              <p className="text-sm text-slate-600">Field Operations</p>
            </div>
          </div>
          <Button 
            size="sm" 
            variant="outline"
            className="gap-2"
            onClick={() => navigator.geolocation.getCurrentPosition(() => {})}
          >
            <Navigation className="w-4 h-4" />
            GPS
          </Button>
        </div>
      </div>

      <TechNavigation activeView={currentView} onViewChange={setCurrentView} />

      <div className="p-4 space-y-4">
        {currentView === 'jobs' && (
          <>
            {/* Today's Jobs */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold text-slate-900">Today's Jobs</h2>
                <Badge variant="secondary" className="bg-blue-100 text-blue-800">
                  {todaysJobs.length} scheduled
                </Badge>
              </div>

              {isLoading ? (
                <div className="space-y-3">
                  {Array(3).fill(0).map((_, i) => (
                    <Card key={i} className="p-4">
                      <div className="animate-pulse space-y-3">
                        <div className="h-5 bg-slate-200 rounded w-3/4"></div>
                        <div className="h-4 bg-slate-200 rounded w-1/2"></div>
                        <div className="h-4 bg-slate-200 rounded w-2/3"></div>
                      </div>
                    </Card>
                  ))}
                </div>
              ) : todaysJobs.length > 0 ? (
                <div className="space-y-3">
                  {todaysJobs.map(job => (
                    <TechJobCard
                      key={job.id}
                      job={job}
                      customer={getCustomer(job.customer_id)}
                      onClick={() => setSelectedJob(job)}
                      isToday={true}
                    />
                  ))}
                </div>
              ) : (
                <Card className="p-8 text-center">
                  <Wrench className="w-12 h-12 mx-auto mb-3 text-slate-400" />
                  <p className="text-slate-600">No jobs scheduled for today</p>
                </Card>
              )}
            </div>

            {/* Upcoming Jobs */}
            {upcomingJobs.length > 0 && (
              <div className="space-y-4">
                <h2 className="text-lg font-bold text-slate-900">Upcoming Jobs</h2>
                <div className="space-y-3">
                  {upcomingJobs.slice(0, 5).map(job => (
                    <TechJobCard
                      key={job.id}
                      job={job}
                      customer={getCustomer(job.customer_id)}
                      onClick={() => setSelectedJob(job)}
                      isToday={false}
                    />
                  ))}
                </div>
              </div>
            )}
          </>
        )}

        {currentView === 'map' && (
          <Card className="p-8 text-center">
            <MapPin className="w-12 h-12 mx-auto mb-3 text-slate-400" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Interactive Map</h3>
            <p className="text-slate-600">
              Map integration coming soon. View job locations and plan optimal routes.
            </p>
          </Card>
        )}

        {currentView === 'reports' && (
          <Card className="p-8 text-center">
            <FileText className="w-12 h-12 mx-auto mb-3 text-slate-400" />
            <h3 className="text-lg font-semibold text-slate-900 mb-2">Daily Reports</h3>
            <p className="text-slate-600">
              Generate and submit daily activity reports and time tracking.
            </p>
          </Card>
        )}
      </div>
    </div>
  );
}
