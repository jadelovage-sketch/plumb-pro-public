import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { Plus, Bell, Mail, MessageSquare, Settings, Trash2 } from 'lucide-react';

export default function AutomatedAlerts() {
  const [alerts, setAlerts] = useState([
    {
      id: 1,
      name: 'Job Completion Alert',
      type: 'Job Completion',
      deliveryMethod: 'Email + SMS',
      recipients: 'All Managers',
      businessUnit: 'All Units',
      isActive: true
    },
    {
      id: 2,
      name: 'Emergency Call Alert',
      type: 'Emergency Job',
      deliveryMethod: 'SMS',
      recipients: 'On-Call Team',
      businessUnit: 'All Units',
      isActive: true
    },
    {
      id: 3,
      name: 'Daily Revenue Summary',
      type: 'Revenue Report',
      deliveryMethod: 'Email',
      recipients: 'Management',
      businessUnit: 'All Units',
      isActive: false
    }
  ]);
  
  const [isAddAlertOpen, setIsAddAlertOpen] = useState(false);
  const [newAlert, setNewAlert] = useState({
    name: '',
    type: '',
    deliveryMethod: 'Email',
    recipients: '',
    businessUnit: 'All Units',
    isActive: true
  });

  const handleSaveAlert = () => {
    const alert = { ...newAlert, id: Date.now() };
    setAlerts([...alerts, alert]);
    setNewAlert({
      name: '',
      type: '',
      deliveryMethod: 'Email',
      recipients: '',
      businessUnit: 'All Units',
      isActive: true
    });
    setIsAddAlertOpen(false);
  };

  const toggleAlertStatus = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id ? { ...alert, isActive: !alert.isActive } : alert
    ));
  };

  const deleteAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Automated Alerts</h2>
          <p className="text-slate-600 mt-1">Set up alerts to notify office employees and technicians when important changes occur.</p>
        </div>
        
        <Dialog open={isAddAlertOpen} onOpenChange={setIsAddAlertOpen}>
          <DialogTrigger asChild>
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Plus className="w-4 h-4 mr-2" />
              Add Alert
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <DialogTitle>Add New Alert</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="alert-name">Alert Name</Label>
                <Input
                  id="alert-name"
                  placeholder="Enter alert name"
                  value={newAlert.name}
                  onChange={(e) => setNewAlert({...newAlert, name: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="alert-type">Type</Label>
                <Select value={newAlert.type} onValueChange={(value) => setNewAlert({...newAlert, type: value})}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select alert type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Job Completion">Job Completion</SelectItem>
                    <SelectItem value="Emergency Job">Emergency Job</SelectItem>
                    <SelectItem value="Revenue Report">Revenue Report</SelectItem>
                    <SelectItem value="Customer Review">Customer Review</SelectItem>
                    <SelectItem value="Technician Late">Technician Late</SelectItem>
                    <SelectItem value="Quote Declined">Quote Declined</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="delivery-method">Delivery Method</Label>
                <Select value={newAlert.deliveryMethod} onValueChange={(value) => setNewAlert({...newAlert, deliveryMethod: value})}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Email">Email</SelectItem>
                    <SelectItem value="SMS">SMS</SelectItem>
                    <SelectItem value="Email + SMS">Email + SMS</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipients">Recipients</Label>
                <Input
                  id="recipients"
                  placeholder="e.g., All Managers, On-Call Team"
                  value={newAlert.recipients}
                  onChange={(e) => setNewAlert({...newAlert, recipients: e.target.value})}
                />
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <Button variant="outline" onClick={() => setIsAddAlertOpen(false)}>Cancel</Button>
                <Button onClick={handleSaveAlert} disabled={!newAlert.name || !newAlert.type}>Save Alert</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Active Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {alerts.map((alert) => (
              <div key={alert.id} className="flex items-center justify-between p-4 border rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-slate-900">{alert.name}</h3>
                    <Switch
                      checked={alert.isActive}
                      onCheckedChange={() => toggleAlertStatus(alert.id)}
                    />
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <span className="flex items-center gap-1">
                      <Settings className="w-3 h-3" />
                      {alert.type}
                    </span>
                    <span className="flex items-center gap-1">
                      {alert.deliveryMethod.includes('Email') && <Mail className="w-3 h-3" />}
                      {alert.deliveryMethod.includes('SMS') && <MessageSquare className="w-3 h-3" />}
                      {alert.deliveryMethod}
                    </span>
                    <span>{alert.recipients}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => deleteAlert(alert.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <Bell className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-blue-900 mb-2">Alert Best Practices</h3>
              <p className="text-blue-800 text-sm mb-3">
                Alerts can be sent through text messages, emails, or both and can be set up for a wide multitude of scenarios.
              </p>
              <ul className="text-blue-700 text-sm space-y-1">
                <li>• Set up emergency alerts for high-priority jobs</li>
                <li>• Configure daily summaries for management</li>
                <li>• Alert technicians about schedule changes</li>
                <li>• Notify when quotes are accepted or declined</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}