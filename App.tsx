
import React, { useState } from 'react';
import { MapPin, Users, Calendar, Wallet, Train, Info, AlertTriangle, CheckCircle, ArrowRight, Loader2 } from 'lucide-react';
import { TravelMode, StayType, FactData, CostLedger } from './types';
import { generateFactData } from './services/factEngine';
import { calculateCostLedger } from './services/costEngine';
import { generateTripNarrative } from './services/aiWriter';
import { DESTINATIONS } from './constants';

const App: React.FC = () => {
  const [formData, setFormData] = useState({
    from: '',
    to: 'Munnar',
    days: 3,
    people: 2,
    budget: 10000,
    travelMode: TravelMode.TRAIN_SLEEPER,
    stayType: StayType.BUDGET_HOTEL
  });

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    facts: FactData;
    ledger: CostLedger;
    narrative: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Layer 1
    const facts = generateFactData(
      formData.from || "Your Location",
      formData.to,
      formData.days,
      formData.days - 1,
      formData.people,
      formData.budget,
      formData.travelMode,
      formData.stayType
    );

    // Layer 2
    const ledger = calculateCostLedger(facts);

    // Layer 3
    const narrative = await generateTripNarrative(facts, ledger);

    setResult({ facts, ledger, narrative });
    setLoading(false);
  };

  const isOverBudget = result ? result.ledger.perPersonTotal > result.facts.tripMeta.budgetPerPerson : false;

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
              <MapPin className="text-white" size={24} />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">TrustPlan AI</h1>
          </div>
          <div className="hidden md:block text-sm text-slate-500 font-medium">
            Facts + Rules + AI = Trusted Travel
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Input Form Section */}
        <section className="lg:col-span-4">
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 sticky top-24">
            <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
              <Calendar size={20} className="text-indigo-600" />
              Trip Configuration
            </h2>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">From Location</label>
                <input 
                  type="text" 
                  value={formData.from}
                  onChange={(e) => setFormData({...formData, from: e.target.value})}
                  placeholder="City, Area"
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Destination</label>
                <select 
                  value={formData.to}
                  onChange={(e) => setFormData({...formData, to: e.target.value})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {Object.keys(DESTINATIONS).map(dest => (
                    <option key={dest} value={dest}>{dest}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Days</label>
                  <input 
                    type="number" 
                    min="1" max="15"
                    value={formData.days}
                    onChange={(e) => setFormData({...formData, days: parseInt(e.target.value) || 1})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Group Size</label>
                  <input 
                    type="number" 
                    min="1" max="20"
                    value={formData.people}
                    onChange={(e) => setFormData({...formData, people: parseInt(e.target.value) || 1})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Budget Per Person (₹)</label>
                <input 
                  type="number" 
                  step="500"
                  value={formData.budget}
                  onChange={(e) => setFormData({...formData, budget: parseInt(e.target.value) || 0})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Travel Mode</label>
                <select 
                  value={formData.travelMode}
                  onChange={(e) => setFormData({...formData, travelMode: e.target.value as TravelMode})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {Object.values(TravelMode).map(mode => (
                    <option key={mode} value={mode}>{mode}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Stay Type</label>
                <select 
                  value={formData.stayType}
                  onChange={(e) => setFormData({...formData, stayType: e.target.value as StayType})}
                  className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  {Object.values(StayType).map(type => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" size={20} /> : <ArrowRight size={20} />}
                {loading ? 'Crunching Numbers...' : 'Generate Plan'}
              </button>
            </form>
          </div>
        </section>

        {/* Plan Display Section */}
        <section className="lg:col-span-8">
          {!result && !loading && (
            <div className="bg-white rounded-2xl border border-dashed border-slate-300 p-12 text-center flex flex-col items-center justify-center text-slate-400">
              <Info size={48} className="mb-4 opacity-20" />
              <p className="text-lg font-medium">Enter your trip details to generate a factual, budget-aware itinerary.</p>
              <p className="text-sm mt-2">We use logic for prices and AI only for presentation.</p>
            </div>
          )}

          {loading && (
            <div className="bg-white rounded-2xl p-12 text-center flex flex-col items-center justify-center animate-pulse">
              <Loader2 className="text-indigo-600 animate-spin mb-4" size={48} />
              <p className="text-lg font-semibold text-slate-700">Synthesizing Your Plan...</p>
              <p className="text-slate-500 text-sm mt-2 max-w-sm">Applying rule-based cost analysis and drafting your day-wise itinerary.</p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-6">
              {/* Budget Feasibility Header */}
              <div className={`p-6 rounded-2xl border flex items-center gap-4 ${isOverBudget ? 'bg-red-50 border-red-200' : 'bg-green-50 border-green-200'}`}>
                {isOverBudget ? (
                  <AlertTriangle className="text-red-600 flex-shrink-0" size={32} />
                ) : (
                  <CheckCircle className="text-green-600 flex-shrink-0" size={32} />
                )}
                <div>
                  <h3 className={`text-lg font-bold ${isOverBudget ? 'text-red-900' : 'text-green-900'}`}>
                    Budget Feasibility: {isOverBudget ? 'OVER BUDGET' : 'WITHIN BUDGET'}
                  </h3>
                  <p className={`text-sm ${isOverBudget ? 'text-red-700' : 'text-green-700'}`}>
                    Calculated total per person: <span className="font-bold">₹{result.ledger.perPersonTotal}</span> 
                    (Your target: ₹{result.facts.tripMeta.budgetPerPerson})
                  </p>
                </div>
              </div>

              {/* Narrative Section */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-700 uppercase tracking-wider">The Travel Plan</span>
                  <div className="flex gap-2">
                    <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-bold rounded">{result.facts.tripMeta.days}D / {result.facts.tripMeta.nights}N</span>
                    <span className="px-2 py-1 bg-slate-200 text-slate-700 text-xs font-bold rounded">{result.facts.tripMeta.people} People</span>
                  </div>
                </div>
                <div className="p-8 prose prose-slate max-w-none prose-headings:text-indigo-900 prose-strong:text-slate-900">
                  <div className="whitespace-pre-wrap text-slate-700 leading-relaxed">
                    {result.narrative.split('\n').map((line, i) => {
                      if (line.startsWith('# ')) return <h1 key={i} className="text-3xl font-extrabold text-indigo-900 mt-6 mb-4">{line.replace('# ', '')}</h1>;
                      if (line.startsWith('## ')) return <h2 key={i} className="text-2xl font-bold text-indigo-800 mt-6 mb-3">{line.replace('## ', '')}</h2>;
                      if (line.startsWith('### ')) return <h3 key={i} className="text-xl font-bold text-slate-900 mt-4 mb-2">{line.replace('### ', '')}</h3>;
                      if (line.startsWith('- ') || line.startsWith('* ')) return <li key={i} className="ml-4 mb-1 list-disc">{line.substring(2)}</li>;
                      if (line.trim() === '') return <div key={i} className="h-4" />;
                      return <p key={i} className="mb-2">{line}</p>;
                    })}
                  </div>
                </div>
              </div>

              {/* Rule-Based Cost Ledger (Transparency) */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-100 bg-indigo-900 text-white flex items-center gap-2">
                  <Wallet size={18} />
                  <span className="text-sm font-bold uppercase tracking-wider">Financial Transparency Ledger</span>
                </div>
                <div className="divide-y divide-slate-100">
                  {/* Travel Section */}
                  <div className="p-6">
                    <h4 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                      <Train size={16} className="text-indigo-600" /> Travel Logistics
                    </h4>
                    <table className="w-full text-sm">
                      <thead className="text-slate-500 border-b border-slate-100">
                        <tr>
                          <th className="text-left py-2 font-medium">Segment</th>
                          <th className="text-left py-2 font-medium">Calculation Rule</th>
                          <th className="text-right py-2 font-medium">Total</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {result.ledger.travel.breakdown.map((item, idx) => (
                          <tr key={idx}>
                            <td className="py-3 text-slate-800 font-medium">{item.item}</td>
                            <td className="py-3 text-slate-500 font-mono text-xs">{item.formula}</td>
                            <td className="py-3 text-right font-bold text-slate-900">₹{item.total.toLocaleString()}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* Food & Stay Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-slate-100">
                    <div className="bg-white p-6">
                      <h4 className="font-bold text-slate-900 mb-4">Meal Cost Breakdown</h4>
                      <div className="space-y-3">
                        {result.ledger.food.breakdown.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-medium text-slate-800">{item.item}</p>
                              <p className="text-[10px] text-slate-400 font-mono">{item.formula}</p>
                            </div>
                            <p className="text-sm font-bold text-slate-900">₹{item.total.toLocaleString()}</p>
                          </div>
                        ))}
                        <div className="pt-2 border-t border-slate-100 flex justify-between font-bold text-indigo-600">
                          <span>Total Meals</span>
                          <span>₹{result.ledger.food.total.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-white p-6">
                      <h4 className="font-bold text-slate-900 mb-4">Accommodation Logistics</h4>
                      <div className="space-y-3">
                        {result.ledger.stay.breakdown.map((item, idx) => (
                          <div key={idx} className="flex justify-between items-start">
                            <div>
                              <p className="text-sm font-medium text-slate-800">{item.item}</p>
                              <p className="text-[10px] text-slate-400 font-mono">{item.formula}</p>
                            </div>
                            <p className="text-sm font-bold text-slate-900">₹{item.total.toLocaleString()}</p>
                          </div>
                        ))}
                        <div className="pt-2 border-t border-slate-100 flex justify-between font-bold text-indigo-600">
                          <span>Total Stay</span>
                          <span>₹{result.ledger.stay.total.toLocaleString()}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="bg-slate-50 p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold text-slate-500 uppercase">Grand Summary</p>
                    <p className="text-2xl font-black text-slate-900">₹{result.ledger.grandTotal.toLocaleString()}</p>
                    <p className="text-xs text-slate-400 italic">Total for {result.facts.tripMeta.people} travelers</p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs font-bold text-slate-500 uppercase">Avg. Per Person</p>
                    <p className="text-3xl font-black text-indigo-600">₹{result.ledger.perPersonTotal.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <p className="text-center text-xs text-slate-400 py-8">
                Disclaimer: All costs are estimates based on distance, regional multipliers, and typical local rates. Actual prices may vary at time of booking.
              </p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default App;
