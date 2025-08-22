import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, MapPin } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

const statusColors = {
  available: "bg-green-100 text-green-800",
  busy: "bg-yellow-100 text-yellow-800",
  on_call: "bg-blue-100 text-blue-800",
  off_duty: "bg-gray-100 text-gray-800"
};

export default function TechnicianStatus({ technicians, jobs, isLoading }) {
  const getTechnicianJobs = (techName) => {
    return jobs.filter(job => 
      job.assigned_technician === techName && 
      job.status === 'in_progress'
    ).length;
  };

  return (
    <Card className="shadow-lg border-none">
      <CardHeader className="border-b border-slate-100">
        <CardTitle className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <Users className="w-5 h-5" />
          Technician Status
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="divide-y divide-slate-100">
          {isLoading ? (
            Array(3).fill(0).map((_, i) => (
              <div key={i} className="p-4 space-y-2">
                <div className="flex justify-between items-center">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-6 w-20 rounded-full" />
                </div>
                <Skeleton className="h-4 w-24" />
              </div>
            ))
          ) : technicians.length > 0 ? (
            technicians.map((tech) => (
              <div key={tech.id} className="p-4 hover:bg-slate-50 transition-colors duration-200">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="font-semibold text-slate-900">{tech.name}</h3>
                  <Badge className={statusColors[tech.status]} variant="secondary">
                    {tech.status.replace('_', ' ')}
                  </Badge>
                </div>
                
                <div className="space-y-1 text-sm text-slate-600">
                  <p>Active jobs: {getTechnicianJobs(tech.name)}</p>
                  <p className="capitalize">Skills: {tech.skills?.slice(0, 2).join(', ')}</p>
                  {tech.current_location && (
                    <div className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      <span>Location tracking active</span>
                    </div>
                  )}
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-slate-500">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p>No technicians added yet</p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}