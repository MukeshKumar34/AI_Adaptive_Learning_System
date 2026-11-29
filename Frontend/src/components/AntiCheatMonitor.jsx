import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  AlertTriangle, 
  EyeOff, 
  Copy, 
  Keyboard 
} from 'lucide-react';
import { ApiService } from '../services/api';

export default function AntiCheatMonitor({ onTelemetryUpdate, currentQuestionId }) {
  const [telemetry, setTelemetry] = useState({
    tabSwitchesCount: 0,
    windowBlurCount: 0,
    pasteEventsCount: 0,
    pastedCharCount: 0,
    keystrokeCount: 0,
    fullscreenExits: 0,
  });

  const [recentWarning, setRecentWarning] = useState(null);

  useEffect(() => {
    if (onTelemetryUpdate) {
      onTelemetryUpdate(telemetry);
    }
  }, [telemetry, onTelemetryUpdate]);

  useEffect(() => {
    // 1. Detect Tab Switches / Visibility Changes
    const handleVisibilityChange = () => {
      if (document.hidden) {
        setTelemetry((prev) => ({ ...prev, tabSwitchesCount: prev.tabSwitchesCount + 1 }));
        setRecentWarning('Focus lost: Tab switch or window minimize event logged.');
        ApiService.logSuspiciousEvent({
          questionId: currentQuestionId,
          violationType: 'TAB_SWITCH',
          details: { time: new Date().toISOString() },
        });
      }
    };

    // 2. Window Blur Listener
    const handleBlur = () => {
      setTelemetry((prev) => ({ ...prev, windowBlurCount: prev.windowBlurCount + 1 }));
    };

    // 3. Paste Event Detection
    const handlePaste = (e) => {
      const pastedText = e.clipboardData ? e.clipboardData.getData('text') : '';
      const charCount = pastedText.length;

      setTelemetry((prev) => ({
        ...prev,
        pasteEventsCount: prev.pasteEventsCount + 1,
        pastedCharCount: prev.pastedCharCount + charCount,
      }));

      if (charCount > 30) {
        setRecentWarning(`Suspicious: External text paste (${charCount} characters) captured.`);
        ApiService.logSuspiciousEvent({
          questionId: currentQuestionId,
          violationType: 'LARGE_TEXT_PASTE',
          details: { charCount },
        });
      }
    };

    // 4. Keystroke Tracker
    const handleKeyDown = () => {
      setTelemetry((prev) => ({ ...prev, keystrokeCount: prev.keystrokeCount + 1 }));
    };

    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('paste', handlePaste);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('paste', handlePaste);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentQuestionId]);

  const isHealthy = telemetry.tabSwitchesCount === 0 && telemetry.pasteEventsCount === 0;

  return (
    <div className="bg-slate-900/70 border border-slate-800/80 rounded-3xl p-6 md:p-7 shadow-xl backdrop-blur-md space-y-5">
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-800/80">
        <div className="flex items-center gap-3">
          <div
            className={`w-9 h-9 rounded-xl flex items-center justify-center ${
              isHealthy
                ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
            }`}
          >
            {isHealthy ? <ShieldCheck className="w-5 h-5" /> : <ShieldAlert className="w-5 h-5" />}
          </div>
          <div>
            <h3 className="text-base font-bold text-white">Anti-Cheat Proctor Shield</h3>
            <p className="text-xs text-slate-400">Behavioral integrity telemetry</p>
          </div>
        </div>

        <span
          className={`px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
            isHealthy
              ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20'
              : 'bg-amber-500/10 text-amber-300 border border-amber-500/20 animate-pulse'
          }`}
        >
          {isHealthy ? 'Clean Session' : 'Anomalies Detected'}
        </span>
      </div>

      {/* Spacious 3-Box Telemetry Cards */}
      <div className="grid grid-cols-3 gap-3">
        <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 text-center space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-slate-400 text-xs font-medium">
            <EyeOff className="w-3.5 h-3.5" />
            <span>Tab Leaves</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-white">
            {telemetry.tabSwitchesCount}
          </div>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 text-center space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-slate-400 text-xs font-medium">
            <Copy className="w-3.5 h-3.5" />
            <span>Pastes</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-white">
            {telemetry.pasteEventsCount}
          </div>
        </div>

        <div className="bg-slate-950/60 p-4 rounded-2xl border border-slate-800/80 text-center space-y-1">
          <div className="flex items-center justify-center gap-1.5 text-slate-400 text-xs font-medium">
            <Keyboard className="w-3.5 h-3.5" />
            <span>Keystrokes</span>
          </div>
          <div className="text-xl sm:text-2xl font-bold font-mono text-white">
            {telemetry.keystrokeCount}
          </div>
        </div>
      </div>

      {recentWarning && (
        <div className="p-3.5 bg-amber-950/40 border border-amber-800/40 rounded-xl text-amber-300 text-xs flex items-center gap-2.5">
          <AlertTriangle className="w-4 h-4 shrink-0" />
          <span className="leading-relaxed">{recentWarning}</span>
        </div>
      )}
    </div>
  );
}
