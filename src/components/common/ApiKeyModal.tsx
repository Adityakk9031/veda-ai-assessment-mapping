'use client';

import React, { useState, useEffect } from 'react';
import { X, Key, Check, Sparkles, ExternalLink, ShieldCheck } from 'lucide-react';
import { GeminiModelOption } from '@/lib/types';

interface ApiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  apiKey: string;
  onSaveApiKey: (key: string) => void;
  selectedModel: GeminiModelOption;
  onSelectModel: (model: GeminiModelOption) => void;
}

export const ApiKeyModal: React.FC<ApiKeyModalProps> = ({
  isOpen,
  onClose,
  apiKey,
  onSaveApiKey,
  selectedModel,
  onSelectModel,
}) => {
  const [inputKey, setInputKey] = useState(apiKey);
  const [model, setModel] = useState<GeminiModelOption>(selectedModel);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setInputKey(apiKey);
    setModel(selectedModel);
  }, [apiKey, selectedModel, isOpen]);

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveApiKey(inputKey.trim());
    onSelectModel(model);
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 800);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-6 border border-slate-100 overflow-hidden relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-slate-400 hover:text-slate-600 p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-5">
          <div className="w-10 h-10 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-200">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900">AI Model &amp; API Key Settings</h3>
            <p className="text-xs text-slate-500">Configure your Google Gemini API Key &amp; Model</p>
          </div>
        </div>

        {/* Model Selection */}
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2">
              Select Gemini Model
            </label>
            <div className="grid grid-cols-1 gap-2">
              <label
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                  model === 'gemini-3.1-flash-lite'
                    ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="model"
                    value="gemini-3.1-flash-lite"
                    checked={model === 'gemini-3.1-flash-lite'}
                    onChange={() => setModel('gemini-3.1-flash-lite')}
                    className="text-orange-600 focus:ring-orange-500"
                  />
                  <div>
                    <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      Gemini 3.1 Flash Lite
                      <span className="px-1.5 py-0.2 text-[10px] font-semibold bg-orange-500 text-white rounded">
                        Recommended
                      </span>
                    </div>
                    <div className="text-xs text-slate-500">Fastest multimodal extraction &amp; lowest latency</div>
                  </div>
                </div>
              </label>

              <label
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                  model === 'gemini-2.5-flash-lite'
                    ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="model"
                    value="gemini-2.5-flash-lite"
                    checked={model === 'gemini-2.5-flash-lite'}
                    onChange={() => setModel('gemini-2.5-flash-lite')}
                    className="text-orange-600 focus:ring-orange-500"
                  />
                  <div>
                    <div className="text-sm font-bold text-slate-900">Gemini 2.5 Flash Lite</div>
                    <div className="text-xs text-slate-500">Cost-effective reasoning &amp; structured JSON output</div>
                  </div>
                </div>
              </label>

              <label
                className={`flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-all ${
                  model === 'gemini-2.0-flash'
                    ? 'border-orange-500 bg-orange-50/50 ring-1 ring-orange-500'
                    : 'border-slate-200 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="model"
                    value="gemini-2.0-flash"
                    checked={model === 'gemini-2.0-flash'}
                    onChange={() => setModel('gemini-2.0-flash')}
                    className="text-orange-600 focus:ring-orange-500"
                  />
                  <div>
                    <div className="text-sm font-bold text-slate-900">Gemini 2.0 Flash</div>
                    <div className="text-xs text-slate-500">Standard production high-speed multimodal model</div>
                  </div>
                </div>
              </label>
            </div>
          </div>

          {/* API Key Input */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="text-xs font-semibold text-slate-700 uppercase tracking-wider">
                Google Gemini API Key
              </label>
              <a
                href="https://aistudio.google.com/app/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-medium text-orange-600 hover:text-orange-700 inline-flex items-center gap-1 hover:underline"
              >
                Get Free API Key <ExternalLink className="w-3 h-3" />
              </a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Key className="w-4 h-4" />
              </div>
              <input
                type="password"
                value={inputKey}
                onChange={(e) => setInputKey(e.target.value)}
                placeholder="AIzaSy..."
                className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 font-mono"
              />
            </div>
            <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Keys are stored locally in your browser session and never shared.</span>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-6 flex items-center justify-end gap-3 pt-4 border-t border-slate-100">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-800 hover:bg-slate-100 rounded-xl transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-5 py-2 text-sm font-semibold text-white bg-orange-600 hover:bg-orange-700 active:scale-95 rounded-xl shadow-md shadow-orange-600/20 flex items-center gap-1.5 transition-all"
          >
            {saved ? (
              <>
                <Check className="w-4 h-4" /> Saved!
              </>
            ) : (
              'Save & Apply'
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
