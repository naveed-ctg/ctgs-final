import React, { useState } from 'react';
import { 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  ArrowRight, 
  Shield, 
  Lock,
  Calendar,
  Send
} from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

interface ExpertConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultTopic?: string;
}

export const ExpertConsultationModal: React.FC<ExpertConsultationModalProps> = ({
  isOpen,
  onClose,
  defaultTopic = 'General Strategic Advisory'
}) => {
  const [submitted, setSubmitted] = useState(false);
  const [topic, setTopic] = useState(defaultTopic);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [message, setMessage] = useState('');
  const [preferredMethod, setPreferredMethod] = useState<'email' | 'phone' | 'call'>('email');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#031426]/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto font-sans">
      <div className="bg-white border border-[#182334]/15 rounded-[8px] max-w-3xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden text-left text-[#182334]">
        
        {/* Header */}
        <div className="p-6 bg-[#071B35] text-white border-b border-[#031426] flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2">
              <div className="w-2.5 h-2.5 rounded-full bg-[#C9A15A]"></div>
              <span className="text-[10px] font-bold uppercase tracking-widest text-[#C9A15A]">
                Confidential Strategic Advisory
              </span>
            </div>
            <h3 className="font-serif text-2xl text-white font-normal mt-1">
              Talk to an Expert
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-300 hover:text-white rounded-[6px] hover:bg-white/10 text-sm cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Area */}
        <div className="p-6 overflow-y-auto">
          {submitted ? (
            <div className="py-12 px-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#F7F5EF] text-[#C9A15A] mx-auto flex items-center justify-center border border-[#C9A15A]/30">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="font-serif text-2xl text-[#182334] font-normal">
                Thank You for Reaching Out
              </h4>
              <p className="text-xs sm:text-sm text-[#667085] max-w-md mx-auto leading-relaxed">
                Your inquiry regarding <strong>{topic}</strong> has been transmitted directly to our executive advisory directorate. An advisor will contact you within 24 hours with complete confidentiality.
              </p>
              <div className="pt-4">
                <button
                  onClick={handleReset}
                  className="px-6 py-2.5 bg-[#071B35] hover:bg-[#031426] text-white text-xs font-semibold rounded-[4px] cursor-pointer"
                >
                  Return to Website
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
              
              {/* Form (7 cols) */}
              <form onSubmit={handleSubmit} className="md:col-span-7 space-y-4 text-left">
                
                <div>
                  <label className="block text-xs font-semibold text-[#182334] mb-1">
                    Practice Area of Interest
                  </label>
                  <select
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-3 py-2 bg-[#F7F5EF] border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                  >
                    <option value="International Strategy & Market Entry">International Strategy & Market Entry</option>
                    <option value="Investment & Development Structuring">Investment & Development Structuring</option>
                    <option value="Citizenship & Residency by Investment">Citizenship & Residency by Investment (Global Mobility)</option>
                    <option value="International Business Expansion">International Business Expansion</option>
                    <option value="Economic Development & PPP Initiatives">Economic Development & PPP Initiatives</option>
                    <option value="Global Institutional Partnerships">Global Institutional Partnerships</option>
                    <option value="General Executive Inquiry">General Executive Inquiry</option>
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#182334] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Alexander Vance"
                      className="w-full px-3 py-2 bg-[#F7F5EF] border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#182334] mb-1">
                      Organization / Entity
                    </label>
                    <input
                      type="text"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      placeholder="e.g. Sovereign Holdings"
                      className="w-full px-3 py-2 bg-[#F7F5EF] border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#182334] mb-1">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alexander@company.com"
                      className="w-full px-3 py-2 bg-[#F7F5EF] border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#182334] mb-1">
                      Phone Number (with country code) *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+971 50 000 0000"
                      className="w-full px-3 py-2 bg-[#F7F5EF] border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#182334] mb-1">
                    Brief Overview of Your Objectives
                  </label>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe your market expansion, investment horizon, or family mobility requirements..."
                    className="w-full px-3 py-2 bg-[#F7F5EF] border border-[#182334]/15 rounded-[4px] text-xs text-[#182334] focus:outline-none focus:border-[#C9A15A]"
                  ></textarea>
                </div>

                <div className="flex items-center space-x-2 text-[11px] text-[#667085]">
                  <Lock className="w-3.5 h-3.5 text-[#C9A15A]" />
                  <span>Strict non-disclosure standards apply. Your information is never shared.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-[#071B35] hover:bg-[#031426] text-white font-semibold rounded-[4px] text-xs flex items-center justify-center space-x-2 transition-colors cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Request Confidential Consultation</span>
                </button>

              </form>

              {/* Direct Offices Contact (5 cols) */}
              <div className="md:col-span-5 bg-[#F7F5EF] p-5 rounded-[6px] border border-[#182334]/10 space-y-5 text-left flex flex-col justify-between">
                
                <div className="space-y-4">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-[#071B35]">
                    Direct Executive Channels
                  </h4>

                  {/* Dubai Office */}
                  <div className="space-y-1 text-xs">
                    <span className="font-serif font-bold text-[#071B35] block">
                      Middle East Advisory (Dubai)
                    </span>
                    <p className="flex items-center space-x-2 text-slate-600 text-[11px]">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                      <span>{COMPANY_INFO.contacts.uae.city}</span>
                    </p>
                    <p className="flex items-center space-x-2 text-slate-600 text-[11px]">
                      <Phone className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                      <a href={`tel:${COMPANY_INFO.contacts.uae.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#C9A15A]">
                        {COMPANY_INFO.contacts.uae.phone}
                      </a>
                    </p>
                    <p className="flex items-center space-x-2 text-slate-600 text-[11px]">
                      <Mail className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                      <a href={`mailto:${COMPANY_INFO.contacts.uae.email}`} className="hover:text-[#C9A15A]">
                        {COMPANY_INFO.contacts.uae.email}
                      </a>
                    </p>
                  </div>

                  {/* Canada Office */}
                  <div className="space-y-1 text-xs pt-3 border-t border-[#182334]/10">
                    <span className="font-serif font-bold text-[#071B35] block">
                      Canada Corporate (North York)
                    </span>
                    <p className="flex items-start space-x-2 text-slate-600 text-[11px]">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A15A] shrink-0 mt-0.5" />
                      <span>{COMPANY_INFO.contacts.canada.address}</span>
                    </p>
                    <p className="flex items-center space-x-2 text-slate-600 text-[11px]">
                      <Phone className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                      <a href={`tel:${COMPANY_INFO.contacts.canada.phone.replace(/[^0-9+]/g, '')}`} className="hover:text-[#C9A15A]">
                        {COMPANY_INFO.contacts.canada.phone}
                      </a>
                    </p>
                    <p className="flex items-center space-x-2 text-slate-600 text-[11px]">
                      <Mail className="w-3.5 h-3.5 text-[#C9A15A] shrink-0" />
                      <a href={`mailto:${COMPANY_INFO.contacts.canada.email}`} className="hover:text-[#C9A15A]">
                        {COMPANY_INFO.contacts.canada.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#182334]/10 text-[10px] text-slate-500">
                  <p>Inquiries are reviewed under executive governance protocol. We respect the confidentiality of private wealth and institutional mandates.</p>
                </div>

              </div>

            </div>
          )}
        </div>

      </div>
    </div>
  );
};
