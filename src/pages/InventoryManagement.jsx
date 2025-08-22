
import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { 
  Package,
  Settings,
  BarChart3,
  AlertTriangle,
  CheckCircle2,
  Clock,
  TrendingUp
} from "lucide-react";

export default function InventoryManagement() {
  const [inventorySettings, setInventorySettings] = useState({
    trackingStartDate: '1/1/2019',
    negativeQuantity: false,
    replenishmentMax: false,
    serializedInventory: true,
    bulkUpload: true,
    binTracking: false,
    itemDefinition: 'singular',
    costingMethod: 'standard'
  });
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
      setIsSaving(true);
      setShowSuccess(false);
      // Simulate API call
      setTimeout(() => {
          setIsSaving(false);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
      }, 1000);
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="bg-white p-4 rounded-xl shadow-sm border">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h1 className="text-2xl font-bold text-slate-800">Inventory Configuration</h1>
            <p className="text-slate-600 mt-1">Configure inventory tracking, bin management, and automated purchase orders</p>
          </div>
          <div className="flex items-center gap-4">
            {showSuccess && <p className="text-sm text-green-600">Configuration Saved!</p>}
             <Button onClick={handleSave} disabled={isSaving} className="bg-blue-600 hover:bg-blue-700 gap-2">
                {isSaving ? (
                     <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                        Saving...
                    </>
                ) : (
                    <>
                        <Settings className="w-4 h-4" />
                        Save Configuration
                    </>
                )}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="inventory" className="w-full">
          <TabsList>
            <TabsTrigger value="inventory">Inventory</TabsTrigger>
            <TabsTrigger value="purchasing">Purchasing</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Configuration Settings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Settings */}
          <Card>
            <CardHeader>
              <CardTitle>Inventory Tracking Settings</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label className="text-sm font-medium text-slate-700">Inventory Tracking Start Date</Label>
                <div className="flex items-center gap-2 mt-2">
                  <Input 
                    value={inventorySettings.trackingStartDate}
                    onChange={(e) => setInventorySettings({
                      ...inventorySettings, 
                      trackingStartDate: e.target.value
                    })}
                    className="w-32"
                  />
                  <Button variant="outline" size="sm">
                    <Settings className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-medium text-slate-800">Enable Negative Quantity</Label>
                    <p className="text-sm text-slate-600">Allow Quantity Available to be negative</p>
                  </div>
                  <Switch
                    checked={inventorySettings.negativeQuantity}
                    onCheckedChange={(checked) => setInventorySettings({
                      ...inventorySettings,
                      negativeQuantity: checked
                    })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-medium text-slate-800">Only Replenish Max</Label>
                    <p className="text-sm text-slate-600">
                      When checked, Replenishment will only order up to the maximum set on the template, 
                      even if the current inventory balance is negative.
                    </p>
                  </div>
                  <Switch
                    checked={inventorySettings.replenishmentMax}
                    onCheckedChange={(checked) => setInventorySettings({
                      ...inventorySettings,
                      replenishmentMax: checked
                    })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-medium text-slate-800">Enable Serialized Inventory</Label>
                    <p className="text-sm text-slate-600">
                      Allow tracking and managing items using serial numbers
                      <br />
                      <span className="text-blue-600">(This action is irreversible)</span>
                    </p>
                  </div>
                  <Switch
                    checked={inventorySettings.serializedInventory}
                    onCheckedChange={(checked) => setInventorySettings({
                      ...inventorySettings,
                      serializedInventory: checked
                    })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-medium text-slate-800">Show bulk select upload option in Pricebook</Label>
                    <p className="text-sm text-slate-600">
                      <span className="text-blue-600">(This action is irreversible)</span>
                    </p>
                  </div>
                  <Switch
                    checked={inventorySettings.bulkUpload}
                    onCheckedChange={(checked) => setInventorySettings({
                      ...inventorySettings,
                      bulkUpload: checked
                    })}
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <Label className="font-medium text-slate-800">Enable Bin Tracking</Label>
                    <p className="text-sm text-slate-600">
                      This feature will enable you to track your items at different inventory location more granularly
                      <br />
                      <span className="text-blue-600">(This action is irreversible)</span>
                    </p>
                  </div>
                  <Switch
                    checked={inventorySettings.binTracking}
                    onCheckedChange={(checked) => setInventorySettings({
                      ...inventorySettings,
                      binTracking: checked
                    })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Item Definition */}
          <Card>
            <CardHeader>
              <CardTitle>Item Definition</CardTitle>
            </CardHeader>
            <CardContent>
              <RadioGroup
                value={inventorySettings.itemDefinition}
                onValueChange={(value) => setInventorySettings({
                  ...inventorySettings,
                  itemDefinition: value
                })}
                className="space-y-4"
              >
                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="singular" id="singular" className="mt-1" />
                  <div className="space-y-2">
                    <Label htmlFor="singular" className="font-medium">Singular</Label>
                    <p className="text-sm text-slate-600">
                      Items marked as inventory tracking will only be always be treated as individual items. 
                      The OHIO US GAAP standard and is recommended to be selected as it may yield 
                      inaccurate inventory valuation.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <RadioGroupItem value="dual" id="dual" className="mt-1" />
                  <div className="space-y-2">
                    <Label htmlFor="dual" className="font-medium">Dual</Label>
                    <p className="text-sm text-slate-600">
                      Items marked as inventory tracking will be treated as inventory if the item is not 
                      procured for a job or project, and non-inventory when getting expensed as its 
                      purchased if the item is procured for a job or project.
                    </p>
                  </div>
                </div>
              </RadioGroup>
            </CardContent>
          </Card>

          {/* Costing Method */}
          <Card>
            <CardHeader>
              <CardTitle>Costing Method</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <Label className="font-medium text-slate-800">Standard Costing</Label>
                  <p className="text-sm text-slate-600 mt-1">
                    Standard costing is currently selected and configured for your organization.
                  </p>
                </div>
                <Button variant="outline" size="sm">Configure</Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Inventory Management Info */}
        <div className="space-y-6">
          <Card className="bg-blue-50 border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">Inventory Management</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-blue-800 text-sm">
                Inventory configurations lets you enable serialized inventory, bin tracking, and automatically create a bill when a purchase order (PO) is received.
              </p>
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">
                Next Feature
              </Button>
            </CardContent>
          </Card>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <Package className="w-8 h-8 mx-auto mb-2 text-blue-600" />
                <div className="text-2xl font-bold text-slate-900">248</div>
                <div className="text-sm text-slate-600">Inventory Items</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <AlertTriangle className="w-8 h-8 mx-auto mb-2 text-orange-600" />
                <div className="text-2xl font-bold text-slate-900">12</div>
                <div className="text-sm text-slate-600">Low Stock Alerts</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <TrendingUp className="w-8 h-8 mx-auto mb-2 text-green-600" />
                <div className="text-2xl font-bold text-slate-900">$42,580</div>
                <div className="text-sm text-slate-600">Total Inventory Value</div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <Clock className="w-8 h-8 mx-auto mb-2 text-purple-600" />
                <div className="text-2xl font-bold text-slate-900">5</div>
                <div className="text-sm text-slate-600">Pending Orders</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
