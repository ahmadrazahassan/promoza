'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import { CheckCircle2, MessageSquare, PlusCircle } from 'lucide-react';
import Button from '@/components/ui/button';
import { useToast } from '@/components/ui/toast';

export const ContactClient: React.FC = () => {
  const { showToast } = useToast();
  const searchParams = useSearchParams();

  // Local form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    purpose: 'general',
    message: '',
    brandName: '',
    couponCode: '',
    discount: '',
  });
  const [submitted, setSubmitted] = useState(false);

  // Set default purpose if ?submit=true is in URL
  useEffect(() => {
    if (searchParams.get('submit') === 'true') {
      setTimeout(() => {
        setFormData((prev) => {
          if (prev.purpose !== 'submit-coupon') {
            return { ...prev, purpose: 'submit-coupon' };
          }
          return prev;
        });
      }, 0);
    }
  }, [searchParams]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate API call
    showToast('Message sent! Our editors will review it shortly.');
    setSubmitted(true);
  };

  return (
    <div className="max-w-xl mx-auto w-full py-6">
      
      {/* Dynamic Header */}
      <div className="text-center mb-10">
        <h1 className="text-3xl font-extrabold tracking-tight text-dark-surface font-display">
          {formData.purpose === 'submit-coupon' ? 'Submit a Coupon Code' : 'Contact Promoza'}
        </h1>
        <p className="text-sm text-[#43464d]/70 mt-1 max-w-sm mx-auto leading-relaxed">
          {formData.purpose === 'submit-coupon'
            ? 'Found a working coupon code? Share it with our community of developers.'
            : 'Have questions, feedback, or partnership requests? Send us a message.'}
        </p>
      </div>

      {submitted ? (
        /* Success Screen */
        <div className="bg-white border border-[#43464d]/10 rounded-3xl p-6 sm:p-8 text-center shadow-premium flex flex-col items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-[#ecf9ee] flex items-center justify-center text-[#43464d] mb-2">
            <CheckCircle2 className="w-7 h-7 text-emerald-600" strokeWidth={2.5} />
          </div>
          <h2 className="text-lg font-bold text-dark-surface font-display">
            Thank you for reaching out!
          </h2>
          <p className="text-xs text-[#43464d]/60 max-w-xs leading-relaxed">
            Our editorial team has received your submission. We manually test all submitted coupons before publishing them on Promoza.
          </p>
          <button
            onClick={() => setSubmitted(false)}
            className="mt-6 bg-[#43464d] text-white button-glossy font-display font-bold text-xs px-5 py-2.5 rounded-full cursor-pointer"
          >
            Send Another Message
          </button>
        </div>
      ) : (
        /* Contact / Submission Form */
        <form onSubmit={handleSubmit} className="bg-white border border-[#43464d]/10 rounded-3xl p-6 sm:p-8 shadow-premium flex flex-col gap-6">
          
          {/* Name Field */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="name" className="text-xs font-bold text-dark-surface font-display">
              Full Name
            </label>
            <input
              suppressHydrationWarning
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Alex Engineer"
              className="bg-[#f1f1f1]/50 border border-[#43464d]/15 text-xs font-semibold px-4 py-3 rounded-xl focus:outline-none focus:border-[#43464d]/40"
              required
            />
          </div>

          {/* Email Field */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="email" className="text-xs font-bold text-dark-surface font-display">
              Email Address
            </label>
            <input
              suppressHydrationWarning
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="alex@promoza.com"
              className="bg-[#f1f1f1]/50 border border-[#43464d]/15 text-xs font-semibold px-4 py-3 rounded-xl focus:outline-none focus:border-[#43464d]/40"
              required
            />
          </div>

          {/* Purpose Selector */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="purpose" className="text-xs font-bold text-dark-surface font-display">
              Purpose
            </label>
            <select
              suppressHydrationWarning
              id="purpose"
              name="purpose"
              value={formData.purpose}
              onChange={handleChange}
              className="bg-[#f1f1f1]/50 border border-[#43464d]/15 text-xs font-semibold px-3 py-3 rounded-xl focus:outline-none focus:border-[#43464d]/40 text-dark-surface font-display"
            >
              <option value="general">General Inquiry / Support</option>
              <option value="partnership">Partner / List Your Brand</option>
              <option value="submit-coupon">Submit a Coupon Code</option>
            </select>
          </div>

          {/* Conditional Coupon Fields */}
          {formData.purpose === 'submit-coupon' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-l-2 border-[#d4f717] pl-4 py-2 flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label htmlFor="brandName" className="text-xs font-bold text-dark-surface font-display">
                  Brand / Tool Name
                </label>
                <input
                  suppressHydrationWarning
                  type="text"
                  id="brandName"
                  name="brandName"
                  value={formData.brandName}
                  onChange={handleChange}
                  placeholder="e.g. Cursor"
                  className="bg-[#f1f1f1]/50 border border-[#43464d]/15 text-xs font-semibold px-4 py-3 rounded-xl focus:outline-none focus:border-[#43464d]/40"
                  required
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label htmlFor="couponCode" className="text-xs font-bold text-dark-surface font-display">
                  Promo Code
                </label>
                <input
                  suppressHydrationWarning
                  type="text"
                  id="couponCode"
                  name="couponCode"
                  value={formData.couponCode}
                  onChange={handleChange}
                  placeholder="e.g. SPECIAL30"
                  className="bg-[#f1f1f1]/50 border border-[#43464d]/15 text-xs font-semibold px-4 py-3 rounded-xl focus:outline-none focus:border-[#43464d]/40 uppercase font-mono"
                  required
                />
              </div>
            </div>
          )}

          {/* Message Field */}
          <div className="flex flex-col gap-1.5">
            <label htmlFor="message" className="text-xs font-bold text-dark-surface font-display">
              Message / Details
            </label>
            <textarea
              id="message"
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={5}
              placeholder={
                formData.purpose === 'submit-coupon'
                  ? 'Add any details like discount value, expiry date, terms, or where you found this code.'
                  : 'Enter your message details here...'
              }
              className="bg-[#f1f1f1]/50 border border-[#43464d]/15 text-xs font-semibold px-4 py-3 rounded-xl focus:outline-none focus:border-[#43464d]/40 resize-y"
              required
            />
          </div>

          {/* Submit Button */}
          <div className="mt-2">
            <Button
              type="submit"
              variant="primary"
              size="md"
              icon={
                formData.purpose === 'submit-coupon' ? (
                  <PlusCircle className="w-4.5 h-4.5 text-[#1a1a1a]" strokeWidth={2.5} />
                ) : (
                  <MessageSquare className="w-4.5 h-4.5 text-[#1a1a1a]" strokeWidth={2.5} />
                )
              }
              className="w-full"
            >
              {formData.purpose === 'submit-coupon' ? 'Submit Promo Code' : 'Send Message'}
            </Button>
          </div>

        </form>
      )}

    </div>
  );
};
export default ContactClient;
