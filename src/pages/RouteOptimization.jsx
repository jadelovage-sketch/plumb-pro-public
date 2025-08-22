
import React, { useState, useEffect } from 'react';
import { Job, Technician, Customer } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Route,
  Navigation,
  Clock,
  MapPin,
  User,
  Calendar,
  Zap,
  TrendingDown,
  Fuel
} from "lucide-react";
import { format } from "date-fns";

// Function to shuffle an array (Fisher-Yates shuffle)
function shuffleArray(array) {
  let currentIndex = array.length, randomIndex;
  while (currentIndex !== 0) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;
    [array[currentIndex], array[randomIndex]] = [array[randomIndex], array[currentIndex]];
  }
  return array;
}

export default function RouteOptimization() {
  const [jobs, setJobs] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [selectedTech, setSelectedTech] = useState('all');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isLoading, setIsLoading] = useState(true);
  const [isOptimizing, setIsOptimizing] = useState(false);
  const [optimizationResults, setOptimizationResults] = useState(null);
  const [optimizedJobs, setOptimizedJobs] = useState([]);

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
      setJobs(jobsData);
      setTechnicians(techsData);
      setCustomers(customersData);
    } catch (error) {
      console.error("Error loading route optimization data:", error);
    }
    setIsLoading(false);
  };

  const getCustomer = (customerId) => {
    return customers.find(c => c.id === customerId);
  };

  const filteredJobs = jobs.filter(job => {
    const dateMatch = job.scheduled_date?.startsWith(selectedDate);
    const techMatch = selectedTech === 'all' || job.assigned_technician === selectedTech;
    return dateMatch && techMatch;
  });
  
  useEffect(() => {
    setOptimizedJobs(filteredJobs);
  }, [jobs, selectedDate, selectedTech]);

  const handleOptimizeRoutes = () => {
    setIsOptimizing(true);
    setOptimizationResults(null);
    
    // Simulate an API call for optimization
    setTimeout(() => {
      // Mock optimization results
      setOptimizationResults({
        totalDriveTime: '4.2 hours',
        fuelSavings: '$45',
        timeReduced: '1.3 hours',
        efficiency: '87%',
        routes: filteredJobs.length
      });
      
      // Create a shuffled (optimized) version of the jobs list
      setOptimizedJobs(shuffleArray([...filteredJobs]));
      
      setIsOptimizing(false);
    }, 1500);
  };

  const displayJobs = optimizationResults ? optimizedJobs : filteredJobs;

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Route Optimization</h1>
            <p className="text-slate-600 mt-1">Optimize technician routes to reduce drive time and increase efficiency</p>
          </div>
          <Button 
            onClick={handleOptimizeRoutes}
            disabled={isOptimizing}
            className="bg-blue-600 hover:bg-blue-700 gap-2"
          >
            {isOptimizing ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                Optimizing...
              </>
            ) : (
              <>
                <Zap className="w-4 h-4" />
                Optimize Routes
              </>
            )}
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Date</label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Technician</label>
            <Select value={selectedTech} onValueChange={setSelectedTech}>
              <SelectTrigger>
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
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Business Unit</label>
            <Select defaultValue="all">
              <SelectTrigger>
                <SelectValue placeholder="All Business Units" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Business Units</SelectItem>
                <SelectItem value="plumbing">A- Plumbing Service</SelectItem>
                <SelectItem value="hvac">A- HVAC Service</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </div>

      {/* Optimization Results */}
      {isOptimizing && (
          <div className="text-center p-8">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-slate-600">Calculating optimal routes...</p>
          </div>
      )}
      {optimizationResults && (
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <Card>
            <CardContent className="p-4 text-center">
              <Clock className="w-8 h-8 mx-auto mb-2 text-blue-600" />
              <div className="text-2xl font-bold text-slate-900">{optimizationResults.totalDriveTime}</div>
              <div className="text-sm text-slate-600">Total Drive Time</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Fuel className="w-8 h-8 mx-auto mb-2 text-green-600" />
              <div className="text-2xl font-bold text-slate-900">{optimizationResults.fuelSavings}</div>
              <div className="text-sm text-slate-600">Fuel Savings</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <TrendingDown className="w-8 h-8 mx-auto mb-2 text-orange-600" />
              <div className="text-2xl font-bold text-slate-900">{optimizationResults.timeReduced}</div>
              <div className="text-sm text-slate-600">Time Reduced</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Route className="w-8 h-8 mx-auto mb-2 text-purple-600" />
              <div className="text-2xl font-bold text-slate-900">{optimizationResults.efficiency}</div>
              <div className="text-sm text-slate-600">Route Efficiency</div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-4 text-center">
              <Navigation className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
              <div className="text-2xl font-bold text-slate-900">{optimizationResults.routes}</div>
              <div className="text-sm text-slate-600">Routes Optimized</div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Job Routes */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Route className="w-5 h-5" />
              Scheduled Jobs - {format(new Date(selectedDate), 'MMMM d, yyyy')}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {isLoading ? (
                Array(4).fill(0).map((_, i) => (
                  <div key={i} className="animate-pulse p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-slate-200 rounded"></div>
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-slate-200 rounded w-3/4"></div>
                        <div className="h-3 bg-slate-200 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                ))
              ) : displayJobs.length > 0 ? (
                displayJobs.map((job, index) => {
                  const customer = getCustomer(job.customer_id);
                  return (
                    <div key={job.id} className="flex items-center gap-3 p-3 border rounded-lg hover:bg-slate-50">
                      <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center text-blue-600 font-semibold">
                        {index + 1}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-medium text-slate-900">{job.title}</span>
                          <Badge variant="secondary" className="text-xs">
                            {job.priority}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-slate-600">
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {job.scheduled_date ? format(new Date(job.scheduled_date), 'h:mm a') : 'Not scheduled'}
                          </span>
                          <span className="flex items-center gap-1">
                            <User className="w-3 h-3" />
                            {job.assigned_technician || 'Unassigned'}
                          </span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-slate-500 mt-1">
                          <MapPin className="w-3 h-3" />
                          {job.location_address || customer?.address || 'No address'}
                        </div>
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="text-center py-8 text-slate-500">
                  <Route className="w-12 h-12 mx-auto mb-3" />
                  <p>No jobs scheduled for the selected date and technician.</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Benefits Card */}
        <Card className="bg-gradient-to-br from-blue-50 to-blue-100 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900">Route Optimization Benefits</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-slate-800 mb-2">Smart Routing Features</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Minimize drive time using average traffic speeds</li>
                <li>• Auto re-schedule jobs around commitments</li>
                <li>• Include non-job events and confirmed jobs</li>
                <li>• Real-time traffic integration</li>
              </ul>
            </div>
            
            <div className="bg-white rounded-lg p-4">
              <h4 className="font-semibold text-slate-800 mb-2">Business Impact</h4>
              <ul className="text-sm text-slate-600 space-y-1">
                <li>• Complete more work with fewer technicians</li>
                <li>• Reduce fuel costs by up to 25%</li>
                <li>• Improve customer satisfaction with accurate ETAs</li>
                <li>• Increase daily job capacity</li>
              </ul>
            </div>
            
            <Button className="w-full bg-blue-600 hover:bg-blue-700">
              Learn More About Route Optimization
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
