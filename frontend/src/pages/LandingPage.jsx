import React, { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Shield, Lock, Cpu, ArrowRight, CheckCircle2, AlertTriangle, Activity, Database, Globe } from 'lucide-react'
import axios from 'axios'

export default function LandingPage() {
  const [health, setHealth] = useState(null)

  useEffect(() => {
    axios.get('http://localhost:8000/api/health')
      .then(res => setHealth(res.data))
      .catch(err => console.error(err))
  }, [])

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-20 pb-16 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-primary/10 via-transparent to-transparent pointer-events-none" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono">
              <Lock className="w-3.5 h-3.5" />
              <span>Advanced ML Threat Detection</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight text-white leading-tight">
              Protect Yourself from <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Phishing Threats</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl leading-relaxed">
              PhishGuard analyzes structural URL characteristics and deep webpage features using a state-of-the-art Random Forest pipeline trained on the UCI Phishing Websites benchmark.
            </p>
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <Link to="/scanner" className="btn-primary flex items-center justify-center gap-2 group text-center">
                <span>Start Scanning</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link to="/insights" className="btn-outline flex items-center justify-center gap-2 text-center">
                <span>View Model Insights</span>
              </Link>
            </div>

            {/* Status indicator */}
            <div className="flex items-center gap-3 pt-4 border-t border-white/10 text-xs text-gray-400 font-mono">
              <span className={`w-2.5 h-2.5 rounded-full ${health ? 'bg-success animate-pulse' : 'bg-danger'}`} />
              <span>Backend API Status: {health ? 'Online (Model Loaded)' : 'Connecting...'}</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="card border-primary/20 bg-surface/80 relative">
              <div className="absolute -top-3 -right-3 px-3 py-1 rounded-full bg-secondary/20 border border-secondary/40 text-secondary text-xs font-mono">
                Active Protection
              </div>
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-primary" />
                <span>Real-Time Engine Metrics</span>
              </h3>
              <div className="space-y-4 font-mono text-sm">
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-gray-400">Model Architecture</span>
                  <span className="text-primary font-bold">Random Forest Pipeline</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-gray-400">Historical Accuracy</span>
                  <span className="text-success font-bold">95.23%</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-gray-400">Training Dataset</span>
                  <span className="text-gray-200">UCI Repository (11,055 samples)</span>
                </div>
                <div className="flex justify-between items-center p-3 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-gray-400">Feature Dimensions</span>
                  <span className="text-secondary font-bold">30 Input Parameters</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How PhishGuard Works */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-3xl font-bold text-white">How PhishGuard Works</h2>
          <p className="text-gray-400">
            Combining rigorous academic research with instant structural analysis to protect against sophisticated social engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="card space-y-4 hover:border-primary/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Globe className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">1. URL Screening Mode</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Instantly evaluates structural URL properties (length, IP usage, shorteners, `@` symbols, prefix/suffix dash) without visiting or executing live scripts.
            </p>
          </div>

          <div className="card space-y-4 hover:border-primary/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-secondary/10 border border-secondary/20 flex items-center justify-center text-secondary">
              <Cpu className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">2. Full Feature Analysis</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leverages the complete 30-feature Random Forest pipeline incorporating SSL certificates, domain age, DNS records, web traffic, and external anchor links.
            </p>
          </div>

          <div className="card space-y-4 hover:border-primary/40 transition-colors">
            <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary">
              <Shield className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-white">3. Actionable Defense</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Provides risk probabilities, detected anomaly summaries, and practical safety recommendations while keeping session data strictly private.
            </p>
          </div>
        </div>
      </section>

      {/* Security disclaimer banner */}
      <section className="max-w-7xl mx-auto px-6">
        <div className="card bg-surface border-warning/30 p-8 flex flex-col md:flex-row items-center gap-6">
          <div className="w-12 h-12 rounded-xl bg-warning/10 border border-warning/30 flex items-center justify-center text-warning shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div className="space-y-1">
            <h4 className="text-lg font-bold text-white">Security & Privacy Assurance</h4>
            <p className="text-sm text-gray-400">
              For security, PhishGuard does not automatically visit arbitrary user-submitted URLs or execute scripts. Probabilities represent statistical likelihood based on structural patterns and are not guaranteed safety scores.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
