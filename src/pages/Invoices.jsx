import React, { useState, useEffect, useMemo } from 'react';
import { Invoice, Customer } from "@/api/entities";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DollarSign, Filter, Search } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { Input } from "@/components/ui/input";

const statusColors = {
  draft: "bg-gray-100 text-gray-800",
  sent: "bg-blue-100 text-blue-800",
  paid: "bg-green-100 text-green-800",
  overdue: "bg-red-100 text-red-800",
  cancelled: "bg-red-200 text-red-900"
};

export default function Invoices() {
  const [invoices, setInvoices] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setIsLoading(true);
    try {
      const [invoicesData, customersData] = await Promise.all([
        Invoice.list('-invoice_date'),
        Customer.list()
      ]);
      setInvoices(invoicesData);
      setCustomers(customersData);
    } catch (error) {
      console.error("Error loading invoice data:", error);
    }
    setIsLoading(false);
  };
  
  const getCustomerName = (customerId) => {
    const customer = customers.find(c => c.id === customerId);
    return customer ? customer.name : 'Unknown Customer';
  }

  const filteredInvoices = useMemo(() => {
    return invoices.filter(invoice => {
      const customerName = getCustomerName(invoice.customer_id).toLowerCase();
      const invoiceNumber = invoice.invoice_number?.toLowerCase() || '';
      return customerName.includes(searchQuery.toLowerCase()) || invoiceNumber.includes(searchQuery.toLowerCase());
    });
  }, [invoices, customers, searchQuery]);

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Invoicing</h1>
          <p className="text-slate-600 mt-1">Manage invoices and get paid faster.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <Input 
            placeholder="Search by customer or invoice #"
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

       <Card>
          <TableHeader>
            <TableRow>
              <TableHead>Invoice #</TableHead>
              <TableHead>Customer</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Due Date</TableHead>
              <TableHead>Amount</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {isLoading ? (
              Array(5).fill(0).map((_, i) => (
                <TableRow key={i}>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-32" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-24" /></TableCell>
                  <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                  <TableCell><Skeleton className="h-6 w-20 rounded-full" /></TableCell>
                </TableRow>
              ))
            ) : filteredInvoices.map(invoice => (
              <TableRow key={invoice.id}>
                <TableCell className="font-medium text-blue-600">{invoice.invoice_number}</TableCell>
                <TableCell>{getCustomerName(invoice.customer_id)}</TableCell>
                <TableCell>{format(new Date(invoice.invoice_date), 'MMM d, yyyy')}</TableCell>
                <TableCell>{format(new Date(invoice.due_date), 'MMM d, yyyy')}</TableCell>
                <TableCell>${invoice.total_amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</TableCell>
                <TableCell>
                  <Badge className={statusColors[invoice.status]}>
                    {invoice.status.charAt(0).toUpperCase() + invoice.status.slice(1)}
                  </Badge>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Card>
        {filteredInvoices.length === 0 && !isLoading && (
          <Card>
            <CardContent className="p-8 text-center">
              <DollarSign className="w-16 h-16 mx-auto mb-4 text-slate-400" />
              <h3 className="text-xl font-semibold text-slate-800 mb-2">No Invoices Found</h3>
              <p className="text-slate-600 max-w-md mx-auto">
                Invoices will appear here automatically after a technician completes a job.
              </p>
            </CardContent>
          </Card>
        )}
    </div>
  );
}