import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Star } from "lucide-react";

const colorClasses = {
  blue: "border-blue-200 bg-blue-50",
  green: "border-green-200 bg-green-50",
  purple: "border-purple-200 bg-purple-50"
};

export default function PricingCard({ plan, isCurrentPlan, onSelect }) {
  const Icon = plan.icon;
  
  return (
    <Card className={`relative ${plan.popular ? 'ring-2 ring-blue-500' : ''} ${
      isCurrentPlan ? colorClasses[plan.color] : ''
    }`}>
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
          <Badge className="bg-blue-500 text-white px-3 py-1">
            <Star className="w-3 h-3 mr-1" />
            Most Popular
          </Badge>
        </div>
      )}

      <CardHeader className="text-center pb-4">
        <div className={`w-12 h-12 mx-auto mb-4 rounded-xl flex items-center justify-center ${
          plan.color === 'blue' ? 'bg-blue-100' :
          plan.color === 'green' ? 'bg-green-100' :
          'bg-purple-100'
        }`}>
          <Icon className={`w-6 h-6 ${
            plan.color === 'blue' ? 'text-blue-600' :
            plan.color === 'green' ? 'text-green-600' :
            'text-purple-600'
          }`} />
        </div>
        <h3 className="text-xl font-bold text-slate-900">{plan.name}</h3>
        <p className="text-slate-600 text-sm">{plan.description}</p>
        <div className="flex items-baseline justify-center gap-1 mt-4">
          <span className="text-3xl font-bold text-slate-900">${plan.price}</span>
          <span className="text-slate-600">/month</span>
        </div>
      </CardHeader>

      <CardContent>
        <ul className="space-y-3 mb-6">
          {plan.features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
              <span className="text-sm text-slate-700">{feature}</span>
            </li>
          ))}
        </ul>

        <Button 
          onClick={onSelect}
          className={`w-full ${
            isCurrentPlan 
              ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' 
              : plan.popular
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
          }`}
          disabled={isCurrentPlan}
        >
          {isCurrentPlan ? 'Current Plan' : 'Select Plan'}
        </Button>
      </CardContent>
    </Card>
  );
}