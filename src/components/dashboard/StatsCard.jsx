import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { TrendingUp } from "lucide-react";

const colorClasses = {
  blue: "bg-blue-500 text-blue-500 bg-blue-50",
  green: "bg-green-500 text-green-500 bg-green-50",
  purple: "bg-purple-500 text-purple-500 bg-purple-50",
  orange: "bg-orange-500 text-orange-500 bg-orange-50"
};

export default function StatsCard({ title, value, icon: Icon, color, trend }) {
  const [bgClass, textClass, lightBgClass] = colorClasses[color].split(' ');

  return (
    <Card className="relative overflow-hidden border-none shadow-lg hover:shadow-xl transition-all duration-300">
      <div className={`absolute top-0 right-0 w-24 h-24 ${lightBgClass} rounded-full opacity-20 transform translate-x-6 -translate-y-6`} />
      <CardContent className="p-6">
        <div className="flex justify-between items-start">
          <div>
            <p className="text-sm font-medium text-slate-600 mb-2">{title}</p>
            <p className="text-3xl font-bold text-slate-900">{value}</p>
          </div>
          <div className={`p-3 rounded-xl ${lightBgClass}`}>
            <Icon className={`w-6 h-6 ${textClass}`} />
          </div>
        </div>
        {trend && (
          <div className="flex items-center mt-4 text-sm">
            <TrendingUp className="w-4 h-4 mr-1 text-green-500" />
            <span className="text-slate-600">{trend}</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}