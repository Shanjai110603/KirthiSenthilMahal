"use client";

import React, { useState } from "react";
import { CheckSquare, Square, Calendar, Copy, Check, Printer } from "lucide-react";

interface ChecklistItem {
  id: number;
  timeframe: string;
  task: string;
  desc: string;
  checked: boolean;
}

export const EventChecklist: React.FC = () => {
  const [eventDate, setEventDate] = useState("2026-08-16");
  const [copied, setCopied] = useState(false);
  const [tasks, setTasks] = useState<ChecklistItem[]>([
    {
      id: 1,
      timeframe: "6 Months Before",
      task: "Book Kirthi Senthil Mahal Venue",
      desc: "Confirm and lock Muhurtham date / slot to avoid seasonal rushes.",
      checked: true,
    },
    {
      id: 2,
      timeframe: "6 Months Before",
      task: "Finalize Catering Service Partner",
      desc: "Choose catering style (traditional leaf service vs buffet) and sign terms.",
      checked: false,
    },
    {
      id: 3,
      timeframe: "3 Months Before",
      task: "Finalize Stage Decor Theme",
      desc: "Select floral design arches, stage lighting setup, and entrance gates look.",
      checked: false,
    },
    {
      id: 4,
      timeframe: "3 Months Before",
      task: "Print & Dispatch Invitations",
      desc: "Distribute wedding cards, clearly indicating Dhali Road location.",
      checked: false,
    },
    {
      id: 5,
      timeframe: "1 Month Before",
      task: "Verify Guest Accommodations",
      desc: "Arrange local hotel rooms for distant guests alongside our deluxe rooms.",
      checked: false,
    },
    {
      id: 6,
      timeframe: "1 Week Before",
      task: "Coordinate AV & Power Backups",
      desc: "Verify sound setups and secure automatic generator backup configurations.",
      checked: false,
    },
    {
      id: 7,
      timeframe: "Event Day!",
      task: "Celebrate at Kirthi Senthil Mahal",
      desc: "Arrive at the bride/groom suites. Our staff manages the coordination details.",
      checked: false,
    },
  ]);

  const toggleTask = (id: number) => {
    setTasks(
      tasks.map((task) => (task.id === id ? { ...task, checked: !task.checked } : task))
    );
  };

  const copyToClipboard = () => {
    const text = tasks
      .map((t) => `[${t.checked ? "x" : " "}] ${t.timeframe}: ${t.task} - ${t.desc}`)
      .join("\n");
    navigator.clipboard.writeText(`Event Checklist for Wedding on ${eventDate}:\n\n${text}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glassmorphism border border-gold/25 rounded-2xl shadow-xl p-6 md:p-8 bg-white max-w-2xl mx-auto">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-brown-100 pb-5 mb-5 gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 bg-gold/15 text-gold-700 rounded-xl border border-gold/20">
            <CheckSquare className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-serif text-2xl font-bold tracking-wide text-brown-900">Event Planner Checklist</h3>
            <p className="text-xs text-brown-500 font-medium uppercase tracking-wider">Stay structured leading to the big day</p>
          </div>
        </div>

        {/* Date Selector */}
        <div className="flex items-center space-x-2 bg-brown-900/5 px-3 py-1.5 rounded-xl border border-brown-100 self-start md:self-auto">
          <Calendar className="w-4 h-4 text-gold" />
          <input
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="bg-transparent border-none text-xs font-bold text-brown-900 focus:outline-none"
          />
        </div>
      </div>

      {/* Task List */}
      <div className="space-y-4">
        {tasks.map((task) => (
          <div
            key={task.id}
            onClick={() => toggleTask(task.id)}
            className={`flex items-start space-x-3.5 p-3 rounded-xl border transition-all cursor-pointer select-none ${
              task.checked
                ? "bg-brown-900/5 border-brown-100 opacity-60"
                : "bg-white border-brown-100 hover:border-gold/45 hover:shadow-sm"
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {task.checked ? (
                <CheckSquare className="w-5 h-5 text-gold" />
              ) : (
                <Square className="w-5 h-5 text-brown-300 hover:text-gold" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                <h4 className={`text-sm font-bold text-brown-900 ${task.checked ? "line-through text-brown-400" : ""}`}>
                  {task.task}
                </h4>
                <span className="text-[9px] font-bold uppercase tracking-wider bg-gold/10 text-gold-700 px-2 py-0.5 rounded self-start">
                  {task.timeframe}
                </span>
              </div>
              <p className={`text-xs mt-0.5 ${task.checked ? "text-brown-405 line-through" : "text-brown-605"}`}>
                {task.desc}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-6 pt-5 border-t border-brown-100 flex items-center justify-end space-x-3">
        <button
          onClick={copyToClipboard}
          className="flex items-center space-x-1.5 px-4 py-2 border border-brown-200 text-xs font-bold text-brown-900 uppercase tracking-wider rounded-xl hover:bg-brown-50 transition-colors cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="w-4 h-4 text-emerald-500" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-4 h-4 text-gold-700" />
              <span>Copy Checklist</span>
            </>
          )}
        </button>

        <button
          onClick={() => window.print()}
          className="flex items-center space-x-1.5 px-4 py-2 bg-gold hover:bg-gold-hover text-white text-xs font-bold uppercase tracking-widest rounded-xl transition-colors cursor-pointer"
        >
          <Printer className="w-4 h-4" />
          <span>Print Checklist</span>
        </button>
      </div>
    </div>
  );
};
