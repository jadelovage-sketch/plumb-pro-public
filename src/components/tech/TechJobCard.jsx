import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import {
  Clock,
  MapPin,
  User,
  AlertTriangle,
  Phone,
  Navigation
} from "lucide-react";

const priorityColors = {
  low: "bg-slate-100 text-slate-700",
  medium: "bg-blue-100 text-blue-700",
  high: "bg-orange-100 text-orange-700",
  emergency: "bg-red-100 text-red-700 border-red-200"
};

export default function TechJobCard({ job, customer, onClick, isToday }) {
  return (
    <Card 
      className={`cursor-pointer transition-all duration-200 hover:shadow-lg ${
        job.priority === 'emergency' ? 'border-red-200 shadow-red-100' : 'hover:border-blue-200'
      }`}
      onClick={onClick}
    >
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-3">
          <div className="flex-1">
            <h3 className="font-semibold text-slate-900 mb-1">{job.title}</h3>
            <p className="text-sm text-slate-600">{job.description}</p>
          </div>
          <div className="flex gap-2">
            {job.priority === 'emergency' && (
              <AlertTriangle className="w-5 h-5 text-red-500" />
            )}
            <Badge className={priorityColors[job.priority]}>
              {job.priority}
            </Badge>
          </div>
        </div>

        <div className="space-y-2 text-sm">
          <div className="flex items-center gap-2 text-slate-600">
            <Clock className="w-4 h-4" />
            <span>
              {isToday 
                ? format(new Date(job.scheduled_date), 'h:mm a')
                : format(new Date(job.scheduled_date), 'MMM d, h:mm a')
              }
            </span>
            {job.estimated_duration && (
              <span className="text-slate-400">• {job.estimated_duration}h</span>
            )}
          </div>

          {customer && (
            <div className="flex items-center gap-2 text-slate-600">
              <User className="w-4 h-4" />
              <span>{customer.name}</span>
              <Phone className="w-3 h-3 ml-auto text-slate-400" />
            </div>
          )}

          {job.location_address && (
            <div className="flex items-center gap-2 text-slate-600">
              <MapPin className="w-4 h-4" />
              <span className="flex-1 truncate">{job.location_address}</span>
              <Navigation className="w-4 h-4 text-blue-500" />
            </div>
          )}
        </div>

        {job.priority === 'emergency' && (
          <div className="mt-3 p-2 bg-red-50 rounded-lg border border-red-200">
            <p className="text-xs text-red-700 font-medium flex items-center gap-1">
              <AlertTriangle className="w-3 h-3" />
              EMERGENCY - Immediate attention required
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}