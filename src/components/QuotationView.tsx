import React, { useState, useEffect } from "react";
import { 
  FileSpreadsheet, 
  Settings, 
  Plus, 
  Trash2, 
  RotateCcw, 
  Sparkles, 
  Calculator, 
  FileText, 
  BadgePercent,
  CheckCircle2,
  DollarSign
} from "lucide-react";
import { QuotationItem } from "../types";

interface QuotationViewProps {
  initialItems: QuotationItem[];
}

export default function QuotationView({ initialItems }: QuotationViewProps) {
  const [items, setItems] = useState<QuotationItem[]>(initialItems);
  const [isFlashing, setIsFlashing] = useState(false);
  const [showAddItemForm, setShowAddItemForm] = useState(false);
  const [exporting, setExporting] = useState(false);
  const [exportedSuccess, setExportedSuccess] = useState(false);

  // New item form states
  const [newItemCategory, setNewItemCategory] = useState("False Ceiling");
  const [newItemDesc, setNewItemDesc] = useState("");
  const [newItemUnit, setNewItemUnit] = useState("Sq.Ft");
  const [newItemQty, setNewItemQty] = useState(100);
  const [newItemMatRate, setNewItemMatRate] = useState(100);
  const [newItemLabRate, setNewItemLabRate] = useState(30);

  // Recalculate and trigger flash when quantities change
  const handleQtyChange = (itemId: string, val: string) => {
    const numericVal = Math.max(0, parseFloat(val) || 0);
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, quantity: numericVal } : item
    ));
    triggerFlash();
  };

  const handleRateChange = (itemId: string, field: "materialRate" | "laborRate", val: string) => {
    const numericVal = Math.max(0, parseFloat(val) || 0);
    setItems(prev => prev.map(item => 
      item.id === itemId ? { ...item, [field]: numericVal } : item
    ));
    triggerFlash();
  };

  const triggerFlash = () => {
    setIsFlashing(true);
  };

  useEffect(() => {
    if (isFlashing) {
      const timer = setTimeout(() => setIsFlashing(false), 800);
      return () => clearTimeout(timer);
    }
  }, [isFlashing]);

  // Reset calculator to default template values
  const handleReset = () => {
    setItems(JSON.parse(JSON.stringify(initialItems)));
    triggerFlash();
  };

  // Delete line item
  const handleDeleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
    triggerFlash();
  };

  // Add customized line item
  const handleAddItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newItemDesc.trim()) return;

    const newItem: QuotationItem = {
      id: `q-custom-${Date.now()}`,
      category: newItemCategory,
      description: newItemDesc.trim(),
      unit: newItemUnit,
      quantity: Number(newItemQty),
      materialRate: Number(newItemMatRate),
      laborRate: Number(newItemLabRate)
    };

    setItems(prev => [...prev, newItem]);
    setNewItemDesc("");
    setShowAddItemForm(false);
    triggerFlash();
  };

  // Export quote simulator
  const handleExport = () => {
    setExporting(true);
    setExportedSuccess(false);
    setTimeout(() => {
      setExporting(false);
      setExportedSuccess(true);
      setTimeout(() => setExportedSuccess(false), 3500);
    }, 1500);
  };

  // Calculate totals
  const lineItemTotals = items.map(item => {
    const materialSub = item.quantity * item.materialRate;
    const laborSub = item.quantity * item.laborRate;
    const totalSub = materialSub + laborSub;
    return {
      id: item.id,
      materialSub,
      laborSub,
      totalSub
    };
  });

  const totalMaterialCost = lineItemTotals.reduce((sum, item) => sum + item.materialSub, 0);
  const totalLaborCost = lineItemTotals.reduce((sum, item) => sum + item.laborSub, 0);
  const grandTotal = totalMaterialCost + totalLaborCost;

  // Additional mock parameters for premium client summary
  const markupPercent = 12; // 12% architect PMC fee
  const designMarkup = grandTotal * (markupPercent / 100);
  const commercialFinalCost = grandTotal + designMarkup;

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-xs font-semibold tracking-wider text-luxury-600 uppercase">Cost Modeling</span>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 font-display mt-1">Interior Quotation Engine</h1>
          <p className="text-slate-500 text-sm mt-1">Simulate material thresholds, trade rates, and project overhead fees instantly.</p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={handleReset}
            className="border border-slate-200 hover:bg-slate-100 text-slate-600 text-xs font-semibold px-3.5 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
            title="Reset to Template Defaults"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset Template</span>
          </button>

          <button
            onClick={() => setShowAddItemForm(!showAddItemForm)}
            className="border border-slate-900 bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2.5 rounded-xl flex items-center gap-1.5 transition-all cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Add Custom Spec</span>
          </button>
        </div>
      </div>

      {/* Success Payout Toast Message */}
      {exportedSuccess && (
        <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-4 rounded-xl flex items-center justify-between shadow-sm animate-slide-down">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span className="font-medium">Success! High-resolution design quotation sheet generated. Saved to client Mehta Residence workspace folder.</span>
          </div>
        </div>
      )}

      {/* Grid: Main Quote Calculator on Left, Executive breakdown on right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left column: Calculator (2/3 width) */}
        <div className="lg:col-span-2 bg-white border border-slate-100 rounded-2xl p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 pb-4">
            <div className="space-y-0.5">
              <span className="text-[10px] font-bold text-luxury-700 uppercase bg-luxury-100 px-2 py-0.5 rounded">Active Template</span>
              <h2 className="text-lg font-bold font-display text-slate-900 mt-1">3BHK Premium Living Room Package</h2>
            </div>
            <span className="text-xs text-slate-400 font-medium">Auto-Calculation Enabled</span>
          </div>

          {/* Quick inline custom item form */}
          {showAddItemForm && (
            <form onSubmit={handleAddItem} className="bg-slate-50 border border-slate-200 rounded-xl p-4.5 space-y-4 animate-slide-down text-xs">
              <div className="flex items-center justify-between border-b border-slate-200/50 pb-2">
                <h4 className="font-bold text-slate-700">Add Customized Specification Line</h4>
                <button 
                  type="button" 
                  onClick={() => setShowAddItemForm(false)} 
                  className="text-slate-400 hover:text-slate-600 text-base"
                >
                  &times;
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Category Type</label>
                  <select
                    value={newItemCategory}
                    onChange={(e) => setNewItemCategory(e.target.value)}
                    className="w-full text-xs border border-slate-200 bg-white rounded p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800"
                  >
                    <option value="False Ceiling">False Ceiling</option>
                    <option value="Wardrobe Laminates">Wardrobe Laminates</option>
                    <option value="Electrical Work">Electrical Work</option>
                    <option value="Italian Marble Work">Italian Marble Work</option>
                    <option value="Soft Furnishings">Soft Furnishings</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Measurement Unit</label>
                  <select
                    value={newItemUnit}
                    onChange={(e) => setNewItemUnit(e.target.value)}
                    className="w-full text-xs border border-slate-200 bg-white rounded p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800"
                  >
                    <option value="Sq.Ft">Sq.Ft (Square Feet)</option>
                    <option value="R.Ft">R.Ft (Running Feet)</option>
                    <option value="Nos">Nos (Count)</option>
                    <option value="LumpS">LumpS (Lump Sum)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Quantity</label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={newItemQty}
                    onChange={(e) => setNewItemQty(Number(e.target.value))}
                    className="w-full text-xs border border-slate-200 bg-white rounded p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Specification Detail Description</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Century Marine Plywood finished with high gloss acrylic paints..."
                  value={newItemDesc}
                  onChange={(e) => setNewItemDesc(e.target.value)}
                  className="w-full text-xs border border-slate-200 bg-white rounded p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Material Rate per Unit ($)</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={newItemMatRate}
                    onChange={(e) => setNewItemMatRate(Number(e.target.value))}
                    className="w-full text-xs border border-slate-200 bg-white rounded p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800 font-mono"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Labor Rate per Unit ($)</label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={newItemLabRate}
                    onChange={(e) => setNewItemLabRate(Number(e.target.value))}
                    className="w-full text-xs border border-slate-200 bg-white rounded p-2 focus:ring-1 focus:ring-luxury-600 outline-none text-slate-800 font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold py-2 px-4 rounded shadow-sm"
              >
                Insert Spec Line Item
              </button>
            </form>
          )}

          {/* Interactive Line Items */}
          <div className="space-y-6">
            {items.map((item) => {
              const calc = lineItemTotals.find(c => c.id === item.id) || { materialSub: 0, laborSub: 0, totalSub: 0 };
              return (
                <div 
                  key={item.id} 
                  className="border border-slate-100 rounded-xl p-4.5 bg-slate-50/20 hover:bg-slate-50/50 transition-all duration-300 space-y-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-bold text-luxury-700 bg-luxury-100 px-2 py-0.5 rounded-full uppercase">
                        {item.category}
                      </span>
                    </div>
                    <button
                      onClick={() => handleDeleteItem(item.id)}
                      className="p-1 text-slate-300 hover:text-rose-600 rounded hover:bg-rose-50 transition-all cursor-pointer self-end sm:self-auto"
                      title="Remove line item"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed font-sans">{item.description}</p>

                  <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 pt-1.5">
                    {/* Input: Qty/Sq.Ft */}
                    <div className="space-y-1">
                      <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                        Qty ({item.unit})
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={item.quantity}
                        onChange={(e) => handleQtyChange(item.id, e.target.value)}
                        className="w-full text-xs font-semibold border border-slate-200 rounded p-1.5 focus:border-luxury-600 outline-none font-mono text-slate-800 bg-white shadow-inner"
                      />
                    </div>

                    {/* Input: Material Rate */}
                    <div className="space-y-1">
                      <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                        Mat Rate ($)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={item.materialRate}
                        onChange={(e) => handleRateChange(item.id, "materialRate", e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded p-1.5 focus:border-luxury-600 outline-none font-mono text-slate-600 bg-white"
                      />
                    </div>

                    {/* Input: Labor Rate */}
                    <div className="space-y-1">
                      <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                        Labor Rate ($)
                      </label>
                      <input
                        type="number"
                        min={0}
                        value={item.laborRate}
                        onChange={(e) => handleRateChange(item.id, "laborRate", e.target.value)}
                        className="w-full text-xs border border-slate-200 rounded p-1.5 focus:border-luxury-600 outline-none font-mono text-slate-600 bg-white"
                      />
                    </div>

                    {/* Output: Subtotal */}
                    <div className="space-y-1 sm:text-right">
                      <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-wider">
                        Subtotal Cost
                      </label>
                      <p className="text-sm font-bold text-slate-900 font-mono mt-1.5">
                        ${calc.totalSub.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column: Dynamic Live Recalculator Ledger */}
        <div className="space-y-6">
          <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl space-y-6 border border-slate-800 relative overflow-hidden">
            
            {/* Ambient decorative grid backing for luxury vibe */}
            <div className="absolute right-0 top-0 opacity-10 translate-x-8 -translate-y-8 pointer-events-none">
              <Calculator className="w-52 h-52 text-white" />
            </div>

            <div className="space-y-1.5 relative border-b border-slate-800 pb-4">
              <span className="text-xs font-semibold tracking-wider text-luxury-500 uppercase">Live Estimate Ledger</span>
              <h3 className="text-lg font-bold font-display tracking-tight">Executive Valuation</h3>
            </div>

            {/* Calculations Breakdown */}
            <div className="space-y-4 relative text-xs">
              <div className="flex justify-between items-center text-slate-300">
                <span>Direct Material Subtotal</span>
                <span className="font-mono">${totalMaterialCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>

              <div className="flex justify-between items-center text-slate-300 pb-3 border-b border-dashed border-slate-800">
                <span>Direct Trade Labor Subtotal</span>
                <span className="font-mono">${totalLaborCost.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>

              <div className="flex justify-between items-center font-bold text-sm text-slate-200">
                <span>Raw Base Cost Sum</span>
                <span className="font-mono">${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>

              <div className="flex justify-between items-center text-slate-300">
                <div className="flex items-center gap-1">
                  <span>Firm PMC Fee ({markupPercent}%)</span>
                  <BadgePercent className="w-3.5 h-3.5 text-luxury-500" />
                </div>
                <span className="font-mono text-luxury-200">+${designMarkup.toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
              </div>

              {/* Grand Total Highlight Block with flash state */}
              <div className={`p-4 rounded-xl border border-luxury-800 mt-6 transition-all duration-300 ${
                isFlashing 
                  ? "bg-luxury-600 text-white scale-[1.02] shadow-luxury" 
                  : "bg-luxury-900/40 text-white"
              }`}>
                <span className="text-[10px] font-bold text-luxury-400 uppercase tracking-wide">Grand Proposal Total</span>
                <div className="flex justify-between items-baseline mt-1.5">
                  <p className="text-2.5xl font-extrabold font-mono tracking-tight text-white">
                    ${commercialFinalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <span className={`text-[10px] font-mono font-medium ${isFlashing ? "text-white" : "text-luxury-500"}`}>
                    USD
                  </span>
                </div>
              </div>
            </div>

            <div className="pt-2 relative">
              <button
                onClick={handleExport}
                disabled={exporting}
                className="w-full bg-white hover:bg-slate-100 text-slate-900 text-xs font-semibold py-3 px-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {exporting ? (
                  <>
                    <Settings className="w-4 h-4 animate-spin text-slate-800" />
                    <span>Compiling PDF Document...</span>
                  </>
                ) : (
                  <>
                    <FileText className="w-4 h-4 text-slate-800" />
                    <span>Authorize & Export Proposal</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Guide card */}
          <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 text-xs text-slate-500 space-y-2 leading-relaxed">
            <h4 className="font-bold text-slate-700 uppercase tracking-wide">Client Rate Transparency</h4>
            <p>Every estimate links live material index averages with approved trade union minimum rates. This guarantees executive precision and protects margin ratios against inflation.</p>
          </div>
        </div>

      </div>
    </div>
  );
}
