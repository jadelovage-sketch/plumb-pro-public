
import React, { useState } from "react";
import { Job, Invoice } from "@/api/entities";
import { UploadFile } from "@/api/integrations";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { format } from "date-fns";
import {
  ArrowLeft,
  Phone,
  MapPin,
  Camera,
  FileText,
  CheckCircle2,
  Clock,
  User,
  Navigation,
  DollarSign,
  Plus,
  Minus
} from "lucide-react";

export default function JobDetails({ job, customer, onBack, onJobUpdate }) {
  const [currentStep, setCurrentStep] = useState('details');
  const [photos, setPhotos] = useState(job.photos || []);
  const [isUploading, setIsUploading] = useState(false);
  const [notes, setNotes] = useState(job.completion_notes || '');
  const [materials, setMaterials] = useState(job.materials_used || []);
  const [laborHours, setLaborHours] = useState(job.labor_hours || 0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const addMaterial = () => {
    setMaterials([...materials, { item: '', quantity: 1, cost: 0 }]);
  };

  const updateMaterial = (index, field, value) => {
    const newMaterials = [...materials];
    newMaterials[index] = { ...newMaterials[index], [field]: value };
    setMaterials(newMaterials);
  };

  const removeMaterial = (index) => {
    setMaterials(materials.filter((_, i) => i !== index));
  };

  const calculateTotal = () => {
    const materialsCost = materials.reduce((sum, m) => sum + (m.quantity * m.cost), 0);
    const laborCost = laborHours * 75; // $75/hour rate
    return materialsCost + laborCost;
  };

  const handlePhotoUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const { file_url } = await UploadFile({ file });
      const updatedPhotos = [...photos, file_url];
      setPhotos(updatedPhotos);

      // Persist the photo URLs to the job entity immediately
      await Job.update(job.id, { photos: updatedPhotos });
    } catch (error) {
      console.error("Error uploading photo:", error);
      // Optionally show a user-friendly error message
    }
    setIsUploading(false);
    // Clear the input to allow re-uploading the same file if needed
    event.target.value = '';
  };

  const completeJob = async () => {
    setIsSubmitting(true);
    try {
      // Update job status and details
      await Job.update(job.id, {
        status: 'completed',
        completion_notes: notes,
        materials_used: materials,
        labor_hours: laborHours,
        photos: photos,
        total_cost: calculateTotal()
      });

      // Create invoice
      const lineItems = [
        ...materials.map(m => ({
          description: m.item,
          quantity: m.quantity,
          rate: m.cost,
          amount: m.quantity * m.cost
        })),
        {
          description: `Labor (${laborHours} hours)`,
          quantity: laborHours,
          rate: 75,
          amount: laborHours * 75
        }
      ];

      await Invoice.create({
        customer_id: job.customer_id,
        job_id: job.id,
        invoice_number: `INV-${Date.now()}`,
        invoice_date: new Date().toISOString().split('T')[0],
        due_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
        line_items: lineItems,
        subtotal: calculateTotal(),
        tax_amount: calculateTotal() * 0.08, // Assuming 8% tax
        total_amount: calculateTotal() * 1.08, // Assuming 8% tax
        status: 'sent'
      });

      onJobUpdate();
      onBack();
    } catch (error) {
      console.error("Error completing job:", error);
      // Optionally show a user-friendly error message
    }
    setIsSubmitting(false);
  };

  const openMaps = () => {
    if (job.location_address) {
      window.open(`https://maps.google.com/?q=${encodeURIComponent(job.location_address)}`, '_blank');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 p-4">
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            size="icon"
            onClick={onBack}
            className="shrink-0"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-bold text-slate-900 truncate">{job.title}</h1>
            <p className="text-sm text-slate-600">Job #{job.job_number}</p>
          </div>
          <Badge className={job.priority === 'emergency' ? 'bg-red-100 text-red-700' : 'bg-blue-100 text-blue-700'}>
            {job.priority}
          </Badge>
        </div>
      </div>

      {/* Navigation Steps */}
      <div className="bg-white border-b border-slate-100 px-4 py-3">
        <div className="flex gap-4 overflow-x-auto">
          {[
            { id: 'details', label: 'Details', icon: FileText },
            { id: 'photos', label: 'Photos', icon: Camera },
            { id: 'materials', label: 'Materials', icon: Plus },
            { id: 'complete', label: 'Complete', icon: CheckCircle2 }
          ].map(step => (
            <Button
              key={step.id}
              variant={currentStep === step.id ? "default" : "ghost"}
              size="sm"
              onClick={() => setCurrentStep(step.id)}
              className={`flex items-center gap-2 whitespace-nowrap ${
                currentStep === step.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-slate-600'
              }`}
            >
              <step.icon className="w-4 h-4" />
              {step.label}
            </Button>
          ))}
        </div>
      </div>

      <div className="p-4 space-y-4">
        {currentStep === 'details' && (
          <>
            {/* Job Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <FileText className="w-5 h-5" />
                  Job Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="text-sm font-medium text-slate-600">Description</p>
                  <p className="text-slate-900">{job.description}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm font-medium text-slate-600">Scheduled</p>
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-slate-400" />
                      <span>{format(new Date(job.scheduled_date), 'MMM d, h:mm a')}</span>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-600">Duration</p>
                    <p>{job.estimated_duration || 'TBD'} hours</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Customer Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center gap-2">
                  <User className="w-5 h-5" />
                  Customer
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {customer && (
                  <>
                    <div className="flex justify-between items-center">
                      <span className="font-medium">{customer.name}</span>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => window.open(`tel:${customer.phone}`)}
                        className="gap-2"
                      >
                        <Phone className="w-4 h-4" />
                        Call
                      </Button>
                    </div>
                    
                    <div className="flex items-start gap-2">
                      <MapPin className="w-4 h-4 text-slate-400 mt-1" />
                      <div className="flex-1">
                        <p className="text-slate-900">{job.location_address}</p>
                        <Button 
                          size="sm" 
                          variant="link" 
                          className="p-0 h-auto text-blue-600"
                          onClick={openMaps}
                        >
                          <Navigation className="w-4 h-4 mr-1" />
                          Get Directions
                        </Button>
                      </div>
                    </div>

                    {customer.service_agreement_type !== 'none' && (
                      <Badge variant="secondary" className="bg-green-100 text-green-800">
                        Service Agreement: {customer.service_agreement_type}
                      </Badge>
                    )}
                  </>
                )}
              </CardContent>
            </Card>
          </>
        )}

        {currentStep === 'photos' && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Camera className="w-5 h-5" />
                Job Photos
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <input
                type="file"
                id="photo-upload"
                className="hidden"
                accept="image/*"
                onChange={handlePhotoUpload}
                disabled={isUploading}
              />
              <label 
                htmlFor="photo-upload" 
                className="cursor-pointer"
              >
                <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg hover:bg-slate-50 transition-colors">
                  {isUploading ? (
                    <>
                      <div className="flex justify-center items-center mb-3">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
                      </div>
                      <p className="text-slate-600 mb-3">Uploading...</p>
                    </>
                  ) : (
                    <>
                      <Camera className="w-12 h-12 mx-auto mb-3 text-slate-400" />
                      <p className="text-slate-600 mb-3">Capture job progress photos</p>
                      <Button as="span" variant="outline" className="pointer-events-none">
                        <Camera className="w-4 h-4 mr-2" />
                        Add Photo
                      </Button>
                    </>
                  )}
                </div>
              </label>
              
              {photos.length > 0 && (
                <div>
                  <h4 className="font-medium text-slate-800 mb-2">Uploaded Photos ({photos.length})</h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {photos.map((photo, index) => (
                      <div key={index} className="relative group">
                        <img 
                          src={photo} 
                          alt={`Job photo ${index + 1}`}
                          className="w-full aspect-square object-cover rounded-lg"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        )}

        {currentStep === 'materials' && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Plus className="w-5 h-5" />
                Materials & Labor
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Labor Hours */}
              <div>
                <label className="text-sm font-medium text-slate-600">Labor Hours</label>
                <Input
                  type="number"
                  value={laborHours}
                  onChange={(e) => setLaborHours(parseFloat(e.target.value) || 0)}
                  placeholder="Hours worked"
                  className="mt-1"
                />
                <p className="text-xs text-slate-500 mt-1">Rate: $75/hour</p>
              </div>

              {/* Materials */}
              <div>
                <div className="flex justify-between items-center mb-3">
                  <label className="text-sm font-medium text-slate-600">Materials Used</label>
                  <Button size="sm" onClick={addMaterial} variant="outline">
                    <Plus className="w-4 h-4 mr-1" />
                    Add
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {materials.map((material, index) => (
                    <div key={index} className="grid grid-cols-12 gap-2 items-end">
                      <Input
                        placeholder="Item"
                        value={material.item}
                        onChange={(e) => updateMaterial(index, 'item', e.target.value)}
                        className="col-span-5"
                      />
                      <Input
                        type="number"
                        placeholder="Qty"
                        value={material.quantity}
                        onChange={(e) => updateMaterial(index, 'quantity', parseInt(e.target.value) || 0)}
                        className="col-span-3"
                      />
                      <Input
                        type="number"
                        placeholder="$"
                        value={material.cost}
                        onChange={(e) => updateMaterial(index, 'cost', parseFloat(e.target.value) || 0)}
                        className="col-span-3"
                      />
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        onClick={() => removeMaterial(index)}
                        className="col-span-1"
                      >
                        <Minus className="w-4 h-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Total */}
              <div className="border-t pt-4">
                <div className="flex justify-between items-center text-lg font-semibold">
                  <span>Total Cost:</span>
                  <span>${calculateTotal().toFixed(2)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        {currentStep === 'complete' && (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5" />
                Complete Job
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-600">Completion Notes</label>
                <Textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Describe work completed, any issues, or follow-up needed..."
                  className="mt-1 h-32"
                />
              </div>

              <div className="bg-slate-50 p-4 rounded-lg space-y-2">
                <h3 className="font-medium text-slate-900">Job Summary</h3>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="text-slate-600">Labor:</span>
                    <span className="float-right">{laborHours}h × $75</span>
                  </div>
                  <div>
                    <span className="text-slate-600">Materials:</span>
                    <span className="float-right">{materials.length} items</span>
                  </div>
                  <div className="col-span-2 border-t border-slate-200 pt-2">
                    <span className="font-medium">Total:</span>
                    <span className="float-right font-medium">${calculateTotal().toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <Button 
                onClick={completeJob}
                disabled={isSubmitting}
                className="w-full bg-green-600 hover:bg-green-700"
              >
                {isSubmitting ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    Completing...
                  </div>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Complete Job & Generate Invoice
                  </>
                )}
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
