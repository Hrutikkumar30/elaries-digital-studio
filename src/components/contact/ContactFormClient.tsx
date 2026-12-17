'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import emailjs from '@emailjs/browser';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import { inquirySchema, COUNTRY_CODES, type InquiryFormValues } from '@/lib/validations/inquiry';

export const ContactFormClient: React.FC<{ contactEmail?: string | null }> = () => {
  const [submitted, setSubmitted] = useState(false);
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<InquiryFormValues>({
    resolver: zodResolver(inquirySchema),
    defaultValues: {
      full_name: '',
      email: '',
      country_code: '+91',
      phone: '',
      company: '',
      project_type: 'Custom Website Development',
      budget_range: '',
      project_timeline: '',
      message: '',
    },
  });

  const selectedCode = watch('country_code') || '+91';
  const activeCountry = COUNTRY_CODES.find((c) => c.code === selectedCode) ?? COUNTRY_CODES[0];

  const onSubmit = async (values: InquiryFormValues) => {
    setServerError('');
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit inquiry.');

      const serviceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_lsl2vxf';
      const templateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_gp95054';
      const publicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || 'sJGBqW8YILEBhOGr6';

      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.full_name,
          name: values.full_name,
          from_email: values.email,
          email: values.email,
          reply_to: values.email,
          phone: `${values.country_code} ${values.phone}`,
          company: values.company || 'N/A',
          project_type: values.project_type,
          budget_range: values.budget_range || 'N/A',
          project_timeline: values.project_timeline || 'N/A',
          message: values.message,
        },
        publicKey
      );

      setSubmitted(true);
      reset();
      setTimeout(() => setSubmitted(false), 4000);
    } catch (err) {
      setServerError((err as Error).message);
    }
  };

  return (
    <>
      <AnimatePresence>
        {submitted && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[80] flex items-center gap-3 px-5 py-3.5 rounded-2xl glass border border-accent-teal/40 bg-ocean-bg/95 shadow-2xl text-sm font-medium text-slate-100"
            role="status"
          >
            <CheckCircle2 className="w-5 h-5 text-accent-teal shrink-0" />
            <span>Message transmitted successfully! I&apos;ll reply soon.</span>
          </motion.div>
        )}
      </AnimatePresence>

      <form
        onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-3xl glass border border-white/10 p-7 sm:p-9 space-y-6 shadow-2xl"
    >
      {serverError && (
        <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-sm flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {serverError}
        </div>
      )}

      <div>
        <label htmlFor="full_name" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">
          Your Name
        </label>
        <input
          id="full_name"
          type="text"
          placeholder="Enter your name"
          {...register('full_name', {
            onChange: (e) => {
              const v = e.target.value;
              if (v.length > 0) {
                e.target.value = v.charAt(0).toUpperCase() + v.slice(1);
              }
            },
          })}
          className="w-full px-4 py-3.5 rounded-xl bg-[#0b1524] border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan transition-colors"
        />
        {errors.full_name && <p className="text-xs text-red-400 mt-1.5">{errors.full_name.message}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">
          Your Email
        </label>
        <input
          id="email"
          type="email"
          placeholder="Email address"
          {...register('email')}
          className="w-full px-4 py-3.5 rounded-xl bg-[#0b1524] border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan transition-colors"
        />
        {errors.email && <p className="text-xs text-red-400 mt-1.5">{errors.email.message}</p>}
      </div>

      <div>
        <label htmlFor="phone" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">
          Phone Number
        </label>
        <div className="flex gap-2.5">
          <select
            aria-label="Country code"
            {...register('country_code')}
            className="px-3 py-3.5 rounded-xl bg-[#0b1524] border border-white/10 text-sm text-slate-100 focus:outline-none focus:border-accent-cyan transition-colors shrink-0"
          >
            {COUNTRY_CODES.map((c) => (
              <option key={c.code} value={c.code}>
                {c.label}
              </option>
            ))}
          </select>
          <input
            id="phone"
            type="tel"
            inputMode="numeric"
            maxLength={activeCountry.max}
            placeholder={`Enter ${activeCountry.max}-digit number`}
            {...register('phone', {
              onChange: (e) => {
                e.target.value = e.target.value.replace(/\D/g, '').slice(0, activeCountry.max);
              },
            })}
            className="w-full px-4 py-3.5 rounded-xl bg-[#0b1524] border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan transition-colors"
          />
        </div>
        {errors.phone && <p className="text-xs text-red-400 mt-1.5">{errors.phone.message}</p>}
      </div>

      <div>
        <label htmlFor="message" className="block text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 mb-2">
          Message
        </label>
        <textarea
          id="message"
          rows={5}
          placeholder="Tell me about your project"
          {...register('message')}
          className="w-full px-4 py-3.5 rounded-xl bg-[#0b1524] border border-white/10 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-accent-cyan transition-colors resize-none"
        />
        {errors.message && <p className="text-xs text-red-400 mt-1.5">{errors.message.message}</p>}
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-4 rounded-full bg-white text-black font-black text-xs uppercase tracking-[0.2em] hover:bg-accent-cyan transition-colors disabled:opacity-60 shadow-lg"
      >
        {isSubmitting ? 'Transmitting...' : 'Transmit Message'}
      </button>
    </form>
    </>
  );
};
