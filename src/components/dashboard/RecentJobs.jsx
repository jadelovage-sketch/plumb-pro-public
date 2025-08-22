import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { 
  Clock, 
  MapPin, 
  User, 
  Wrench,
  AlertTriangle,
  CheckCircle2,
  Pause
} from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800",
  in_progress: "bg-yellow-100 text-yellow-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  on_hold: "bg-gray-100 text-gray-800"
};

const statusIcons = {
  scheduled: Clock,
  in_progress: Wrench,
  completed: CheckCircle2,
  cancelled: AlertTriangle,
  on_hold: Pause
};

const priorityColors = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-orange-100 text-orange-700",
  emergency: "bg-red-100 text-red-700"
};

export default function RecentJobs({ jobs, isLoading }) {
  return (
    <Card className="shadow-lg border-none">
      <CardHeader className="border-b border-slate-100">
        <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Wrench className="w-5 h-5" />
          Recent Jobs
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-100">
          {isLoading ? (
            Array(5).fill(0).map((_, i) => (
              <div key={i} className="p-6 space-y-3">
                <div className="flex justify-between items-start">
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-48" />
                    <Skeleton className="h-4 w-32" />
                  </div>
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
                <div className="flex gap-4">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-4 w-32" />
                </div>
              </div>
            ))
          ) : (
            jobs.slice(0, 5).map((job) => {
              const StatusIcon = statusIcons[job.status];
              return (
                <div key={job.id} className="p-6 hover:bg-slate-50 transition-colors duration-200">
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h3 className="font-semibold text-slate-900 mb-1">{job.title}</h3>
                      <p className="text-sm text-slate-600 mb-2">{job.description}</p>
                    </div>
                    <div className="flex gap-2">
                      <Badge className={priorityColors[job.priority]}>
                        {job.priority}
                      </Badge>
                      <Badge className={statusColors[job.status]} variant="secondary">
                        <StatusIcon className="w-3 h-3 mr-1" />
                        {job.status.replace('_', ' ')}
                      </Badge>
                    </div>
                  </div>
                  
                  <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {format(new Date(job.scheduled_date), 'MMM d, h:mm a')}
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4" />
                      {job.assigned_technician || 'Unassigned'}
                    </div>
                    {job.location_address && (
                      <div className="flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {job.location_address}
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>
      </CardContent>
    </Card>
  );
}