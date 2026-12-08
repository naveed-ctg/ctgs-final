import React, { useState } from 'react';
import { ArrowRight, ChevronRight, Phone, Mail, MapPin, CheckCircle2, Lock, Send } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';
import { PageId } from '../../types';

interface ContactPageProps {
  onNavigate: (page: PageId) => void;
  onOpenConsultation: (topic?: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = ({
  onNavigate,
  onOpenConsultation
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [service, setService] = useState('Strategic Advisory');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white text-[#182334] font-sans">
      
      {/* 1. HERO (Dark Navy) */}
      <section className="bg-[#071B35] text-white pt-8 pb-16 lg:pt-10 lg:pb-20 border-b border-[#031426] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center space-x-2 text-xs text-slate-400 mb-8">
            <button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-slate-500" />
            <span className="text-[#C9A15A]">Contact Us</span>
          </div>

          <div className="max-w-3xl space-y-4 text-left">
            <span className="text-xs font-bold uppercase tracking-widest text-[#C9A15A]">
              Connect With CTrustGlobal
            </span>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-white leading-tight">
              Start A Conversation.
            </h1>
            <p className="font-serif text-xl sm:text-2xl text-[#C9A15A] font-light">
              Executive offices in Dubai, UAE and Toronto / North York, Canada.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed pt-2 font-light">
              Whether you are planning to enter a new market, structure an investment, explore sovereign mobility, or develop an international partnership, our advisory directorate is at your service.
            </p>
          </div>

        </div>
      </section>

      {/* 2. CONTACT CHANNELS & FORM */}
      <section className="py-16 bg-white border-b border-[#182334]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Office Locations & Details (5 cols) */}
            <div className="lg:col-span-5 space-y-8 text-left">
              
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-[#C9A15A]">
                  Direct Channels
                </span>
                <h2 className="font-serif text-2xl text-[#182334] font-normal mt-1">
                  Global Advisory Offices
                </h2>
                <p className="text-xs text-[#667085] mt-1 leading-relaxed">
                  Direct points of contact for confidential inquiries, investor delegations, and institutional partnerships.
                </p>
              </div>

              {/* Dubai Office Card */}
              <div className="p-6 bg-[#F7F5EF] rounded-[8px] border border-[#182334]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-[#071B35]">
                    Middle East Regional Headquarters
                  </h3>
                  <span className="px-2 py-0.5 rounded-[4px] bg-[#071B35] text-white text-[10px] font-medium">
                    UAE
                  </span>
                </div>
                <div className="space-y-2 text-xs text-[#667085]">
                  <p className="flex items-center space-x-2">
                    <MapPin className="w-4 h-4 text-[#C9A15A] shrink-0" />
                    <span>{COMPANY_INFO.contacts.uae.city}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-[#C9A15A] shrink-0" />
                    <a href={`tel:${COMPANY_INFO.contacts.uae.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#C9A15A]">
                      {COMPANY_INFO.contacts.uae.phone}
                    </a>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-[#C9A15A] shrink-0" />
                    <a href={`mailto:${COMPANY_INFO.contacts.uae.email}`} className="hover:text-[#C9A15A]">
                      {COMPANY_INFO.contacts.uae.email}
                    </a>
                  </p>
                </div>
              </div>

              {/* Canada Office Card */}
              <div className="p-6 bg-[#F7F5EF] rounded-[8px] border border-[#182334]/10 space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-[#071B35]">
                    North American Corporate Operations
                  </h3>
                  <span className="px-2 py-0.5 rounded-[4px] bg-[#071B35] text-white text-[10px] font-medium">
                    Canada
                  </span>
                </div>
                <div className="space-y-2 text-xs text-[#667085]">
                  <p className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-[#C9A15A] shrink-0 mt-0.5" />
                    <span>{COMPANY_INFO.contacts.canada.address}</span>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Phone className="w-4 h-4 text-[#C9A15A] shrink-0" />
                    <a href={`tel:${COMPANY_INFO.contacts.canada.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#C9A15A]">
                      {COMPANY_INFO.contacts.canada.phone}
                    </a>
                  </p>
                  <p className="flex items-center space-x-2">
                    <Mail className="w-4 h-4 text-[#C9A15A] shrink-0" />
                    <a href={`mailto:${COMPANY_INFO.contacts.canada.email}`} className="hover:text-[#C9A15A]">
                      {COMPANY_INFO.contacts.canada.email}
                    </a>
                  </p>
                </div>
              </div>

            </div>

            {/* Right: Interactive Contact Form (7 cols) */}
            <div className="lg:col-span-7 bg-[#F7F5EF] p-8 rounded-[8px] border border-[#182334]/10 shadow-sm text-left">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-12 h-12 rounded-full bg-white text-[#C9A15A] mx-auto flex items-center justify-center border border-[#C9A15A]/30">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <h3 className="font-serif text-2xl text-[#182334] font-normal">
                    Thank You for Contacting Us
                  </h3>
                  <p className="text-xs text-[#667085] max-w-md mx-auto">
                    Your confidential communication has been received by our executive office. A senior director will review your submission and respond promptly.
                  </p>
                  <div className="pt-2">
                    <button
                      onClick={() => setSubmitted(false)}
                      className="px-6 py-2.5 bg-[#071B35] text-white text-xs font-semibold rounded-[4px] cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <h3 className="font-serif text-xl text-[#071B35] font-normal">
                    Submit a Confidential Inquiry
                  </h3>

                  <div>
                    <label className="block text-xs font-semibold text-[#182334] mb-1">
                      Practice Area of Interest
                    </label>
                    <select
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                    >
                      <option value="Strategic Advisory">Strategic Advisory</option>
                      <option value="Investment & Development">Investment & Development</option>
                      <option value="Global Mobility (Citizenship & Residency)">Global Mobility (Citizenship & Residency)</option>
                      <option value="International Business">International Business</option>
                      <option value="Economic Development">Economic Development</option>
                      <option value="Global Partnerships">Global Partnerships</option>
                      <option value="Executive Management Inquiry">Executive Management Inquiry</option>
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#182334] mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g. Elena Rostova"
                        className="w-full px-3 py-2 bg-white border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#182334] mb-1">
                        Corporate Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="elena@holdings.com"
                        className="w-full px-3 py-2 bg-white border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#182334] mb-1">
                      Direct Telephone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (437) 000-0000"
                      className="w-full px-3 py-2 bg-white border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#182334] mb-1">
                      Message / Objective Overview
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Outline your strategic objectives or questions..."
                      className="w-full px-3 py-2 bg-white border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                    ></textarea>
                  </div>

                  <div className="flex items-center space-x-2 text-[11px] text-[#667085]">
                    <Lock className="w-3.5 h-3.5 text-[#C9A15A]" />
                    <span>All communications are protected under strict international professional confidentiality.</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#071B35] hover:bg-[#031426] text-white font-semibold rounded-[4px] text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Send Message to Advisory Team</span>
                  </button>
                </form>
              )}
            </div>

          </div>
        </div>
      </section>

    </div>
  );
};
