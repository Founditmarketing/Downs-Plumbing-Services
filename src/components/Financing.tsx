import { motion } from 'motion/react';
import { CreditCard, CheckCircle2, DollarSign, ArrowRight } from 'lucide-react';

export default function Financing() {
  return (
    <section id="financing" className="py-24 bg-blue-900 text-white relative overflow-hidden">
      {/* Abstract Polygon Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.svg
          viewBox="0 0 200 200"
          animate={{ rotate: 360 }}
          transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
          className="absolute -top-1/2 -right-1/4 w-[1000px] h-[1000px] text-blue-800/30"
        >
          <polygon points="100,10 190,50 190,150 100,190 10,150 10,50" fill="transparent" stroke="currentColor" strokeWidth="1" />
        </motion.svg>
        <motion.svg
          viewBox="0 0 200 200"
          animate={{ rotate: -360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-1/2 -left-1/4 w-[800px] h-[800px] text-red-500/20"
        >
          <polygon points="100,20 170,60 170,140 100,180 30,140 30,60" fill="transparent" stroke="currentColor" strokeWidth="1" />
        </motion.svg>
        <motion.div
          animate={{ y: [0, -50, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-20 left-20 w-32 h-32 bg-blue-500/10 blur-3xl rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-800/50 border border-blue-700 mb-6 backdrop-blur-sm">
                <CreditCard className="w-4 h-4 text-red-400" />
                <span className="text-sm font-medium text-blue-100">Flexible Payment Options</span>
              </div>
              <h2 className="text-4xl font-extrabold sm:text-5xl mb-6">
                Don't Let Plumbing Issues Break the Bank
              </h2>
              <p className="text-xl text-blue-100 leading-relaxed">
                We understand that unexpected plumbing repairs can be stressful. That's why we've partnered with Hearth to offer flexible financing options for your home service needs.
              </p>
            </div>

            <ul className="space-y-4">
              {[
                'Approvals in seconds without affecting your credit score',
                '0% introductory APR options available',
                'Predictable monthly payments',
                'No prepayment penalties',
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <CheckCircle2 className="w-6 h-6 text-red-500 shrink-0" />
                  <span className="text-blue-50">{item}</span>
                </motion.li>
              ))}
            </ul>

            <div className="pt-4">
              <a
                href="/#quote"
                className="inline-flex justify-center items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(239,68,68,0.4)] hover:shadow-[0_0_30px_rgba(239,68,68,0.6)] hover:-translate-y-1"
              >
                Apply for Financing
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl relative z-10 text-gray-900 border border-blue-100">
              <div className="absolute top-0 right-0 -mt-6 -mr-6 bg-red-500 text-white w-24 h-24 rounded-full flex items-center justify-center shadow-lg transform rotate-12">
                <div className="text-center">
                  <span className="block text-2xl font-black leading-none">0%</span>
                  <span className="block text-xs font-bold uppercase">APR*</span>
                </div>
              </div>

              <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-8">
                <DollarSign className="w-8 h-8 text-blue-600" />
              </div>
              
              <h3 className="text-2xl font-bold mb-4">Calculate Your Payments</h3>
              <p className="text-gray-600 mb-8">
                See how affordable your next plumbing project can be. Our financing partners offer competitive rates tailored to your budget.
              </p>

              <div className="space-y-6">
                <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex justify-between items-center">
                  <div>
                    <p className="text-sm text-gray-500 font-medium">Estimated Project Cost</p>
                    <p className="text-2xl font-bold text-gray-900">$5,000</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-500 font-medium">As low as</p>
                    <p className="text-2xl font-bold text-blue-600">$85<span className="text-sm text-gray-500">/mo</span></p>
                  </div>
                </div>
                
                <p className="text-xs text-gray-400 text-center">
                  *Terms and conditions apply. Subject to credit approval.
                </p>
              </div>
            </div>
            
            {/* Decorative background for card */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-400 to-blue-600 rounded-3xl transform translate-x-4 translate-y-4 -z-10 opacity-50 blur-sm" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
