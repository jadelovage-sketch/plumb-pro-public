import React, { useState, useEffect } from 'react';
import { Job, Customer, Technician } from "@/api/entities";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export default function JobForm({ job, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    customer_id: '',
    title: '',
    description: '',
    priority: 'medium',
    status: 'scheduled',
    scheduled_date: '',
    assigned_technician: '',
    service_type: 'repair',
    location_address: ''
  });
  const [customers, setCustomers] = useState([]);
  const [technicians, setTechnicians] = useState([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
        const [customersData, techniciansData] = await Promise.all([
            Customer.list(),
            Technician.list()
        ]);
        setCustomers(customersData);
        setTechnicians(techniciansData);
    };
    fetchData();
  }, []);

  useEffect(() => {
    if (job) {
      setFormData({
        customer_id: job.customer_id || '',
        title: job.title || '',
        description: job.description || '',
        priority: job.priority || 'medium',
        status: job.status || 'scheduled',
        scheduled_date: job.scheduled_date ? new Date(job.scheduled_date).toISOString().slice(0, 16) : '',
        assigned_technician: job.assigned_technician || '',
        service_type: job.service_type || 'repair',
        location_address: job.location_address || ''
      });
    } else {
       setFormData({
        customer_id: '',
        title: '',
        description: '',
        priority: 'medium',
        status: 'scheduled',
        scheduled_date: new Date(Date.now() + 60 * 60 * 1000).toISOString().slice(0, 16), // Default to one hour from now
        assigned_technician: '',
        service_type: 'repair',
        location_address: ''
      });
    }
  }, [job]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  
  const handleSelectChange = (name, value) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (name === 'customer_id') {
        const selectedCustomer = customers.find(c => c.id === value);
        if (selectedCustomer) {
            setFormData(prev => ({ ...prev, location_address: selectedCustomer.address }));
        }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSaving(true);
    try {
      const dataToSave = {
        ...formData,
        job_number: formData.job_number || `JOB-${Date.now()}`
      };

      if (job) {
        await Job.update(job.id, dataToSave);
      } else {
        await Job.create(dataToSave);
      }
      onSave();
    } catch (error) {
      console.error("Failed to save job:", error);
    }
    setIsSaving(false);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="customer_id">Customer</Label>
          <Select name="customer_id" value={formData.customer_id} onValueChange={(value) => handleSelectChange('customer_id', value)}>
            <SelectTrigger><SelectValue placeholder="Select a customer" /></SelectTrigger>
            <SelectContent>
              {customers.map(c => <SelectItem key={c.id} value={c.id}>{c.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="title">Job Title</Label>
          <Input id="title" name="title" value={formData.title} onChange={handleChange} required />
        </div>
        <div className="md:col-span-2">
          <Label htmlFor="description">Description</Label>
          <Textarea id="description" name="description" value={formData.description} onChange={handleChange} />
        </div>
        <div>
          <Label htmlFor="location_address">Service Location</Label>
          <Input id="location_address" name="location_address" value={formData.location_address} onChange={handleChange} />
        </div>
        <div>
          <Label htmlFor="scheduled_date">Scheduled Date & Time</Label>
          <Input id="scheduled_date" name="scheduled_date" type="datetime-local" value={formData.scheduled_date} onChange={handleChange} required />
        </div>
        <div>
          <Label htmlFor="assigned_technician">Assign Technician</Label>
          <Select name="assigned_technician" value={formData.assigned_technician} onValueChange={(value) => handleSelectChange('assigned_technician', value)}>
            <SelectTrigger><SelectValue placeholder="Select a technician" /></SelectTrigger>
            <SelectContent>
              {technicians.map(t => <SelectItem key={t.id} value={t.name}>{t.name}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
         <div>
          <Label htmlFor="priority">Priority</Label>
          <Select name="priority" value={formData.priority} onValueChange={(value) => handleSelectChange('priority', value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="low">Low</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="high">High</SelectItem>
              <SelectItem value="emergency">Emergency</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="status">Status</Label>
          <Select name="status" value={formData.status} onValueChange={(value) => handleSelectChange('status', value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="scheduled">Scheduled</SelectItem>
              <SelectItem value="in_progress">In Progress</SelectItem>
              <SelectItem value="completed">Completed</SelectItem>
              <SelectItem value="cancelled">Cancelled</SelectItem>
              <SelectItem value="on_hold">On Hold</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div>
          <Label htmlFor="service_type">Service Type</Label>
          <Select name="service_type" value={formData.service_type} onValueChange={(value) => handleSelectChange('service_type', value)}>
            <SelectTrigger><SelectValue /></SelectTrigger>
            <SelectContent>
                <SelectItem value="repair">Repair</SelectItem>
                <SelectItem value="installation">Installation</SelectItem>
                <SelectItem value="maintenance">Maintenance</SelectItem>
                <SelectItem value="emergency">Emergency</SelectItem>
                <SelectItem value="inspection">Inspection</SelectItem>
                <SelectItem value="consultation">Consultation</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="flex justify-end gap-2 pt-4">
        <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={isSaving}>
          {isSaving ? 'Saving...' : 'Save Job'}
        </Button>
      </div>
    </form>
  );
}