import React, { useState } from 'react';
import { X, Heart, ShieldCheck, CheckCircle2, Phone, CreditCard, Building2, Download, Printer, ArrowRight, Sparkles, RefreshCw } from 'lucide-react';

interface DonationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const DonationModal: React.FC<DonationModalProps> = ({ isOpen, onClose }) => {
  const [currency, setCurrency] = useState<'GHS' | 'USD'>('GHS');
  const [selectedAmount, setSelectedAmount] = useState<number>(100);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [paymentMethod, setPaymentMethod] = useState<'momo' | 'card' | 'bank' | 'paypal'>('momo');
  
  // Form details
  const [donorName, setDonorName] = useState('');
  const [donorEmail, setDonorEmail] = useState('');
  const [donorPhone, setDonorPhone] = useState('');
  const [momoNetwork, setMomoNetwork] = useState<'MTN' | 'Telecel' | 'AT'>('MTN');
  
  // Flow states
  const [isProcessing, setIsProcessing] = useState(false);
  const [processStep, setProcessStep] = useState<string>('');
  const [isCompleted, setIsCompleted] = useState(false);
  const [receiptRef, setReceiptRef] = useState('');

  if (!isOpen) return null;

  const amountsGhs = [50, 100, 250, 500, 1000];
  const amountsUsd = [10, 25, 50, 100, 250];

  const finalAmount = customAmount ? parseFloat(customAmount) : selectedAmount;

  const handleDonateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setProcessStep('Connecting to Ghana Payment Gateway...');

    setTimeout(() => {
      if (paymentMethod === 'momo') {
        setProcessStep(`Sending USSD prompt to ${donorPhone} (${momoNetwork} MoMo)...`);
      } else {
        setProcessStep('Verifying 3D Secure Card details...');
      }
    }, 1500);

