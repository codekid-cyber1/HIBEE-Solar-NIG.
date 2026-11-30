'use client';

import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Phone, CheckCircle2 } from 'lucide-react';
import {
  SECTORS,
  SectorOption,
  PHONE_PRIMARY,
  PHONE_SECONDARY,
  WHATSAPP_NUMBER_INTL,
  REGISTRATION_NUMBER,
} from '@/lib/solarCalculator';

interface ConsultationModalProps {
  open: boolean;
  initialSector?: SectorOption;
  onClose: () => void;
}

export default function ConsultationModal({
  open,
  initialSector = 'Residential Solar',
  onClose,
}: ConsultationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [sector, setSector] = useState<SectorOption>(initialSector);
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const cleanedPhone = phone.replace(/\s+/g, '');

    if (trimmedName.length < 2) {
      setError('Please enter your full name or business name.');
      return;
    }
    if (!/^[+0-9]{7,15}$/.test(cleanedPhone)) {
      setError('Please enter a valid phone or WhatsApp number (e.g., 08146522221).');
      return;
    }

    setError('');
    const messageLines = [
      `Hello HIBEE SOLAR NIG. ENTERPRISES (${REGISTRATION_NUMBER}), I would like to request a free solar consultation.`,
      `Name: ${trimmedName}`,
      `Phone: ${cleanedPhone}`,
      `Sector: ${sector}`,
      notes.trim() ? `Project Details: ${notes.trim()}` : '',
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER_INTL}?text=${encodeURIComponent(
      messageLines.join('\n')
    )}`;
    setSubmittedUrl(whatsappUrl);
  };

  const resetAndClose = () => {
    setSubmittedUrl(null);
    setError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F1E2E]/60 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="consultation-modal-title"
    >
      <div className="w-full max-w-lg rounded-[24px] bg-white p-6 sm:p-7 shadow-xl border border-black/[0.06] relative">
        <button
          type="button"
          onClick={resetAndClose}
          aria-label="Close consultation dialog"
          className="absolute top-4 right-4 w-10 h-10 rounded-full bg-[#F6F7F5] hover:bg-slate-200 text-[#0F1E2E] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="pr-10">
          <p className="text-[12px] font-semibold text-[#1F6E3A]">
            HIBEE SOLAR NIG. ENTERPRISES · {REGISTRATION_NUMBER}
          </p>
          <h3
            id="consultation-modal-title"
            className="mt-1 font-display font-bold text-[22px] text-[#0F1E2E]"
          >
            Request a Free Consultation
          </h3>
          <p className="mt-1 text-[14px] text-[#475569]">
            Share your contact details and power sector to receive a tailored solar system quote.
          </p>
        </div>

        {submittedUrl ? (
          <div className="mt-6 rounded-2xl bg-[#F6F7F5] p-5 border border-[#1F6E3A]/20">
            <div className="flex items-start gap-3">
              <CheckCircle2 className="w-6 h-6 text-[#1F6E3A] shrink-0 mt-0.5" />
              <div>
                <h4 className="font-display font-bold text-[16px] text-[#0F1E2E]">
                  Your Consultation Request is Ready
                </h4>
                <p className="mt-1 text-[13.5px] text-[#475569]">
                  Send your details directly to our engineering team on WhatsApp or call us
                  immediately.
                </p>
              </div>
            </div>

            <div className="mt-5 flex flex-col sm:flex-row gap-3">
              <a
                href={submittedUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white text-[14px] font-semibold px-5 py-3 transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                Continue on WhatsApp
              </a>
              <a
                href={`tel:+234${PHONE_PRIMARY.slice(1)}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-white border border-black/10 hover:bg-slate-50 text-[#0F1E2E] text-[14px] font-semibold px-5 py-3 transition-colors"
              >
                <Phone className="w-4 h-4" />
                {PHONE_PRIMARY}
              </a>
            </div>

            <button
              type="button"
              onClick={() => setSubmittedUrl(null)}
              className="mt-4 text-[13px] font-medium text-[#475569] hover:text-[#0F1E2E] underline cursor-pointer"
            >
              Edit request details
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="modal-name"
                className="block text-[13px] font-semibold text-[#0F1E2E] mb-1.5"
              >
                Full Name or Company
              </label>
              <input
                id="modal-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ibrahim Musa / Horizon Clinic"
                className="w-full rounded-xl border border-slate-200 bg-[#F6F7F5] px-3.5 py-2.5 text-[14px] text-[#0F1E2E] focus:bg-white focus:border-[#1F6E3A] focus:outline-none"
                required
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label
                  htmlFor="modal-phone"
                  className="block text-[13px] font-semibold text-[#0F1E2E] mb-1.5"
                >
                  Phone / WhatsApp Number
                </label>
                <input
                  id="modal-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g., 0803 123 4567"
                  className="w-full rounded-xl border border-slate-200 bg-[#F6F7F5] px-3.5 py-2.5 text-[14px] text-[#0F1E2E] focus:bg-white focus:border-[#1F6E3A] focus:outline-none"
                  required
                />
              </div>

              <div>
                <label
                  htmlFor="modal-sector"
                  className="block text-[13px] font-semibold text-[#0F1E2E] mb-1.5"
                >
                  Power Sector
                </label>
                <select
                  id="modal-sector"
                  value={sector}
                  onChange={(e) => setSector(e.target.value as SectorOption)}
                  className="w-full rounded-xl border border-slate-200 bg-[#F6F7F5] px-3.5 py-2.5 text-[14px] text-[#0F1E2E] focus:bg-white focus:border-[#1F6E3A] focus:outline-none"
                >
                  {SECTORS.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="modal-notes"
                className="block text-[13px] font-semibold text-[#0F1E2E] mb-1.5"
              >
                Appliances or Location (Optional)
              </label>
              <textarea
                id="modal-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Tell us your location and key appliances (fridge, AC, lighting, pumps, etc.)."
                className="w-full rounded-xl border border-slate-200 bg-[#F6F7F5] px-3.5 py-2.5 text-[14px] text-[#0F1E2E] focus:bg-white focus:border-[#1F6E3A] focus:outline-none resize-none"
              />
            </div>

            {error && (
              <p role="alert" className="text-[13px] font-medium text-[#C2410C]">
                {error}
              </p>
            )}

            <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="text-[12.5px] text-[#475569]">
                Direct lines:{' '}
                <a
                  href={`tel:+234${PHONE_PRIMARY.slice(1)}`}
                  className="font-semibold text-[#0F1E2E] hover:text-[#1F6E3A]"
                >
                  {PHONE_PRIMARY}
                </a>{' '}
                /
                <a
                  href={`tel:+234${PHONE_SECONDARY.slice(1)}`}
                  className="font-semibold text-[#0F1E2E] hover:text-[#1F6E3A] ml-1"
                >
                  {PHONE_SECONDARY}
                </a>
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center rounded-full bg-[#1F6E3A] hover:bg-[#16522B] text-white text-[14px] font-semibold px-6 py-3 whitespace-nowrap transition-colors cursor-pointer"
              >
                Prepare WhatsApp Quote
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
