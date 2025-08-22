
import React, { useState, useEffect } from 'react';
import { Job, Technician, Customer } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { MapPin, Navigation, User, Clock, Phone, Settings } from "lucide-react";
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default markers in react-leaflet
import L from 'leaflet';
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom icons for different types of markers
const technicianIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-blue.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const jobIcon = new L.Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

export default function FieldMap() {
  const [jobs, setJobs] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [isLoading, setIsLoading] = useState(true);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [mapSettings, setMapSettings] = useState({ showTraffic: false, showJobs: true, showTechs: true });

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [jobsData, techsData, customersData] = await Promise.all([
        Job.filter({ status: { $in: ['scheduled', 'in_progress'] } }),
        Technician.list(),
        Customer.list()
      ]);
      
      // Add mock GPS coordinates for demonstration
      const techsWithLocation = techsData.map((tech, index) => ({
        ...tech,
        current_location: {
          lat: 40.7128 + (Math.random() - 0.5) * 0.1, // NYC area with some spread
          lng: -74.0060 + (Math.random() - 0.5) * 0.1
        }
      }));

      const jobsWithLocation = jobsData.map((job, index) => {
        const customer = customersData.find(c => c.id === job.customer_id);
        return {
          ...job,
          coordinates: {
            lat: 40.7128 + (Math.random() - 0.5) * 0.15, // NYC area with some spread
            lng: -74.0060 + (Math.random() - 0.5) * 0.15
          }
        };
      });

      setJobs(jobsWithLocation);
      setTechnicians(techsWithLocation);
      setCustomers(customersData);
    } catch (error) {
      console.error("Error loading map data:", error);
    }
    setIsLoading(false);
  };

  const getCustomer = (customerId) => {
    return customers.find(c => c.id === customerId);
  };

  const filteredTechnicians = selectedFilter === 'all' ? technicians : 
    technicians.filter(tech => tech.status === selectedFilter);

  const statusColors = {
    available: "bg-green-100 text-green-800",
    busy: "bg-yellow-100 text-yellow-800",
    on_call: "bg-blue-100 text-blue-800",
    off_duty: "bg-gray-100 text-gray-800"
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Live Field Map</h1>
          <p className="text-slate-600 mt-1">Real-time view of technicians and job locations.</p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedFilter} onValueChange={setSelectedFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Filter technicians" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Technicians</SelectItem>
              <SelectItem value="available">Available</SelectItem>
              <SelectItem value="busy">Busy</SelectItem>
              <SelectItem value="on_call">On Call</SelectItem>
              <SelectItem value="off_duty">Off Duty</SelectItem>
            </SelectContent>
          </Select>
          <Dialog open={isSettingsOpen} onOpenChange={setIsSettingsOpen}>
            <DialogTrigger asChild>
              <Button variant="outline" className="gap-2">
                <Settings className="w-4 h-4" />
                Map Settings
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Map Display Settings</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-techs">Show Technicians</Label>
                  <Switch id="show-techs" checked={mapSettings.showTechs} onCheckedChange={(checked) => setMapSettings(prev => ({...prev, showTechs: checked}))} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-jobs">Show Job Sites</Label>
                  <Switch id="show-jobs" checked={mapSettings.showJobs} onCheckedChange={(checked) => setMapSettings(prev => ({...prev, showJobs: checked}))} />
                </div>
                <div className="flex items-center justify-between">
                  <Label htmlFor="show-traffic">Show Traffic Layer (mock)</Label>
                  <Switch id="show-traffic" checked={mapSettings.showTraffic} onCheckedChange={(checked) => setMapSettings(prev => ({...prev, showTraffic: checked}))} />
                </div>
                 <div className="flex justify-end pt-2">
                    <Button onClick={() => setIsSettingsOpen(false)}>Close</Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid lg:grid-cols-4 gap-6">
        {/* Map */}
        <div className="lg:col-span-3">
          <Card className="h-[600px]">
            <CardContent className="p-0 h-full">
              {isLoading ? (
                <div className="h-full flex items-center justify-center bg-slate-100 rounded-lg">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                    <p className="text-slate-600">Loading map...</p>
                  </div>
                </div>
              ) : (
                <MapContainer
                  center={[40.7128, -74.0060]}
                  zoom={12}
                  style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}
                >
                  <TileLayer
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  />
                  
                  {/* Technician Markers */}
                  {mapSettings.showTechs && filteredTechnicians.map(tech => (
                    tech.current_location && (
                      <Marker
                        key={`tech-${tech.id}`}
                        position={[tech.current_location.lat, tech.current_location.lng]}
                        icon={technicianIcon}
                      >
                        <Popup>
                          <div className="p-2">
                            <div className="flex items-center gap-2 mb-2">
                              <User className="w-4 h-4 text-blue-600" />
                              <strong>{tech.name}</strong>
                            </div>
                            <div className="space-y-1 text-sm">
                              <div className="flex items-center gap-2">
                                <Badge className={statusColors[tech.status]} variant="secondary">
                                  {tech.status.replace('_', ' ')}
                                </Badge>
                              </div>
                              <p>Skills: {tech.skills?.slice(0, 2).join(', ')}</p>
                              <div className="flex items-center gap-1">
                                <Phone className="w-3 h-3" />
                                <span>{tech.phone}</span>
                              </div>
                            </div>
                          </div>
                        </Popup>
                      </Marker>
                    )
                  ))}

                  {/* Job Site Markers */}
                  {mapSettings.showJobs && jobs.map(job => {
                    const customer = getCustomer(job.customer_id);
                    return (
                      job.coordinates && (
                        <Marker
                          key={`job-${job.id}`}
                          position={[job.coordinates.lat, job.coordinates.lng]}
                          icon={jobIcon}
                        >
                          <Popup>
                            <div className="p-2">
                              <div className="flex items-center gap-2 mb-2">
                                <MapPin className="w-4 h-4 text-red-600" />
                                <strong>{job.title}</strong>
                              </div>
                              <div className="space-y-1 text-sm">
                                <p><strong>Customer:</strong> {customer?.name}</p>
                                <div className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  <span>{new Date(job.scheduled_date).toLocaleString()}</span>
                                </div>
                                <p><strong>Technician:</strong> {job.assigned_technician || 'Unassigned'}</p>
                                <Badge 
                                  className={
                                    job.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                                    job.status === 'in_progress' ? 'bg-yellow-100 text-yellow-800' :
                                    'bg-green-100 text-green-800'
                                  }
                                >
                                  {job.status.replace('_', ' ')}
                                </Badge>
                              </div>
                            </div>
                          </Popup>
                        </Marker>
                      )
                    );
                  })}
                </MapContainer>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Legend & Stats */}
        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Map Legend</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                  <User className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm">Technicians</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-white" />
                </div>
                <span className="text-sm">Job Sites</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Live Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{technicians.length}</div>
                <div className="text-sm text-slate-600">Active Technicians</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-red-600">{jobs.length}</div>
                <div className="text-sm text-slate-600">Active Jobs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {Math.round((technicians.filter(t => t.status === 'available').length / technicians.length) * 100)}%
                </div>
                <div className="text-sm text-slate-600">Technicians Available</div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <h4 className="font-semibold text-blue-900 mb-2">GPS Tracking Benefits</h4>
              <ul className="text-blue-800 text-sm space-y-1">
                <li>• Real-time technician locations</li>
                <li>• Optimize dispatch decisions</li>
                <li>• Reduce response times</li>
                <li>• Improve customer satisfaction</li>
                <li>• Monitor field operations</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
