
import React, { useState, useEffect } from 'react';
import { Technician, Job } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { 
  Navigation,
  MapPin,
  Clock,
  User,
  Settings,
  AlertTriangle,
  CheckCircle2,
  Pause,
  Phone
} from "lucide-react";

export default function GPSTracking() {
  const [technicians, setTechnicians] = useState([]);
  const [jobs, setJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [notifications, setNotifications] = useState({
    dispatch: true,
    arrival: true,
    tracking: false
  });
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [techsData, jobsData] = await Promise.all([
        Technician.list(),
        Job.filter({ status: { $in: ['scheduled', 'in_progress'] } })
      ]);
      setTechnicians(techsData);
      setJobs(jobsData);
    } catch (error) {
      console.error("Error loading GPS tracking data:", error);
    }
    setIsLoading(false);
  };
  
  const handleSave = () => {
      // In a real app, you would save these settings to a backend.
      // For now, we'll just show a success message.
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
  };

  const statusIcons = {
    available: CheckCircle2,
    busy: AlertTriangle,
    on_call: Clock,
    off_duty: Pause
  };

  const statusColors = {
    available: "bg-green-100 text-green-800",
    busy: "bg-yellow-100 text-yellow-800", 
    on_call: "bg-blue-100 text-blue-800",
    off_duty: "bg-slate-100 text-slate-800"
  };

  const getTechnicianJobs = (techName) => {
    return jobs.filter(job => job.assigned_technician === techName);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">GPS Tracking & Dispatch Notifications</h1>
            <p className="text-slate-600 mt-1">Real-time technician location and automated customer notifications</p>
          </div>
          <div className="flex items-center gap-4">
            {showSuccess && <p className="text-sm text-green-600">Settings Saved!</p>}
            <Button onClick={handleSave} className="gap-2 bg-blue-600 hover:bg-blue-700">
              <Settings className="w-4 h-4" />
              Save Settings
            </Button>
          </div>
        </div>

        {/* Notification Settings */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 bg-slate-50 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Enable dispatch text notifications</p>
              <p className="text-sm text-slate-600">Setup phone numbers</p>
            </div>
            <Switch 
              checked={notifications.dispatch}
              onCheckedChange={(checked) => setNotifications({...notifications, dispatch: checked})}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Setup Default SMS Number</p>
              <p className="text-sm text-slate-600">Edit phone numbers</p>
            </div>
            <Switch 
              checked={notifications.arrival}
              onCheckedChange={(checked) => setNotifications({...notifications, arrival: checked})}
            />
          </div>
          
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium text-slate-800">Setup Chat permissions for employees</p>
              <p className="text-sm text-slate-600">Edit employees</p>
            </div>
            <Switch 
              checked={notifications.tracking}
              onCheckedChange={(checked) => setNotifications({...notifications, tracking: checked})}
            />
          </div>
        </div>
      </div>

      {/* Live Technician Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Navigation className="w-5 h-5" />
              Live Technician Locations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {isLoading ? (
                Array(4).fill(0).map((_, i) => (
                  <div key={i} className="animate-pulse">
                    <div className="flex items-center gap-4 p-3 border rounded-lg">
                      <div className="w-12 h-12 bg-slate-200 rounded-full"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                        <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                technicians.map(tech => {
                  const StatusIcon = statusIcons[tech.status] || User;
                  const techJobs = getTechnicianJobs(tech.name);
                  return (
                    <div key={tech.id} className="flex items-center gap-4 p-3 border rounded-lg hover:bg-slate-50">
                      <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center">
                        <User className="w-6 h-6 text-slate-600" />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-slate-900">{tech.name}</span>
                          <Badge className={statusColors[tech.status]} variant="secondary">
                            <StatusIcon className="w-3 h-3 mr-1" />
                            {tech.status.replace('_', ' ')}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" />
                            {tech.current_location ? 'Live Location Available' : 'Location Unknown'}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {techJobs.length} jobs today
                          </span>
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Phone className="w-4 h-4" />
                      </Button>
                    </div>
                  );
                })
              )}
            </div>
          </CardContent>
        </Card>

        {/* Message Preview */}
        <Card>
          <CardHeader>
            <CardTitle>Technician GPS Tracking Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-slate-100 p-4 rounded-lg mb-4">
              <div className="bg-white rounded-2xl p-3 max-w-xs shadow-sm">
                <div className="flex items-center gap-2 mb-2">
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span className="text-sm font-medium text-blue-600">Good Company Plumbing</span>
                </div>
                <p className="text-sm text-slate-900 leading-relaxed">
                  Hi, your technician <span className="font-medium text-blue-600">Charles Brown</span> (plating <span className="font-medium text-blue-600">ServiceTitan</span>) from <span className="font-medium text-blue-600">Business Unit: Office Name</span> is on the way to <span className="font-medium text-blue-600">Service Location Address</span>. <span className="font-medium text-blue-600">Technician Name</span>. Call our office for any questions: <span className="font-medium text-blue-600">Business Unit Phone Number</span>.
                </p>
                <p className="text-xs text-slate-400 mt-2">Now</p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h4 className="font-semibold text-blue-900 mb-2">GPS Tracking Benefits</h4>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• Automatic customer arrival notifications</li>
                <li>• Real-time technician location tracking</li>
                <li>• Improved customer satisfaction scores</li>
                <li>• Reduced no-shows and waiting time</li>
                <li>• Better dispatch efficiency</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