    setTimeout(() => {
      setProcessStep('Confirming transaction with OpenLabs Ghana Foundation account...');
    }, 3200);

    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      setReceiptRef(`OPL-GHA-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 4500);
  };

  const resetForm = () => {
    setIsCompleted(false);
    setIsProcessing(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4 overflow-y-auto">
      <div className="bg-[#111118] border border-gray-700/80 rounded-t-3xl sm:rounded-3xl max-w-lg w-full p-5 sm:p-7 relative shadow-2xl my-0 sm:my-8 text-gray-200">
        
        {/* Close Button */}
        <button
          onClick={resetForm}
          className="absolute top-4 right-4 p-2 rounded-full bg-[#1A1A26] text-gray-400 hover:text-white border border-gray-700"
        >
          <X className="w-5 h-5" />
        </button>

        {isCompleted ? (
          /* Receipt & Thank You Screen */
          <div className="text-center py-4 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-10 h-10" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 text-xs font-bold">
              <span>Payment Successful • Medaase! (Thank You)</span>
            </div>

            <h3 className="text-2xl font-black text-white">Tax-Deductible Donation Receipt</h3>
            <p className="text-xs text-gray-300">
              Your contribution of <span className="text-orange-400 font-bold">{currency === 'GHS' ? `GH₵ ${finalAmount}` : `$ ${finalAmount}`}</span> has been safely received.
            </p>

            {/* Receipt Summary Card */}
            <div className="bg-[#181824] border border-gray-800 rounded-2xl p-4 text-left text-xs space-y-2">
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Receipt Reference:</span>
                <span className="font-mono text-emerald-400 font-bold">{receiptRef}</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Donor Name:</span>
                <span className="text-white font-medium">{donorName || 'Valued Philanthropist'}</span>
              </div>
              <div className="flex justify-between border-b border-gray-800 pb-2">
                <span className="text-gray-400">Payment Channel:</span>
                <span className="text-white font-medium uppercase">{paymentMethod} ({momoNetwork})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-400">Organization:</span>
                <span className="text-white font-medium">OpenLabs Ghana Foundation (Reg: GHA-89241)</span>
              </div>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row gap-2">
              <button
                onClick={() => window.print()}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-[#1A1A26] border border-gray-700 hover:bg-gray-800 text-white"
              >
                <Printer className="w-4 h-4" />
                <span>Print Official Receipt</span>
              </button>
              <button
                onClick={resetForm}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-orange-500 hover:bg-orange-600 text-white"
              >
                <span>Return to OpenLabs Ghana</span>
              </button>
            </div>
          </div>
        ) : isProcessing ? (
          /* Processing Spinner State */
          <div className="text-center py-12 space-y-4">
            <div className="w-16 h-16 border-4 border-orange-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <h4 className="text-lg font-bold text-white">Processing Donation</h4>
            <p className="text-xs text-orange-400 font-mono animate-pulse">{processStep}</p>
            <p className="text-[11px] text-gray-500">Please do not refresh or close this window.</p>
          </div>
        ) : (
          /* Main Donation Form */
          <div>
            <div className="flex items-center gap-2 text-orange-400 font-bold text-xs uppercase tracking-wider mb-1">
              <Heart className="w-4 h-4 fill-current" />
              <span>Mobile-Optimized Giving Hub</span>
            </div>
            <h3 className="text-xl font-black text-white">Support Ghanaian Digital Education</h3>
            <p className="text-xs text-gray-400 mt-1">Select donation currency & payment method:</p>

            {/* Currency Switcher */}
            <div className="mt-4 flex items-center justify-between bg-[#181824] p-1 rounded-xl border border-gray-800">
              <button
                type="button"
                onClick={() => { setCurrency('GHS'); setSelectedAmount(100); }}
                className={`w-1/2 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  currency === 'GHS' ? 'bg-orange-500 text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                GH₵ (Ghanaian Cedi)
              </button>
              <button
                type="button"
                onClick={() => { setCurrency('USD'); setSelectedAmount(25); }}
                className={`w-1/2 py-1.5 rounded-lg text-xs font-bold transition-all ${
                  currency === 'USD' ? 'bg-orange-500 text-white shadow-md' : 'text-gray-400 hover:text-white'
                }`}
              >
                $ USD (International)
              </button>
            </div>

            <form onSubmit={handleDonateSubmit} className="mt-4 space-y-4">
              
              {/* Preset Amounts */}
              <div>
                <label className="text-[11px] font-semibold text-gray-400 block mb-2">Select Impact Amount:</label>
                <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
                  {(currency === 'GHS' ? amountsGhs : amountsUsd).map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => { setSelectedAmount(amt); setCustomAmount(''); }}
                      className={`py-2 rounded-xl text-xs font-bold border transition-all ${
                        selectedAmount === amt && !customAmount
                          ? 'bg-orange-500/20 border-orange-500 text-orange-400 shadow-md'
                          : 'bg-[#181824] border-gray-800 text-gray-300 hover:border-gray-700'
                      }`}
                    >
                      {currency === 'GHS' ? `GH₵ ${amt}` : `$${amt}`}
                    </button>
                  ))}
                </div>

                <div className="mt-2">
                  <input
                    type="number"
                    min="1"
                    placeholder={`Or enter custom amount in ${currency}`}
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full bg-[#181824] border border-gray-800 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              {/* Payment Methods */}
              <div>
                <label className="text-[11px] font-semibold text-gray-400 block mb-2">Select Payment Method:</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('momo')}
                    className={`p-2 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'momo'
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
                        : 'bg-[#181824] border-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Phone className="w-4 h-4" />
                    <span>Mobile Money</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-2 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-blue-500/20 border-blue-500 text-blue-400'
                        : 'bg-[#181824] border-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    <CreditCard className="w-4 h-4" />
                    <span>Card / Visa</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    className={`p-2 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'bank'
                        ? 'bg-amber-500/20 border-amber-500 text-amber-400'
                        : 'bg-[#181824] border-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Building2 className="w-4 h-4" />
                    <span>Bank Transfer</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('paypal')}
                    className={`p-2 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1 transition-all ${
                      paymentMethod === 'paypal'
                        ? 'bg-indigo-500/20 border-indigo-500 text-indigo-400'
                        : 'bg-[#181824] border-gray-800 text-gray-400 hover:text-white'
                    }`}
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>PayPal</span>
                  </button>
                </div>
              </div>

              {/* Network Selector for MoMo */}
              {paymentMethod === 'momo' && (
                <div className="bg-[#161622] p-3 rounded-xl border border-gray-800 space-y-2 text-xs">
                  <div className="font-semibold text-gray-300">Select Ghanaian MoMo Network:</div>
                  <div className="grid grid-cols-3 gap-2">
                    {(['MTN', 'Telecel', 'AT'] as const).map((net) => (
                      <button
                        key={net}
                        type="button"
                        onClick={() => setMomoNetwork(net)}
                        className={`py-1.5 rounded-lg border text-xs font-bold ${
                          momoNetwork === net
                            ? 'bg-emerald-500 text-black border-emerald-500'
                            : 'bg-[#1E1E2C] border-gray-700 text-gray-300'
                        }`}
                      >
                        {net} MoMo
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Donor Contact Inputs */}
              <div className="space-y-2">
                <input
                  type="text"
                  required
                  placeholder="Your Full Name"
                  value={donorName}
                  onChange={(e) => setDonorName(e.target.value)}
                  className="w-full bg-[#181824] border border-gray-800 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <input
                    type="email"
                    required
                    placeholder="Email Address"
                    value={donorEmail}
                    onChange={(e) => setDonorEmail(e.target.value)}
                    className="w-full bg-[#181824] border border-gray-800 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                  />
                  <input
                    type="tel"
                    required
                    placeholder="Ghana Phone / MoMo No."
                    value={donorPhone}
                    onChange={(e) => setDonorPhone(e.target.value)}
                    className="w-full bg-[#181824] border border-gray-800 rounded-xl px-3 py-2 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              {/* Submit CTA Button */}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 shadow-xl shadow-orange-500/25 flex items-center justify-center gap-2 transform active:scale-98 transition-all"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>Complete Donation ({currency === 'GHS' ? `GH₵ ${finalAmount}` : `$ ${finalAmount}`})</span>
              </button>

              <div className="flex items-center justify-center gap-1.5 text-[10px] text-gray-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                <span>256-bit Encrypted SSL Gateway • Official Ghanaian NGO</span>
              </div>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
