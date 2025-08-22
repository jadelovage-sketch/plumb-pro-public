
import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Calendar, 
  MessageSquare, 
  Mail, 
  Clock, 
  MapPin, 
  User,
  Phone
} from 'lucide-react';

export default function BookingConfirmation() {
  const [smsEnabled, setSmsEnabled] = useState(true);
  const [emailEnabled, setEmailEnabled] = useState(false);
  const [smsTemplate, setSmsTemplate] = useState(
    `Hi {customer_name}! Your appointment with {company_name} is confirmed for {date} between {time_window}. Our technician will call 30 minutes before arrival. Questions? Reply or call {phone_number}.`
  );
  const [emailTemplate, setEmailTemplate] = useState(
    `Dear {customer_name},\n\nYour service appointment is confirmed!\n\nDate: {date}\nTime Window: {time_window}\nAddress: {service_address}\nTechnician: {technician_name}\n\nOur technician will call you 30 minutes before arrival.\n\nThank you for choosing {company_name}!`
  );
  const [showSuccess, setShowSuccess] = useState(false);

  const mockPreview = {
    customer_name: "Sarah Johnson",
    company_name: "Good Company Plumbing",
    date: "June 28, 2023",
    time_window: "2:00 PM - 4:00 PM",
    service_address: "123 Main St, Anytown, CA 90210",
    technician_name: "Dave Smith",
    phone_number: "(555) 123-4567"
  };

  const renderPreview = (template) => {
    let preview = template;
    Object.entries(mockPreview).forEach(([key, value]) => {
      preview = preview.replace(new RegExp(`{${key}}`, 'g'), value);
    });
    return preview;
  };

  const handleSave = () => {
    // In a real application, you would save the state to a backend here.
    // For this example, we just show a success message.
    console.log("Saving changes...", { smsEnabled, emailEnabled, smsTemplate, emailTemplate });
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000); // Hide success message after 3 seconds
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Booking Confirmations</h2>
          <p className="text-slate-600 mt-1">Turn on booking notifications to ensure customers automatically receive booking confirmation as soon as they schedule an appointment.</p>
        </div>
        <div className="flex items-center gap-4">
            {showSuccess && <p className="text-sm text-green-600">Changes Saved!</p>}
            <Button onClick={handleSave} className="bg-blue-600 hover:bg-blue-700">Save Changes</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="w-5 h-5" />
                SMS Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="sms-enabled">Enable SMS booking confirmations</Label>
                  <p className="text-sm text-slate-500">Send automatic text confirmations</p>
                </div>
                <Switch
                  id="sms-enabled"
                  checked={smsEnabled}
                  onCheckedChange={setSmsEnabled}
                />
              </div>
              
              {smsEnabled && (
                <div className="space-y-2">
                  <Label htmlFor="sms-template">SMS Template</Label>
                  <Textarea
                    id="sms-template"
                    value={smsTemplate}
                    onChange={(e) => setSmsTemplate(e.target.value)}
                    rows={4}
                    className="text-sm"
                  />
                  <p className="text-xs text-slate-500">
                    Available variables: {'{customer_name}'}, {'{company_name}'}, {'{date}'}, {'{time_window}'}, {'{phone_number}'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Mail className="w-5 h-5" />
                Email Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="email-enabled">Enable email booking confirmations</Label>
                  <p className="text-sm text-slate-500">Send automatic email confirmations</p>
                </div>
                <Switch
                  id="email-enabled"
                  checked={emailEnabled}
                  onCheckedChange={setEmailEnabled}
                />
              </div>
              
              {emailEnabled && (
                <div className="space-y-2">
                  <Label htmlFor="email-template">Email Template</Label>
                  <Textarea
                    id="email-template"
                    value={emailTemplate}
                    onChange={(e) => setEmailTemplate(e.target.value)}
                    rows={6}
                    className="text-sm"
                  />
                  <p className="text-xs text-slate-500">
                    Available variables: {'{customer_name}'}, {'{company_name}'}, {'{date}'}, {'{time_window}'}, {'{service_address}'}, {'{technician_name}'}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="sms" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="sms">SMS Preview</TabsTrigger>
                  <TabsTrigger value="email">Email Preview</TabsTrigger>
                </TabsList>
                <TabsContent value="sms" className="mt-4">
                  <div className="bg-slate-100 p-4 rounded-lg">
                    <div className="bg-white rounded-2xl p-3 max-w-xs shadow-sm">
                      <div className="flex items-center gap-2 mb-2">
                        <Phone className="w-4 h-4 text-blue-600" />
                        <span className="text-sm font-medium text-blue-600">Good Company Plumbing</span>
                      </div>
                      <p className="text-sm text-slate-900 leading-relaxed">
                        {renderPreview(smsTemplate)}
                      </p>
                      <p className="text-xs text-slate-400 mt-2">Now</p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="email" className="mt-4">
                  <div className="bg-white border rounded-lg p-4">
                    <div className="border-b pb-3 mb-3">
                      <div className="flex items-center gap-2 mb-1">
                        <Mail className="w-4 h-4 text-slate-600" />
                        <span className="font-medium">Booking Confirmation</span>
                      </div>
                      <p className="text-sm text-slate-600">From: Good Company Plumbing</p>
                    </div>
                    <div className="whitespace-pre-line text-sm text-slate-900">
                      {renderPreview(emailTemplate)}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-green-900 mb-2">Booking Confirmation Benefits</h3>
                  <ul className="text-green-800 text-sm space-y-1">
                    <li>• Reduces no-shows by up to 40%</li>
                    <li>• Improves customer satisfaction</li>
                    <li>• Arrival windows based on business hours</li>
                    <li>• Automatic delivery upon booking</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
