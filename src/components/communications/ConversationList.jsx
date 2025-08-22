import React from 'react';
import { Input } from "@/components/ui/input";
import { Search } from 'lucide-react';

export default function ConversationList({ conversations, selectedConversation, onSelect }) {
  return (
    <div className="h-full flex flex-col">
      <div className="p-4 border-b">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <Input placeholder="Search messages..." className="pl-9" />
        </div>
      </div>
      <div className="flex-grow overflow-y-auto">
        {conversations.map(convo => (
          <div
            key={convo.id}
            className={`p-4 cursor-pointer border-l-4 ${selectedConversation?.id === convo.id ? 'border-blue-600 bg-blue-50' : 'border-transparent hover:bg-slate-50'}`}
            onClick={() => onSelect(convo)}
          >
            <div className="flex justify-between items-center">
              <span className="font-semibold text-slate-800">{convo.name}</span>
              <span className="text-xs text-slate-400">{convo.timestamp}</span>
            </div>
            <div className="flex justify-between items-start mt-1">
              <p className="text-sm text-slate-500 truncate w-60">{convo.lastMessage}</p>
              {convo.unread > 0 && (
                <span className="bg-blue-600 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {convo.unread}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}