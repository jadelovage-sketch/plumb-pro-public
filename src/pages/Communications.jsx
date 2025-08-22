import React, { useState } from 'react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import ConversationList from '../components/communications/ConversationList';
import ChatPanel from '../components/communications/ChatPanel';
import AutomatedAlerts from '../components/communications/AutomatedAlerts';
import BookingConfirmation from '../components/communications/BookingConfirmation';

export default function Communications() {
  const [selectedConversation, setSelectedConversation] = useState(null);

  const mockConversations = [
    { id: 1, name: 'John Smith', lastMessage: 'Thanks for coming out!', timestamp: '10:45 AM', phone: '(555) 123-4567', unread: 0 },
    { id: 2, name: 'Sarah Johnson', lastMessage: 'My appointment is at 2 PM, right?', timestamp: '9:30 AM', phone: '(555) 234-5678', unread: 2 },
    { id: 3, name: 'Mike Wilson', lastMessage: 'Can I get a quote for a new water heater?', timestamp: 'Yesterday', phone: '(555) 345-6789', unread: 0 },
    { id: 4, name: 'Unknown', lastMessage: 'Is this PlumbPro?', timestamp: 'Yesterday', phone: '(555) 987-6543', unread: 0 },
  ];

  const mockMessages = {
      1: [
          { from: 'them', text: 'Hey, just wanted to say Dave did a great job today. The sink is working perfectly.', time: '10:44 AM' },
          { from: 'me', text: 'We\'re so glad to hear that, John! Thanks for choosing us.', time: '10:45 AM' },
          { from: 'them', text: 'Thanks for coming out!', time: '10:45 AM' },
      ],
      2: [
          { from: 'them', text: 'My appointment is at 2 PM, right?', time: '9:30 AM' },
      ],
      3: [
          { from: 'them', text: 'Can I get a quote for a new water heater?', time: 'Yesterday' }
      ]
  }

  return (
    <div className="h-full flex flex-col">
      <div className="p-6 border-b bg-white">
        <h1 className="text-2xl font-bold text-slate-800">Customer Communications</h1>
        <p className="text-slate-500 mt-1">Manage all customer interactions and automated messaging.</p>
      </div>
      
      <Tabs defaultValue="sms" className="flex-1 flex flex-col">
        <div className="border-b bg-white px-6">
          <TabsList className="grid w-full grid-cols-4 max-w-md">
            <TabsTrigger value="sms">2-Way SMS</TabsTrigger>
            <TabsTrigger value="alerts">Automated Alerts</TabsTrigger>
            <TabsTrigger value="booking">Booking Confirmation</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="sms" className="flex-1 flex m-0">
          <div className="w-1/3 border-r bg-white overflow-y-auto">
            <ConversationList
              conversations={mockConversations}
              selectedConversation={selectedConversation}
              onSelect={setSelectedConversation}
            />
          </div>
          <div className="w-2/3 flex flex-col bg-slate-50">
            {selectedConversation ? (
              <ChatPanel
                conversation={selectedConversation}
                messages={mockMessages[selectedConversation.id] || []}
              />
            ) : (
              <div className="flex-grow flex items-center justify-center text-slate-500">
                <p>Select a conversation to start chatting.</p>
              </div>
            )}
          </div>
        </TabsContent>

        <TabsContent value="alerts" className="flex-1 m-0">
          <AutomatedAlerts />
        </TabsContent>

        <TabsContent value="booking" className="flex-1 m-0">
          <BookingConfirmation />
        </TabsContent>

        <TabsContent value="settings" className="flex-1 p-6">
          <div className="max-w-2xl">
            <h3 className="text-lg font-semibold mb-4">Communication Settings</h3>
            <p className="text-slate-600">SMS and notification settings will be available here.</p>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}