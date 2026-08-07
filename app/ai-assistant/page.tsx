"use client";

import * as React from "react";
import { PanelLeft } from "lucide-react";
import { ChatSidebar } from "@/components/chat/chat-sidebar";
import { ChatWindow } from "@/components/chat/chat-window";
import { conversations } from "@/lib/dummy-data";

export default function AiAssistantPage() {
  const [activeId, setActiveId] = React.useState<string | null>(conversations[0]?.id ?? null);
  const [sidebarOpen, setSidebarOpen] = React.useState(false);

  return (
    <div className="h-[calc(100vh-4rem)] bg-parchment dark:bg-night">
      <div className="mx-auto flex h-full max-w-7xl">
        <ChatSidebar
          activeId={activeId}
          onSelect={(id) => {
            setActiveId(id);
            setSidebarOpen(false);
          }}
          onNew={() => setActiveId(null)}
          className="hidden w-72 shrink-0 lg:flex"
        />

        {sidebarOpen && (
          <div className="fixed inset-0 z-40 flex lg:hidden">
            <div className="absolute inset-0 bg-ink/40" onClick={() => setSidebarOpen(false)} />
            <ChatSidebar
              activeId={activeId}
              onSelect={(id) => {
                setActiveId(id);
                setSidebarOpen(false);
              }}
              onNew={() => {
                setActiveId(null);
                setSidebarOpen(false);
              }}
              className="relative z-50 w-72 bg-parchment dark:bg-night"
            />
          </div>
        )}

        <div className="relative flex-1">
          <button
            onClick={() => setSidebarOpen(true)}
            aria-label="Open conversation history"
            className="absolute left-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-ink/10 bg-white/70 text-ink dark:border-parchment/15 dark:bg-night-card/70 dark:text-parchment lg:hidden"
          >
            <PanelLeft className="h-4 w-4" />
          </button>
          <ChatWindow key={activeId ?? "new"} />
        </div>
      </div>
    </div>
  );
}
