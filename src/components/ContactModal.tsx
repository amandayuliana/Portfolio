import React, { useEffect, useState } from 'react';
import { CheckCircle2, Send, X } from 'lucide-react';
import { useDesktopScale } from '../hooks/useDesktopScale';

interface ContactModalProps {
  isOpen: boolean;
  initialSubject?: string;
  onClose: () => void;
}

export function ContactModal({
  isOpen,
  initialSubject = '',
  onClose,
}: ContactModalProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState(initialSubject);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const { viewportWidth } = useDesktopScale();
  const modalScale =
    viewportWidth < 544
      ? Math.max(0.55, Math.floor(((viewportWidth - 32) / 512) * 1000) / 1000)
      : 1;

  useEffect(() => {
    if (isOpen) {
      setSubject(initialSubject);
      setSubmitted(false);
    }
  }, [isOpen, initialSubject]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    setSubmitted(false);
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Contact form"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/85 p-4 backdrop-blur-md"
      onClick={resetAndClose}
    >
      <div
        className="relative max-h-[90dvh] w-[512px] max-w-full overflow-y-auto rounded-2xl border border-[#24344D] bg-[#0B0F17] p-8 shadow-2xl"
        style={
          modalScale < 1
            ? {
                zoom: modalScale,
                maxWidth: 'none',
                maxHeight: `${Math.floor(90 / modalScale)}dvh`,
              }
            : undefined
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-semibold text-white">
              Get in Touch
            </h2>
            <p className="text-sm text-slate-400">
              Open to administrative, operations, data processing, and web workflow opportunities.
            </p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1E2A3D] bg-[#141B29] text-slate-300 transition-colors hover:border-white hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 space-y-5 py-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB]/20 text-[#38BDF8]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div className="space-y-1.5">
              <h3 className="font-display text-lg font-semibold text-white">
                Message prepared
              </h3>
              <p className="text-sm text-slate-400">
                Thank you, {name}. You can also reach Amanda Yuliana directly at amandaa.yuliana@gmail.com.
              </p>
            </div>
            <button
              type="button"
              onClick={resetAndClose}
              className="inline-flex h-10 items-center justify-center rounded-lg bg-white px-6 text-sm font-semibold text-[#05070B] transition-colors hover:bg-[#BAE6FD]"
            >
              Back to Portfolio
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-slate-300">Full Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Morgan"
                  className="h-11 w-full rounded-lg border border-[#1E2A3D] bg-[#141B29] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
                />
              </label>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-slate-300">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="h-11 w-full rounded-lg border border-[#1E2A3D] bg-[#141B29] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
                />
              </label>
            </div>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-300">Subject</span>
              <input
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Role / Operations / Data project inquiry"
                className="h-11 w-full rounded-lg border border-[#1E2A3D] bg-[#141B29] px-3.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-slate-300">Message</span>
              <textarea
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Share a brief overview of the opportunity, team, or timeline..."
                className="w-full rounded-lg border border-[#1E2A3D] bg-[#141B29] px-3.5 py-2.5 text-sm text-white placeholder:text-slate-500 focus:border-[#38BDF8] focus:outline-none focus:ring-1 focus:ring-[#38BDF8]"
              />
            </label>

            <div className="pt-2 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={resetAndClose}
                className="inline-flex h-11 items-center justify-center rounded-lg px-4 text-sm font-medium text-slate-300 transition-colors hover:bg-[#141B29] hover:text-white"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white transition-all hover:bg-[#3B82F6] hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
              >
                <Send className="h-4 w-4" />
                Send Message
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
