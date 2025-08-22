import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Phone, Paperclip, Send } from 'lucide-react';

export default function ChatPanel({ conversation, messages }) {
  return (
    <div className="flex-grow flex flex-col h-full">
      <div className="p-4 border-b bg-white flex justify-between items-center">
        <div>
          <h3 className="font-semibold text-slate-800">{conversation.name}</h3>
          <p className="text-sm text-slate-500">{conversation.phone}</p>
        </div>
        <Button variant="outline" size="icon">
          <Phone className="w-4 h-4" />
        </Button>
      </div>

      <div className="flex-grow p-6 overflow-y-auto space-y-4">
        {messages.map((msg, index) => (
          <div key={index} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-xs lg:max-w-md px-4 py-2 rounded-2xl ${msg.from === 'me' ? 'bg-blue-600 text-white' : 'bg-white border'}`}>
              <p className="text-sm">{msg.text}</p>
              <p className={`text-xs mt-1 ${msg.from === 'me' ? 'text-blue-200' : 'text-slate-400'}`}>{msg.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 border-t bg-white">
        <div className="relative">
          <Input placeholder="Type a message..." className="pr-24" />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
             <Button variant="ghost" size="icon"><Paperclip className="w-4 h-4 text-slate-500" /></Button>
             <Button size="icon"><Send className="w-4 h-4" /></Button>
          </div>
        </div>
      </div>
    </div>
  );
}