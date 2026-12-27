import React, { useState, useEffect } from 'react'
import { Shield, Cpu, BarChart2, Award, AlertTriangle, CheckCircle2, Database, Info } from 'lucide-react'
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import axios from 'axios'

export default function InsightsPage() {
  const [modelInfo, setModelInfo] = useState([])
  const [importances, setImportances] = useState({})
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([
      axios.get('http://localhost:8000/api/model-info'),
      axios.get('http://localhost:8000/api/feature-importance')
    ])
      .then(([infoRes, impRes]) => {
        setModelInfo(infoRes.data)
        setImportances(impRes.data.importances)
        setLoading(false)
      })
      .catch(err => {
        console.error(err)
        setLoading(false)
      })
  }, [])

  // Format importances for chart (top 10)
  const chartData = Object.entries(importances)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10)
    .map(([name, value]) => ({
      name: name.replace(/_/g, ' '),
      importance: Number((value * 100).toFixed(2))
    }))

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
      {/* Header */}
      <div className="border-b border-white/10 pb-6 space-y-2">
        <h1 className="text-3xl font-bold text-white">Model Insights & Performance</h1>
        <p className="text-gray-400 text-sm">
          Transparent evaluation metrics, feature importances, and dataset characteristics for PhishGuard classifiers.
        </p>
      </div>

      {/* Historical Metrics Disclaimer */}
      <div className="card bg-surface border-warning/30 p-6 flex items-start gap-4">
        <div className="w-10 h-10 rounded-xl bg-warning/10 border border-warning/30 flex items-center justify-center text-warning shrink-0 mt-0.5">
          <AlertTriangle className="w-5 h-5" />
        </div>
        <div className="space-y-1">
          <h4 className="font-bold text-white text-sm">Historical Test Dataset Notice</h4>
          <p className="text-xs text-gray-400 leading-relaxed">
            The performance metrics displayed below refer to historical evaluations on the UCI Phishing Websites benchmark dataset. They should not be interpreted as independently verified live performance across real-world zero-day streams.
          </p>
        </div>
      </div>

      {/* Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {modelInfo.map((model, idx) => (
          <div key={idx} className="card space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${model.is_url_only ? 'bg-secondary/20 text-secondary border border-secondary/40' : 'bg-primary/20 text-primary border border-primary/40'}`}>
                  {model.is_url_only ? <BarChart2 className="w-5 h-5" /> : <Cpu className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{model.name}</h3>
                  <span className="text-xs font-mono text-gray-400">Version {model.version}</span>
                </div>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-bold ${model.is_url_only ? 'bg-secondary/20 text-secondary' : 'bg-primary/20 text-primary'}`}>
                {model.is_url_only ? '9 Features (URL)' : '30 Features (Full)'}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center space-y-1">
                <span className="text-[11px] font-mono text-gray-400 uppercase">Accuracy</span>
                <p className="text-xl font-bold text-white">{(model.accuracy * 100).toFixed(2)}%</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center space-y-1">
                <span className="text-[11px] font-mono text-gray-400 uppercase">Precision</span>
                <p className="text-xl font-bold text-white">{(model.precision * 100).toFixed(2)}%</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center space-y-1">
                <span className="text-[11px] font-mono text-gray-400 uppercase">Recall</span>
                <p className="text-xl font-bold text-white">{(model.recall * 100).toFixed(2)}%</p>
              </div>
              <div className="p-3 rounded-xl bg-white/5 border border-white/5 text-center space-y-1">
                <span className="text-[11px] font-mono text-gray-400 uppercase">F1-Score</span>
                <p className="text-xl font-bold text-white">{(model.f1 * 100).toFixed(2)}%</p>
              </div>
            </div>

            <p className="text-xs text-gray-400 leading-relaxed">
              {model.is_url_only
                ? 'Lightweight screener trained on URL-derivable features alone for rapid preliminary risk assessment without visiting websites.'
                : 'Primary Random Forest pipeline combining address bar, HTML/JS behaviors, and external domain metrics for high-fidelity classification.'}
            </p>
          </div>
        ))}
      </div>

      {/* Feature Importance Chart */}
      <div className="card space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-bold text-white">Top 10 Feature Importances</h3>
            <p className="text-xs text-gray-400 mt-1">Relative contribution of features in the primary Random Forest model</p>
          </div>
          <Award className="w-6 h-6 text-primary" />
        </div>

        <div className="h-80 w-full pt-4">
          {loading ? (
            <div className="h-full flex items-center justify-center text-gray-500 font-mono text-sm">Loading chart data...</div>
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 100, bottom: 5 }}>
                <XAxis type="number" stroke="#6b7280" fontSize={12} unit="%" />
                <YAxis type="category" dataKey="name" stroke="#9ca3af" fontSize={12} width={130} />
                <Tooltip
                  contentStyle={{ backgroundColor: '#121217', borderColor: 'rgba(255,255,255,0.1)', borderRadius: '0.75rem', color: '#fff' }}
                  formatter={(val) => [`${val}%`, 'Importance']}
                />
                <Bar dataKey="importance" fill="#00d1ff" radius={[0, 4, 4, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={index < 3 ? '#00d1ff' : '#14b8a6'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>
      </div>

      {/* Dataset & Limitations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="card space-y-4">
          <div className="flex items-center gap-3">
            <Database className="w-5 h-5 text-primary" />
            <h3 className="text-lg font-bold text-white">Dataset Overview</h3>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            The UCI Phishing Websites dataset comprises 11,055 instances categorized across 30 attributes and a target outcome (`Result`). Attributes encode structural and behavioral indicators on a ternary scale (`-1` suspicious/phishing, `0` neutral, `1` legitimate).
          </p>
          <ul className="space-y-2 text-xs text-gray-300 font-mono">
            <li className="flex justify-between p-2 rounded bg-white/5"><span>Total Records</span><span className="text-primary font-bold">11,055</span></li>
            <li className="flex justify-between p-2 rounded bg-white/5"><span>Input Features</span><span className="text-secondary font-bold">30 Parameters</span></li>
            <li className="flex justify-between p-2 rounded bg-white/5"><span>Class Distribution</span><span className="text-gray-200">55.7% Legitimate / 44.3% Phishing</span></li>
          </ul>
        </div>

        <div className="card space-y-4">
          <div className="flex items-center gap-3">
            <Info className="w-5 h-5 text-secondary" />
            <h3 className="text-lg font-bold text-white">Model Limitations</h3>
          </div>
          <p className="text-sm text-gray-400 leading-relaxed">
            While robust against known heuristic patterns, machine learning classifiers face inherent constraints:
          </p>
          <ul className="space-y-2 text-xs text-gray-400 list-disc list-inside leading-relaxed">
            <li>Zero-day phishing sites utilizing novel obfuscation techniques may evade heuristic detection.</li>
            <li>URL-only screening operates without inspecting server-side DOM content or SSL certificate chains.</li>
            <li>Static datasets cannot fully capture rapidly evolving social engineering tactics.</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
