
import React, { useState, useEffect, useMemo } from 'react';
import { Job, Customer, Technician } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Wrench, Plus, Filter, MoreHorizontal, Edit, Trash2 } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

import JobForm from "../components/jobs/JobForm";

const statusColors = {
  scheduled: "bg-blue-100 text-blue-800",
  in_progress: "bg-yellow-100 text-yellow-800",
  completed: "bg-green-100 text-green-800",
  cancelled: "bg-red-100 text-red-800",
  on_hold: "bg-gray-100 text-gray-800"
};

export default function Jobs() {
  const [jobs, setJobs] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filters, setFilters] = useState({ status: 'all', technician: 'all' });
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedJob, setSelectedJob] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    const [jobsData, techsData] = await Promise.all([
      Job.list('-created_date'),
      Technician.list()
    ]);
    setJobs(jobsData);
    setTechnicians(techsData);
    setIsLoading(false);
  };

  const handleFormSave = async () => {
    await loadData();
    setIsFormOpen(false);
    setSelectedJob(null);
  };
  
  const handleAddNew = () => {
    setSelectedJob(null);
    setIsFormOpen(true);
  }

  const handleEdit = (job) => {
    setSelectedJob(job);
    setIsFormOpen(true);
  };

  const handleDelete = async (jobId) => {
    if (window.confirm("Are you sure you want to delete this job?")) {
      await Job.delete(jobId);
      await loadData();
    }
  };

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      const statusMatch = filters.status === 'all' || job.status === filters.status;
      const techMatch = filters.technician === 'all' || job.assigned_technician === filters.technician;
      return statusMatch && techMatch;
    });
  }, [jobs, filters]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Jobs Management</h1>
          <p className="text-slate-600 mt-1">Track all jobs from creation to completion.</p>
        </div>
        <div className="flex gap-3 items-center w-full md:w-auto">
           <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
              <Button onClick={handleAddNew} className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 gap-2">
                <Plus className="w-4 h-4" />
                New Job
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-3xl">
              <DialogHeader>
                <DialogTitle>{selectedJob ? 'Edit Job' : 'Create New Job'}</DialogTitle>
              </DialogHeader>
              <JobForm job={selectedJob} onSave={handleFormSave} onCancel={() => setIsFormOpen(false)} />
            </DialogContent>
          </Dialog>
        </div>
      </div>
      
      <div className="flex gap-4 p-4 bg-white rounded-xl border shadow-sm">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-slate-500" />
          <Select value={filters.status} onValueChange={(value) => setFilters(f => ({...f, status: value}))}>
            <SelectTrigger className="w-40"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
              <SelectItem value="on_hold">On Hold</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex items-center gap-2">
          <Wrench className="w-4 h-4 text-slate-500" />
          <Select value={filters.technician} onValueChange={(value) => setFilters(f => ({...f, technician: value}))}>
            <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Technicians</SelectItem>
              {technicians.map(tech => <SelectItem key={tech.id} value={tech.name}>{tech.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-md overflow-hidden border">
        <Table>
          <TableHeader className="bg-slate-50">
            <TableRow>
              <TableHead>Job Title</TableHead>
              <TableHead>Scheduled Date</TableHead>
              <TableHead>Technician</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(5).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-40" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-24 rounded-full" /></TableCell>
                  <TableCell className="text-right"><Skeleton className="h-5 w-5 ml-auto" /></TableCell>
                </TableRow>
              ))
            ) : filteredJobs.map(job => (
              <TableRow key={job.id}>
                <TableCell>
                  <div className="font-medium text-slate-900">{job.title}</div>
                  <div className="text-sm text-slate-500">{job.location_address}</div>
                </TableCell>
                <TableCell>{format(new Date(job.scheduled_date), 'MMM d, yyyy h:mm a')}</TableCell>
                <TableCell>{job.assigned_technician || 'Unassigned'}</TableCell>
                <TableCell>
                  <Badge className={statusColors[job.status]}>{job.status.replace('_', ' ')}</Badge>
                </TableCell>
                <TableCell className="text-right">
                   <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon"><MoreHorizontal className="w-4 h-4" /></Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent>
                      <DropdownMenuItem onClick={() => handleEdit(job)}><Edit className="w-3 h-3 mr-2" />Edit</DropdownMenuItem>
                      <DropdownMenuItem onClick={() => handleDelete(job.id)} className="text-red-600"><Trash2 className="w-3 h-3 mr-2" />Delete</DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
        {filteredJobs.length === 0 && !isLoading && (
            <div className="text-center p-8 text-slate-500">
              <Wrench className="w-12 h-12 mx-auto mb-3" />
              <h3 className="text-lg font-semibold">No Jobs Found</h3>
              <p>Adjust your filters or create a new job.</p>
            </div>
        )}
      </div>
    </div>
  );
}
