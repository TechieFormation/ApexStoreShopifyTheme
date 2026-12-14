import React, { useState } from 'react';
import {
  X,
  TrendingUp,
  Users,
  ShoppingBag,
  DollarSign,
  ArrowUpRight,
  Flame,
  MousePointerClick,
  Smartphone,
  Monitor,
  Tablet,
  CheckCircle2,
  Eye,
  Activity,
} from 'lucide-react';

interface AnalyticsDashboardProps {
  isOpen: boolean;
  onClose: () => void;
  heatmapActive: boolean;
  onToggleHeatmap: () => void;
  formatPrice: (amount: number) => string;
}

export const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  isOpen,
  onClose,
  heatmapActive,
  onToggleHeatmap,
  formatPrice,
}) => {
  const [timeRange, setTimeRange] = useState<'today' | '7d' | '30d'>('7d');

  if (!isOpen) return null;

  const funnelSteps = [
    { label: 'Store Sessions', count: '32,450', percent: 100, dropoff: '32.8% dropped' },
    { label: 'Product Views', count: '21,800', percent: 67.2, dropoff: '70.5% dropped' },
    { label: 'Added to Bag', count: '6,420', percent: 19.8, dropoff: '51.4% dropped' },
    { label: 'Reached Checkout', count: '3,120', percent: 9.6, dropoff: '49.4% dropped' },
    { label: 'Orders Converted', count: '1,578', percent: 4.86, dropoff: 'Converted ✓' },
  ];

  const sectionRevenue = [
    { section: 'Featured Collection (Tabs & Swatches)', revenue: 51800, share: 34.8, orders: 549 },
    { section: 'Hero Split Banner & Spotlight', revenue: 42600, share: 28.6, orders: 452 },
    { section: 'Flash Sale Urgency Countdown', revenue: 28400, share: 19.1, orders: 301 },
    { section: 'Shoppable Editorial Lookbook Pins', revenue: 17200, share: 11.5, orders: 182 },
    { section: 'Predictive Live Search & Bento', revenue: 8920, share: 6.0, orders: 94 },
  ];

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden animate-fade-in my-8 max-h-[90vh] flex flex-col justify-between">
        {/* Header */}
        <div className="p-5 border-b border-neutral-200 bg-neutral-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center">
              <TrendingUp className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold">Deep Storefront Analytics & Customer Behavior</h3>
              <p className="text-xs text-neutral-400">Real-time conversion funnels, section attribution & scroll heatmap</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Heatmap Toggle Button */}
            <button
              type="button"
              onClick={onToggleHeatmap}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                heatmapActive
                  ? 'bg-rose-500 text-white shadow-md'
                  : 'bg-neutral-800 text-neutral-200 hover:bg-neutral-700'
              }`}
            >
              <Flame className="w-3.5 h-3.5" />
              <span>{heatmapActive ? 'Heatmap Overlay: Active' : 'Enable Heatmap Overlay'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6">
          {/* Top KPI Metric Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
              <div className="flex items-center justify-between text-neutral-500 text-xs font-medium">
                <span>Total Store Revenue</span>
                <DollarSign className="w-4 h-4 text-emerald-600" />
              </div>
              <p className="text-2xl font-black text-neutral-950 mt-1">$148,920</p>
              <div className="flex items-center gap-1 text-xs text-emerald-600 font-bold mt-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+24.8% vs last week</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
              <div className="flex items-center justify-between text-neutral-500 text-xs font-medium">
                <span>Conversion Rate</span>
                <TrendingUp className="w-4 h-4 text-indigo-600" />
              </div>
              <p className="text-2xl font-black text-neutral-950 mt-1">4.86%</p>
              <div className="flex items-center gap-1 text-xs text-emerald-600 font-bold mt-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+1.4% (Industry: ~2.5%)</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
              <div className="flex items-center justify-between text-neutral-500 text-xs font-medium">
                <span>Total Store Sessions</span>
                <Users className="w-4 h-4 text-sky-600" />
              </div>
              <p className="text-2xl font-black text-neutral-950 mt-1">32,450</p>
              <div className="flex items-center gap-1 text-xs text-neutral-500 mt-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse mr-1" />
                <span className="font-semibold text-neutral-800">42 shoppers active right now</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-neutral-50 border border-neutral-200">
              <div className="flex items-center justify-between text-neutral-500 text-xs font-medium">
                <span>Average Order Value (AOV)</span>
                <ShoppingBag className="w-4 h-4 text-amber-600" />
              </div>
              <p className="text-2xl font-black text-neutral-950 mt-1">$138.40</p>
              <div className="flex items-center gap-1 text-xs text-emerald-600 font-bold mt-1">
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>+$16.20 with Drawer Upsells</span>
              </div>
            </div>
          </div>

          {/* Conversion Funnel Breakdown */}
          <div className="p-5 rounded-2xl border border-neutral-200 bg-white space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <Activity className="w-4 h-4 text-indigo-600" />
                <span>End-to-End Customer Conversion Funnel</span>
              </h4>
              <span className="text-xs text-neutral-500 font-medium">Session to Purchase Velocity</span>
            </div>

            <div className="space-y-3">
              {funnelSteps.map((step, idx) => (
                <div key={idx} className="space-y-1">
                  <div className="flex justify-between text-xs font-bold text-neutral-800">
                    <span className="flex items-center gap-2">
                      <span className="w-5 h-5 rounded-full bg-neutral-900 text-white text-[10px] flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      <span>{step.label}</span>
                    </span>
                    <span className="font-mono">
                      {step.count} ({step.percent}%)
                    </span>
                  </div>
                  <div className="w-full h-3 bg-neutral-100 rounded-full overflow-hidden flex">
                    <div
                      className={`h-full transition-all duration-700 ${
                        idx === 4
                          ? 'bg-emerald-500'
                          : idx === 0
                          ? 'bg-neutral-800'
                          : 'bg-indigo-600'
                      }`}
                      style={{ width: `${step.percent}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Revenue Attribution by Drag & Drop Section */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-8 p-5 rounded-2xl border border-neutral-200 bg-white space-y-3">
              <h4 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-600" />
                <span>Revenue Attribution by OS 2.0 Section</span>
              </h4>
              <p className="text-xs text-neutral-500">Track which theme sections generate the highest commercial yield</p>

              <div className="divide-y divide-neutral-100 text-xs">
                {sectionRevenue.map((sec, idx) => (
                  <div key={idx} className="py-2.5 flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-neutral-900 truncate">{sec.section}</p>
                      <p className="text-[11px] text-neutral-500">{sec.orders} attributed orders</p>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-neutral-950">${sec.revenue.toLocaleString()}</p>
                      <span className="text-[11px] font-semibold text-indigo-600">{sec.share}% share</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Device Traffic Breakdown */}
            <div className="lg:col-span-4 p-5 rounded-2xl border border-neutral-200 bg-white space-y-4 flex flex-col justify-between">
              <div>
                <h4 className="text-sm font-bold text-neutral-900 flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-neutral-700" />
                  <span>Device Breakdown</span>
                </h4>
                <p className="text-xs text-neutral-500 mt-0.5">Mobile-first traffic distribution</p>

                <div className="space-y-3 mt-4 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2 text-neutral-700">
                      <Smartphone className="w-4 h-4 text-indigo-600" />
                      <span className="font-bold">Mobile Devices</span>
                    </div>
                    <span className="font-mono font-bold text-neutral-950">68.4%</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-indigo-600" style={{ width: '68.4%' }} />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2 text-neutral-700">
                      <Monitor className="w-4 h-4 text-neutral-800" />
                      <span className="font-bold">Desktop Browser</span>
                    </div>
                    <span className="font-mono font-bold text-neutral-950">27.2%</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-neutral-800" style={{ width: '27.2%' }} />
                  </div>

                  <div className="flex items-center justify-between pt-2">
                    <div className="flex items-center gap-2 text-neutral-700">
                      <Tablet className="w-4 h-4 text-neutral-600" />
                      <span className="font-bold">Tablet & iPad</span>
                    </div>
                    <span className="font-mono font-bold text-neutral-950">4.4%</span>
                  </div>
                  <div className="w-full h-2 bg-neutral-100 rounded-full overflow-hidden">
                    <div className="h-full bg-neutral-400" style={{ width: '4.4%' }} />
                  </div>
                </div>
              </div>

              <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-100 text-[11px] text-indigo-900 font-medium">
                ⚡ Mobile Conversion Rate is <strong>4.62%</strong> thanks to thumb-friendly drawer cart and 44px touch targets.
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between text-xs">
          <span className="text-neutral-500">Shopify Analytics API 2026 Compatible</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 transition-colors"
          >
            Close Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};
