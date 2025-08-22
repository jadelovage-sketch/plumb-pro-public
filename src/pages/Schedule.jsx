
import React, { useState, useEffect } from 'react';
import { Job, Technician } from "@/api/entities";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, ChevronLeft, ChevronRight, Clock, User, Wrench } from "lucide-react";
import { Calendar } from "@/components/ui/calendar";
import { Skeleton } from "@/components/ui/skeleton";
import { format, startOfDay, addDays, subDays } from "date-fns";

const statusColors = {
  scheduled: "border-l-4 border-blue-500",
  in_progress: "border-l-4 border-yellow-500",
  completed: "border-l-4 border-green-500",
};


const JobCard = ({ job }) => (
    <div className={`p-3 rounded-lg bg-white shadow-sm ${statusColors[job.status]}`}>
        <p className="font-semibold text-sm">{job.title}</p>
        <p className="text-xs text-slate-500">{job.location_address}</p>
        <div className="flex items-center justify-between mt-2 text-xs">
            <div className="flex items-center gap-1 text-slate-600">
                <Clock className="w-3 h-3"/>
                {job.scheduled_date ? format(new Date(job.scheduled_date), 'h:mm a') : 'No time set'}
            </div>
             <div className="flex items-center gap-1 text-slate-600">
                <User className="w-3 h-3"/>
                {job.assigned_technician}
            </div>
        </div>
    </div>
);


export default function Schedule() {
  const [jobs, setJobs] = useState([]);
  const [date, setDate] = useState(startOfDay(new Date()));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadJobs();
  }, []);
  
  const loadJobs = async () => {
    setIsLoading(true);
    const jobsData = await Job.filter({ status: { $in: ['scheduled', 'in_progress'] } });
    setJobs(jobsData);
    setIsLoading(false);
  }

  const jobsForSelectedDay = jobs.filter(job => 
    job.scheduled_date && startOfDay(new Date(job.scheduled_date)).getTime() === date.getTime()
  ).sort((a,b) => new Date(a.scheduled_date) - new Date(b.scheduled_date));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Job Schedule</h1>
        <p className="text-slate-600 mt-1">Daily overview of scheduled jobs.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1">
          <Card>
            <CardContent className="p-2">
              <Calendar
                mode="single"
                selected={date}
                onSelect={(d) => setDate(startOfDay(d))}
                className="w-full"
              />
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-2">
            <Card className="min-h-[500px]">
                <CardContent className="p-4">
                    <div className="flex justify-between items-center mb-4">
                         <Button variant="outline" size="icon" onClick={() => setDate(subDays(date, 1))}>
                            <ChevronLeft className="w-4 h-4" />
                        </Button>
                        <h2 className="text-lg font-semibold">{format(date, "EEEE, MMMM d, yyyy")}</h2>
                        <Button variant="outline" size="icon" onClick={() => setDate(addDays(date, 1))}>
                            <ChevronRight className="w-4 h-4" />
                        </Button>
                    </div>
                    {isLoading ? (
                         <div className="space-y-3">
                            <Skeleton className="h-16 w-full" />
                            <Skeleton className="h-16 w-full" />
                            <Skeleton className="h-16 w-full" />
                        </div>
                    ) : jobsForSelectedDay.length > 0 ? (
                        <div className="space-y-3">
                           {jobsForSelectedDay.map(job => <JobCard key={job.id} job={job}/>)}
                        </div>
                    ) : (
                        <div className="text-center py-20 text-slate-500">
                           <Wrench className="w-12 h-12 mx-auto mb-3" />
                            <h3 className="text-lg font-semibold">No Jobs Scheduled</h3>
                            <p>Select another day or create a new job.</p>
                        </div>
                    )}
                </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
