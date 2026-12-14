import React from 'react';
import { X, Plug, Check, Power, ExternalLink, ShieldCheck } from 'lucide-react';
import { ThirdPartyIntegration } from '../../types';

interface IntegrationsPanelProps {
  isOpen: boolean;
  onClose: () => void;
  integrations: ThirdPartyIntegration[];
  onToggleIntegration: (id: string) => void;
}

export const IntegrationsPanel: React.FC<IntegrationsPanelProps> = ({
  isOpen,
  onClose,
  integrations,
  onToggleIntegration,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-neutral-200 overflow-hidden animate-fade-in my-8 max-h-[90vh] flex flex-col justify-between">
        {/* Header */}
        <div className="p-5 border-b border-neutral-200 bg-neutral-950 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
              <Plug className="w-4 h-4 text-white" />
            </div>
            <div>
              <h3 className="text-base font-bold">Third-Party Shopify App Integrations</h3>
              <p className="text-xs text-neutral-400">Pre-configured hooks for the most popular Shopify ecosystem tools</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-white rounded-lg hover:bg-neutral-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* List of Integrations */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="p-3.5 rounded-xl bg-indigo-50/70 border border-indigo-200 text-xs text-indigo-900 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>
              All integrations use official Shopify App Blocks (<code>content_for_blocks</code>) — zero theme file bloat or legacy script tag injections.
            </span>
          </div>

          <div className="space-y-3">
            {integrations.map((app) => (
              <div
                key={app.id}
                className="p-4 rounded-xl border border-neutral-200 hover:border-neutral-300 bg-white transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs"
              >
                <div className="flex items-start gap-3.5">
                  <div className="text-2xl p-2 rounded-xl bg-neutral-100 border border-neutral-200 shrink-0">
                    {app.logo}
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-neutral-900">{app.name}</h4>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 uppercase">
                        {app.category}
                      </span>
                    </div>
                    <p className="text-xs text-neutral-600 max-w-md leading-relaxed">
                      {app.description}
                    </p>
                    <span className="inline-block text-[11px] font-semibold text-emerald-600">
                      ⚡ Performance: {app.stats}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-3 self-end sm:self-center">
                  <button
                    type="button"
                    onClick={() => onToggleIntegration(app.id)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      app.enabled
                        ? 'bg-emerald-600 text-white shadow-xs'
                        : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" />
                    <span>{app.enabled ? 'Enabled' : 'Disabled'}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-neutral-200 bg-neutral-50 flex items-center justify-between text-xs">
          <span className="text-neutral-500">Shopify App Store Standard Verified</span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 bg-neutral-900 text-white rounded-xl font-bold hover:bg-neutral-800 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
};
