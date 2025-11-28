import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { MOCK_TRANSACTIONS, MOCK_USER_CREATOR } from '../services/mockData';
import { CreditCard, ArrowUpRight, ArrowDownLeft, Landmark } from 'lucide-react';

export const Wallet: React.FC = () => {
  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-display font-bold">Wallet</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Balance Card - Credit Card Style */}
        <div className="bg-gradient-to-br from-blue-600 to-primary rounded-2xl p-6 md:p-8 relative overflow-hidden shadow-[0_0_30px_rgba(0,209,255,0.3)] text-white h-64 flex flex-col justify-between">
           <div className="absolute right-0 top-0 p-32 bg-white/10 blur-[80px] rounded-full pointer-events-none" />
           
           <div className="flex justify-between items-start relative z-10">
              <div>
                <p className="text-blue-100 text-sm font-medium">Total Balance</p>
                <h2 className="text-4xl font-bold mt-1 font-display">{MOCK_USER_CREATOR.walletBalance.toLocaleString()} DZD</h2>
              </div>
              <CreditCard className="opacity-80" size={32} />
           </div>

           <div className="relative z-10">
              <p className="text-blue-100 text-xs mb-2">Withdraw to</p>
              <div className="flex items-center gap-3">
                 <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded text-sm font-medium">Baridimob</div>
                 <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded text-sm font-medium">CCP</div>
              </div>
           </div>
        </div>

        {/* Action Card */}
        <Card className="flex flex-col justify-center items-center space-y-4">
           <div className="text-center mb-2">
             <h3 className="text-lg font-bold text-white">Request Payout</h3>
             <p className="text-gray-400 text-sm">Minimum withdrawal: 2,000 DZD</p>
           </div>
           <div className="grid grid-cols-2 gap-4 w-full max-w-xs">
              <Button className="w-full flex-col h-24 gap-2" variant="outline">
                <Landmark size={24} />
                <span>CCP</span>
              </Button>
               <Button className="w-full flex-col h-24 gap-2" variant="outline">
                <CreditCard size={24} />
                <span>Baridimob</span>
              </Button>
           </div>
        </Card>
      </div>

      <div className="mt-8">
        <h2 className="text-xl font-bold mb-4">Transaction History</h2>
        <Card className="overflow-hidden p-0">
          <table className="w-full text-left">
            <thead className="bg-darker border-b border-gray-800">
              <tr>
                <th className="p-4 text-xs font-medium text-gray-500 uppercase">Type</th>
                <th className="p-4 text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="p-4 text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="p-4 text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800">
              {MOCK_TRANSACTIONS.map((t) => (
                <tr key={t.id} className="hover:bg-white/5 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${t.type === 'EARNING' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                        {t.type === 'EARNING' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                      </div>
                      <span className="font-medium text-sm text-gray-300">
                        {t.type === 'EARNING' ? 'Campaign Earning' : `Withdrawal (${t.method})`}
                      </span>
                    </div>
                  </td>
                  <td className="p-4 font-bold text-white">
                    {t.type === 'EARNING' ? '+' : '-'}{t.amount.toLocaleString()} DZD
                  </td>
                  <td className="p-4 text-sm text-gray-500">{t.date}</td>
                  <td className="p-4">
                    <span className={`text-xs px-2 py-1 rounded-full border ${
                      t.status === 'COMPLETED' 
                        ? 'border-green-500/30 text-green-500 bg-green-500/5' 
                        : 'border-yellow-500/30 text-yellow-500 bg-yellow-500/5'
                    }`}>
                      {t.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
};
