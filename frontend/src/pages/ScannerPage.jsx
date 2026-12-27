import React, { useState, useEffect } from 'react'
import { Search, Shield, AlertTriangle, CheckCircle2, RefreshCw, Cpu, Globe, ArrowRight, HelpCircle, FileText } from 'lucide-react'
import axios from 'axios'

export default function ScannerPage() {
  const [activeTab, setActiveTab] = useState('url') // 'url' or 'full'

  // URL mode state
  const [urlInput, setUrlInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [scanResult, setScanResult] = useState(null)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])

  // Full feature mode state
  const [samples, setSamples] = useState([])
  const [selectedSampleId, setSelectedSampleId] = useState('')
  const [featureForm, setFeatureForm] = useState({})
  const [fullResult, setFullResult] = useState(null)
  const [fullLoading, setFullLoading] = useState(false)

  useEffect(() => {
    // Load dataset samples for full mode
    axios.get('http://localhost:8000/api/samples')
      .then(res => {
        setSamples(res.data)
        if (res.data.length > 0) {
          setSelectedSampleId(res.data[0].id)
          setFeatureForm(res.data[0].features)
        }
      })
      .catch(err => console.error(err))
  }, [])

  const handleUrlScan = async (e) => {
    e.preventDefault()
    if (!urlInput.trim()) return

    setLoading(true)
    setError(null)
    setScanResult(null)

    try {
      const res = await axios.post('http://localhost:8000/api/scan', { url: urlInput })
      setScanResult(res.data)
      setHistory(prev => [res.data, ...prev.slice(0, 9)]) // keep last 10
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to analyze URL')
    } finally {
      setLoading(false)
    }
  }

  const handleSampleChange = (id) => {
    setSelectedSampleId(id)
    const sample = samples.find(s => s.id === Number(id))
    if (sample) {
      setFeatureForm(sample.features)
    }
  }

  const handleFeatureChange = (name, val) => {
    setFeatureForm(prev => ({ ...prev, [name]: Number(val) }))
  }

  const handleFullPredict = async (e) => {
    e.preventDefault()
    setFullLoading(true)
    setFullResult(null)

    try {
      const res = await axios.post('http://localhost:8000/api/predict', { features: featureForm })
      setFullResult(res.data)
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to predict')
    } finally {
      setFullLoading(false)
    }
  }

  const formatFeatureName = (name) => {
    return name.replace(/_/g, ' ')
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 space-y-10">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-white">Website Scanner</h1>
          <p className="text-gray-400 text-sm mt-1">
            Choose between rapid URL structural screening or advanced 30-feature full analysis.
          </p>
        </div>

        {/* Mode Selector Tabs */}
        <div className="flex bg-surface p-1 rounded-xl border border-white/10">
          <button
            onClick={() => setActiveTab('url')}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'url' ? 'bg-primary text-background shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            URL Screening Mode
          </button>
          <button
            onClick={() => setActiveTab('full')}
            className={`px-5 py-2.5 rounded-lg text-sm font-semibold transition-all ${activeTab === 'full' ? 'bg-primary text-background shadow-lg' : 'text-gray-400 hover:text-white'}`}
          >
            Full Feature Analysis
          </button>
        </div>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-danger/10 border border-danger/30 text-danger text-sm flex items-center gap-3">
          <AlertTriangle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* URL Screening Mode */}
      {activeTab === 'url' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="card space-y-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-2">Instant URL Screening</h3>
                <p className="text-sm text-gray-400">
                  Enter any URL to extract and evaluate 9 core structural features (IP address, length, shorteners, `@` symbol, redirects, prefix/suffix dashes, subdomains, HTTPS token, port).
                </p>
              </div>

              <form onSubmit={handleUrlScan} className="space-y-4">
                <div className="relative">
                  <Globe className="absolute left-4 top-3.5 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    placeholder="e.g. https://example.com/login"
                    className="w-full bg-background border border-white/10 rounded-xl px-12 py-3.5 text-white placeholder-gray-500 focus:outline-none focus:border-primary transition-colors text-sm font-mono"
                  />
                </div>
                <button
                  type="submit"
                  disabled={loading || !urlInput.trim()}
                  className="w-btn-primary btn-primary w-full flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Analyzing URL Structure...</span>
                    </>
                  ) : (
                    <>
                      <Search className="w-5 h-5" />
                      <span>Screen URL</span>
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Scan History */}
            {history.length > 0 && (
              <div className="card space-y-4">
                <h4 className="font-bold text-white text-sm uppercase tracking-wider">Session Scan History</h4>
                <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
                  {history.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5 text-sm">
                      <span className="font-mono text-gray-300 truncate max-w-xs">{item.url}</span>
                      <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${item.prediction === 'Phishing' ? 'bg-danger/20 text-danger border border-danger/30' : 'bg-success/20 text-success border border-success/30'}`}>
                        {item.prediction} ({Math.round(item.probability * 100)}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-5">
            {scanResult ? (
              <div className="card space-y-6 border-primary/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Analysis Result</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${scanResult.prediction === 'Phishing' ? 'bg-danger/20 text-danger border border-danger/30' : 'bg-success/20 text-success border border-success/30'}`}>
                    {scanResult.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold text-white">{scanResult.prediction} Detected</h2>
                  <p className="text-xs font-mono text-gray-400 break-all">{scanResult.url}</p>
                </div>

                {/* Probability bar */}
                <div className="space-y-2 p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Phishing Probability</span>
                    <span className="font-bold text-white">{Math.round(scanResult.probability * 100)}%</span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${scanResult.prediction === 'Phishing' ? 'bg-danger' : 'bg-success'}`}
                      style={{ width: `${Math.round(scanResult.probability * 100)}%` }}
                    />
                  </div>
                  <p className="text-[11px] text-gray-500 pt-1">
                    * Probability is a statistical likelihood based on structural patterns, not a guaranteed safety score.
                  </p>
                </div>

                {/* Detected Features Summary */}
                <div className="space-y-3">
                  <h4 className="font-semibold text-white text-sm">Extracted URL Features (9)</h4>
                  <div className="grid grid-cols-1 gap-2 max-h-60 overflow-y-auto pr-1">
                    {Object.entries(scanResult.features_extracted).map(([key, val]) => (
                      <div key={key} className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 text-xs">
                        <span className="text-gray-300 font-mono">{formatFeatureName(key)}</span>
                        <span className={`px-2 py-0.5 rounded font-mono font-bold ${val === 1 ? 'bg-danger/20 text-danger' : val === -1 ? 'bg-success/20 text-success' : 'bg-warning/20 text-warning'}`}>
                          {val}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Safety Recommendations */}
                <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 space-y-2">
                  <h5 className="font-bold text-white text-xs uppercase tracking-wider text-primary">Safety Recommendation</h5>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    {scanResult.prediction === 'Phishing'
                      ? 'Exercise extreme caution. This URL exhibits structural characteristics commonly associated with phishing attacks. Do not enter credentials or download files.'
                      : 'No major structural anomalies detected in the URL. However, always verify SSL certificates and site identity before submitting sensitive data.'}
                  </p>
                </div>
              </div>
            ) : (
              <div className="card h-full flex flex-col items-center justify-center text-center p-12 text-gray-500 space-y-4">
                <Search className="w-12 h-12 stroke-1 text-gray-600" />
                <p className="text-sm">Enter a URL and click "Screen URL" to view instant structural analysis results here.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Full Feature Analysis Mode */}
      {activeTab === 'full' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div className="card space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Full Feature Analysis (30 Parameters)</h3>
                  <p className="text-sm text-gray-400">
                    Use the original Random Forest model with all 30 features or load benchmark samples.
                  </p>
                </div>

                {/* Sample selector */}
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400 font-mono">Load Sample:</span>
                  <select
                    value={selectedSampleId}
                    onChange={(e) => handleSampleChange(e.target.value)}
                    className="bg-background border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-primary"
                  >
                    {samples.map(s => (
                      <option key={s.id} value={s.id}>Sample #{s.id + 1} ({s.actual_result === 1 ? 'Phishing' : 'Legitimate'})</option>
                    ))}
                  </select>
                </div>
              </div>

              <form onSubmit={handleFullPredict} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 max-h-96 overflow-y-auto pr-2">
                  {Object.entries(featureForm).map(([name, val]) => (
                    <div key={name} className="p-3 rounded-xl bg-white/5 border border-white/5 space-y-1">
                      <label className="block text-[11px] font-mono text-gray-400 truncate" title={name}>
                        {formatFeatureName(name)}
                      </label>
                      <select
                        value={val}
                        onChange={(e) => handleFeatureChange(name, e.target.value)}
                        className="w-full bg-background border border-white/10 rounded-lg px-2.5 py-1.5 text-xs text-white font-mono focus:outline-none focus:border-primary"
                      >
                        <option value="1">1 (Safe/Legit)</option>
                        <option value="0">0 (Neutral)</option>
                        <option value="-1">-1 (Suspicious/Phish)</option>
                      </select>
                    </div>
                  ))}
                </div>

                <button
                  type="submit"
                  disabled={fullLoading}
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  {fullLoading ? (
                    <>
                      <RefreshCw className="w-5 h-5 animate-spin" />
                      <span>Running 30-Feature Pipeline...</span>
                    </>
                  ) : (
                    <>
                      <Cpu className="w-5 h-5" />
                      <span>Run Full Prediction</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Full Results Panel */}
          <div className="lg:col-span-5">
            {fullResult ? (
              <div className="card space-y-6 border-secondary/30">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-gray-400 uppercase tracking-wider">Full Model Output</span>
                  <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${fullResult.prediction === 'Phishing' ? 'bg-danger/20 text-danger border border-danger/30' : 'bg-success/20 text-success border border-success/30'}`}>
                    {fullResult.status}
                  </span>
                </div>

                <div className="space-y-2">
                  <h2 className="text-2xl font-extrabold text-white">{fullResult.prediction}</h2>
                  <p className="text-xs text-gray-400">Random Forest Classifier (30 Parameters)</p>
                </div>

                <div className="space-y-2 p-4 rounded-xl bg-white/5 border border-white/5">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Phishing Probability</span>
                    <span className="font-bold text-white">{Math.round(fullResult.probability * 100)}%</span>
                  </div>
                  <div className="w-full bg-background rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${fullResult.prediction === 'Phishing' ? 'bg-danger' : 'bg-success'}`}
                      style={{ width: `${Math.round(fullResult.probability * 100)}%` }}
                    />
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/20 space-y-2">
                  <h5 className="font-bold text-white text-xs uppercase tracking-wider text-secondary">Complete Feature Analysis</h5>
                  <p className="text-xs text-gray-300 leading-relaxed">
                    This evaluation utilizes all 30 UCI benchmark features, including server certificates, domain age, and anchor tags, yielding high predictive fidelity.
                  </p>
                </div>
              </div>
            ) : (
              <div className="card h-full flex flex-col items-center justify-center text-center p-12 text-gray-500 space-y-4">
                <Cpu className="w-12 h-12 stroke-1 text-gray-600" />
                <p className="text-sm">Configure feature values or load a sample dataset row, then click "Run Full Prediction".</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
