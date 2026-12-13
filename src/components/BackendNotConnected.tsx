import React from 'react';
import { AlertCircle, ExternalLink } from 'lucide-react';

export function BackendNotConnected() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-slate-800/50 border border-red-500/30 rounded-2xl p-8 backdrop-blur">
        <div className="flex items-start gap-4">
          <AlertCircle className="w-8 h-8 text-red-400 flex-shrink-0 mt-1" />
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-white mb-3">
              Backend Not Connected
            </h1>
            <p className="text-slate-300 mb-6">
              The ReSellX frontend is running, but the backend API is not accessible. 
              This happens when the backend service is not deployed or the API URL is not configured.
            </p>

            <div className="bg-slate-900/50 border border-slate-700 rounded-lg p-4 mb-6">
              <h2 className="text-lg font-semibold text-white mb-2">
                To fix this issue:
              </h2>
              <ol className="list-decimal list-inside space-y-2 text-slate-300">
                <li>Deploy the backend (see DEPLOYMENT.md for options: Railway, Render, Fly.io)</li>
                <li>Set the <code className="bg-slate-800 px-2 py-1 rounded text-emerald-400">VITE_API_BASE_URL</code> environment variable in Vercel</li>
                <li>Redeploy the frontend on Vercel</li>
              </ol>
            </div>

            <div className="space-y-3">
              <a
                href="https://github.com/shubham-intelligence/Resellx/blob/main/DEPLOYMENT.md"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View Deployment Guide
              </a>
              
              <a
                href="https://github.com/shubham-intelligence/Resellx"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                View GitHub Repository
              </a>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-700">
              <h3 className="text-sm font-semibold text-slate-400 mb-2">Quick Start (Local Development)</h3>
              <div className="bg-slate-900 rounded p-3 font-mono text-sm text-slate-300 space-y-1">
                <div>cd backend</div>
                <div>python -m uvicorn app.main:app --reload</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
