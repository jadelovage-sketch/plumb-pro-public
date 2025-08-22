import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { Receipt, Calendar } from "lucide-react";

export default function BillingHistory({ subscription }) {
  // Mock billing history - in real app this would come from API
  const billingHistory = subscription ? [
    {
      id: '1',
      date: subscription.billing_date,
      amount: subscription.monthly_price,
      plan: subscription.plan_name,
      status: 'paid',
      invoice: 'INV-001'
    }
  ] : [];

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Receipt className="w-5 h-5" />
          Billing History
        </CardTitle>
      </CardHeader>
      <CardContent>
        {billingHistory.length > 0 ? (
          <div className="space-y-4">
            {billingHistory.map(bill => (
              <div key={bill.id} className="flex justify-between items-center p-4 border rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">
                      {bill.plan.charAt(0).toUpperCase() + bill.plan.slice(1)} Plan
                    </p>
                    <p className="text-sm text-slate-600">
                      {format(new Date(bill.date), 'MMM d, yyyy')}
                    </p>
                  </div>
                </div>
                
                <div className="text-right">
                  <p className="font-bold text-slate-900">${bill.amount}</p>
                  <Badge className="bg-green-100 text-green-800">
                    Paid
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8 text-slate-500">
            <Receipt className="w-12 h-12 mx-auto mb-3 opacity-50" />
            <p>No billing history available</p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}