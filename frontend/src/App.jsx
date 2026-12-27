import React from 'react'
import { Routes, Route, Link, useLocation } from 'react-router-dom'
import { Shield, Globe, Cpu, Activity, Lock, Terminal } from 'lucide-react'
import LandingPage from './pages/LandingPage'
import ScannerPage from './pages/ScannerPage'
import InsightsPage from './pages/InsightsPage'

export default function App() {
  const location = useLocation()

  const isActive = (path) => location.pathname === path

  return (
    <div className="min-h-screen flex flex-col bg-background text-gray-200">
      {/* Navbar */}
      <header className="sticky top-0 z-50 glass border-b border-white/10 bg-background/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center text-primary group-hover:scale-105 transition-transform">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white">PhishGuard</span>
              <span className="block text-xs text-gray-400 font-mono">Intelligent Defense</span>
            </div>
          </Link>

          <nav className="flex items-center gap-2">
            <Link
              to="/"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/') ? 'bg-primary/20 text-primary border border-primary/30' : 'text-gray-300 hover:bg-white/5'}`}
            >
              Home
            </Link>
            <Link
              to="/scanner"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/scanner') ? 'bg-primary/20 text-primary border border-primary/30' : 'text-gray-300 hover:bg-white/5'}`}
            >
              Website Scanner
            </Link>
            <Link
              to="/insights"
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${isActive('/insights') ? 'bg-primary/20 text-primary border border-primary/30' : 'text-gray-300 hover:bg-white/5'}`}
            >
              Model Insights
            </Link>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/scanner" element={<ScannerPage />} />
          <Route path="/insights" element={<InsightsPage />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="border-t border-white/10 bg-surface/40 py-12 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Shield className="w-6 h-6 text-primary" />
              <span className="text-lg font-bold text-white">PhishGuard</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Intelligent Phishing Website Detection System powered by Machine Learning and UCI research standards.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm tracking-wider uppercase">Navigation</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/scanner" className="hover:text-primary transition-colors">Website Scanner</Link></li>
              <li><Link to="/insights" className="hover:text-primary transition-colors">Model Insights</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm tracking-wider uppercase">Architecture</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>Random Forest Pipeline</li>
              <li>30 UCI Features Engine</li>
              <li>FastAPI Backend</li>
              <li>React + Tailwind Frontend</li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-3 text-sm tracking-wider uppercase">Security Notice</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              URL screening uses static structural feature extraction. No arbitrary URLs are automatically visited or executed.
            </p>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>© 2026 PhishGuard. Built with precision and security.</p>
          <p className="font-mono mt-2 md:mt-0">UCI Phishing Websites Dataset v1.0</p>
        </div>
      </footer>
    </div>
  )
}
