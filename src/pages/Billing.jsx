import React, { useState, useEffect } from "react";
import { Subscription } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  CheckCircle2,
  Star,
  Zap,
  Crown,
  Calendar,
  DollarSign
} from "lucide-react";

import PricingCard from "../components/billing/PricingCard";
import BillingHistory from "../components/billing/BillingHistory";

export default function Billing() {
  const [subscription, setSubscription] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState('professional');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadSubscription();
  }, []);

  const loadSubscription = async () => {
    setIsLoading(true);
    try {
      const subscriptions = await Subscription.list(undefined, 1);
      setSubscription(subscriptions[0] || null);
    } catch (error) {
      console.error("Error loading subscription:", error);
    }
    setIsLoading(false);
  };

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      price: 49,
      icon: Star,
      description: 'Perfect for small plumbing businesses',
      features: [
        'Up to 2 technicians',
        '50 jobs per month',
        'Basic scheduling',
        'Customer portal',
        'Mobile app',
        'Email support'
      ],
      color: 'blue'
    },
    {
      id: 'professional',
      name: 'Professional',
      price: 99,
      icon: Zap,
      description: 'Most popular for growing businesses',
      features: [
        'Up to 10 technicians',
        'Unlimited jobs',
        'Advanced scheduling & dispatch',
        'GPS tracking',
        'Quote & invoice automation',
        'Service agreements',
        'Priority support',
        'Reporting & analytics'
      ],
      color: 'green',
      popular: true
    },
    {
      id: 'enterprise',
      name: 'Enterprise',
      price: 199,
      icon: Crown,
      description: 'Complete solution for large operations',
      features: [
        'Unlimited technicians',
        'Unlimited jobs',
        'AI-powered dispatch',
        'Multi-location support',
        'Advanced reporting',
        'API access',
        'Custom integrations',
        'Dedicated support manager',
        'White-label options'
      ],
      color: 'purple'
    }
  ];

  const handlePlanSelect = async (planId) => {
    try {
      const plan = plans.find(p => p.id === planId);
      
      if (subscription) {
        // Update existing subscription
        await Subscription.update(subscription.id, {
          plan_name: planId,
          monthly_price: plan.price,
          features: plan.features,
          max_technicians: planId === 'starter' ? 2 : planId === 'professional' ? 10 : -1,
          max_jobs_per_month: planId === 'starter' ? 50 : -1,
          status: 'active'
        });
      } else {
        // Create new subscription
        await Subscription.create({
          plan_name: planId,
          monthly_price: plan.price,
          features: plan.features,
          max_technicians: planId === 'starter' ? 2 : planId === 'professional' ? 10 : -1,
          max_jobs_per_month: planId === 'starter' ? 50 : -1,
          status: 'active',
          company_name: 'PlumbPro Business',
          billing_address: '123 Business St',
          billing_date: new Date().toISOString().split('T')[0],
          next_billing_date: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
        });
      }
      
      loadSubscription();
    } catch (error) {
      console.error("Error updating subscription:", error);
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold text-slate-900 mb-3">Subscription & Billing</h1>
        <p className="text-slate-600">Choose the perfect plan for your plumbing business</p>
      </div>

      {/* Current Subscription Status */}
      {subscription && (
        <Card className="bg-gradient-to-r from-blue-50 to-blue-100 border-blue-200">
          <CardHeader>
            <CardTitle className="text-blue-900 flex items-center gap-2">
              <CreditCard className="w-5 h-5" />
              Current Subscription
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-4 gap-4">
              <div className="text-center">
                <p className="text-sm text-blue-600">Plan</p>
                <p className="font-bold text-blue-900 capitalize text-lg">
                  {subscription.plan_name}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-blue-600">Monthly Cost</p>
                <p className="font-bold text-blue-900 text-lg">
                  ${subscription.monthly_price}
                </p>
              </div>
              <div className="text-center">
                <p className="text-sm text-blue-600">Status</p>
                <Badge className={`${
                  subscription.status === 'active' ? 'bg-green-100 text-green-800' :
                  subscription.status === 'trial' ? 'bg-yellow-100 text-yellow-800' :
                  'bg-red-100 text-red-800'
                }`}>
                  {subscription.status}
                </Badge>
              </div>
              <div className="text-center">
                <p className="text-sm text-blue-600">Next Billing</p>
                <p className="font-bold text-blue-900">
                  {new Date(subscription.next_billing_date).toLocaleDateString()}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Pricing Plans */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900 text-center mb-8">Choose Your Plan</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map(plan => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isCurrentPlan={subscription?.plan_name === plan.id}
              onSelect={() => handlePlanSelect(plan.id)}
            />
          ))}
        </div>
      </div>

      {/* Features Comparison */}
      <Card>
        <CardHeader>
          <CardTitle className="text-center">Feature Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Features</th>
                  <th className="text-center py-3 px-4">Starter</th>
                  <th className="text-center py-3 px-4">Professional</th>
                  <th className="text-center py-3 px-4">Enterprise</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                <tr className="border-b">
                  <td className="py-3 px-4">Max Technicians</td>
                  <td className="text-center py-3 px-4">2</td>
                  <td className="text-center py-3 px-4">10</td>
                  <td className="text-center py-3 px-4">Unlimited</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4">Monthly Jobs</td>
                  <td className="text-center py-3 px-4">50</td>
                  <td className="text-center py-3 px-4">Unlimited</td>
                  <td className="text-center py-3 px-4">Unlimited</td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4">GPS Tracking</td>
                  <td className="text-center py-3 px-4">-</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="py-3 px-4">AI Dispatch</td>
                  <td className="text-center py-3 px-4">-</td>
                  <td className="text-center py-3 px-4">-</td>
                  <td className="text-center py-3 px-4">
                    <CheckCircle2 className="w-5 h-5 text-green-500 mx-auto" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Billing History */}
      <BillingHistory subscription={subscription} />
    </div>
  );
}