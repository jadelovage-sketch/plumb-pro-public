import React from "react";
import { Button } from "@/components/ui/button";
import {
  Wrench,
  MapPin,
  FileText,
  Clock
} from "lucide-react";

export default function TechNavigation({ activeView, onViewChange }) {
  const navItems = [
    { id: 'jobs', label: 'Jobs', icon: Wrench },
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'reports', label: 'Reports', icon: FileText },
    { id: 'timecard', label: 'Time', icon: Clock }
  ];

  return (
    <div className="bg-white border-b border-slate-200 p-4">
      <div className="flex gap-2 overflow-x-auto">
        {navItems.map(item => (
          <Button
            key={item.id}
            variant={activeView === item.id ? "default" : "ghost"}
            size="sm"
            onClick={() => onViewChange(item.id)}
            className={`flex items-center gap-2 whitespace-nowrap ${
              activeView === item.id 
                ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white' 
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <item.icon className="w-4 h-4" />
            {item.label}
          </Button>
        ))}
      </div>
    </div>
  );
}