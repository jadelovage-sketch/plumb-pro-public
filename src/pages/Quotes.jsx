import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Plus } from "lucide-react";

export default function Quotes() {
  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Quotes</h1>
          <p className="text-slate-600 mt-1">Create, send, and track job estimates.</p>
        </div>
        <Button className="bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 gap-2" disabled>
          <Plus className="w-4 h-4" />
          New Quote
        </Button>
      </div>

      <Card>
        <CardContent className="p-8 text-center">
          <FileText className="w-16 h-16 mx-auto mb-4 text-slate-400" />
          <h3 className="text-xl font-semibold text-slate-800 mb-2">Good, Better, Best Quoting System Coming Soon</h3>
          <p className="text-slate-600 max-w-md mx-auto">
            This feature is currently in development. Soon you'll be able to create professional, tiered quotes in minutes, track acceptance rates, and convert more estimates into jobs.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}