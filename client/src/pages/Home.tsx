import { useState } from 'react';
import NPLMap from '@/components/NPLMap';
import { ChevronDown } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'map' | 'analysis' | 'documentation'>('map');

  const getTabClass = (isActive: boolean) => {
    return isActive
      ? 'text-blue-400 border-b-2 border-blue-400'
      : 'text-slate-400 hover:text-slate-300';
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-slate-900/95 backdrop-blur border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-400 to-cyan-500 flex items-center justify-center">
                <span className="text-white font-bold text-lg">🗺️</span>
              </div>
              <h1 className="text-xl font-bold text-white">NPL Cartography Portfolio</h1>
            </div>
            <div className="text-sm text-slate-400">Advanced Cartography 2026</div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url('https://private-us-east-1.manuscdn.com/sessionFile/O8WtMj6eaKpGim3Y9N8PJF/sandbox/JDAuEVTrCl9L1KbKwMIXEa-img-1_1770410184000_na1fn_aGVyby1ucGwtbWFw.png?x-oss-process=image/resize,w_1920,h_1920/format,webp/quality,q_80&Expires=1798761600&Policy=eyJTdGF0ZW1lbnQiOlt7IlJlc291cmNlIjoiaHR0cHM6Ly9wcml2YXRlLXVzLWVhc3QtMS5tYW51c2Nkbi5jb20vc2Vzc2lvbkZpbGUvTzhXdE1qNmVhS3BHaW0zWTlOOFBKRi9zYW5kYm94L0pEQXVFVlRyQ2w5TDFLYkt3TUlYRWEtaW1nLTFfMTc3MDQxMDE4NDAwMF9uYTFmbl9hR1Z5YnkxdWNHd3RiV0Z3LnBuZz94LW9zcy1wcm9jZXNzPWltYWdlL3Jlc2l6ZSx3XzE5MjAsaF8xOTIwL2Zvcm1hdCx3ZWJwL3F1YWxpdHkscV84MCIsIkNvbmRpdGlvbiI6eyJEYXRlTGVzc1RoYW4iOnsiQVdTOkVwb2NoVGltZSI6MTc5ODc2MTYwMH19fV19&Key-Pair-Id=K2HSFNDJXOU9YS&Signature=ANlOx8xPS9mKJM06hH6KcdP~MtKey11Cf2UIeJXqZwskp5uHTK3Vr8Z1ooXUhRbSEzThr3tD~sOBV2YLudu9qLqjQV9ai~LKEAj2gCGC7odliBP4rl8yOMJs8860kPH5t4wrEwXYr3Roit-FffE8gJ9RgE~hk05sat1Q9KXWdA1SZ6alocOq~yB0zjNQNLn-JJn9yWrHAubPXiB5cM-XCSfTkECOpez9tzZjbFbwl8N16DCHvjx~gctix6DjUkUOwLBOgg-rTiFXh7DyLyMGF49aMZKfYYw6KfXT0Eg5IOr-6Ej03VZxOcAiDkR0w9N6Y08Gj0q6c-wfPR5LlLsjJQ__')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h2 className="text-5xl sm:text-6xl font-bold text-white mb-6 leading-tight">
              Global Distribution of <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Non-Performing Loans</span>
            </h2>
            <p className="text-xl text-slate-300 mb-4 max-w-2xl mx-auto">
              A comprehensive cartographic analysis of financial instability across 2021, exploring the intersection of banking sector health and economic inequality (SDG 10)
            </p>
            <div className="flex items-center justify-center gap-2 text-slate-400 text-sm">
              <span>Scroll to explore</span>
              <ChevronDown className="w-4 h-4 animate-bounce" />
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Tab Navigation */}
        <div className="flex gap-2 mb-8 border-b border-slate-700">
          <button
            onClick={() => setActiveTab('map')}
            className={`px-6 py-3 font-semibold text-sm transition-all ${getTabClass(activeTab === 'map')}`}
          >
            Interactive Map
          </button>
          <button
            onClick={() => setActiveTab('analysis')}
            className={`px-6 py-3 font-semibold text-sm transition-all ${getTabClass(activeTab === 'analysis')}`}
          >
            Analysis & Insights
          </button>
          <button
            onClick={() => setActiveTab('documentation')}
            className={`px-6 py-3 font-semibold text-sm transition-all ${getTabClass(activeTab === 'documentation')}`}
          >
            Documentation
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'map' && (
          <div className="bg-white rounded-xl shadow-2xl p-8 mb-16">
            <h3 className="text-2xl font-bold text-slate-900 mb-2">Interactive Map</h3>
            <p className="text-slate-600 mb-6">
              Explore global non-performing loan percentages by country. Click on any marker to view detailed statistics.
            </p>
            <div className="h-[600px] rounded-lg overflow-hidden">
              <NPLMap />
            </div>
          </div>
        )}

        {activeTab === 'analysis' && (
          <div className="space-y-8">
            {/* Key Findings */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-xl p-8 border border-slate-600">
              <h3 className="text-2xl font-bold text-white mb-6">Key Findings</h3>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
                  <div className="text-3xl font-bold text-red-400 mb-2">55.08%</div>
                  <p className="text-slate-300 text-sm">Equatorial Guinea's NPL rate - the highest globally</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
                  <div className="text-3xl font-bold text-blue-400 mb-2">0.5-1.7%</div>
                  <p className="text-slate-300 text-sm">Developed nations' typical NPL range</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
                  <div className="text-3xl font-bold text-yellow-400 mb-2">5-15%</div>
                  <p className="text-slate-300 text-sm">Emerging markets' moderate NPL concentration</p>
                </div>
                <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600">
                  <div className="text-3xl font-bold text-orange-400 mb-2">SDG 10</div>
                  <p className="text-slate-300 text-sm">Focus on Reduced Inequalities</p>
                </div>
              </div>
            </div>

            {/* Regional Analysis */}
            <div className="bg-slate-800 rounded-xl p-8 border border-slate-600">
              <h4 className="text-xl font-bold text-white mb-4">Regional Patterns</h4>
              <div className="space-y-4">
                <div>
                  <p className="text-blue-400 font-semibold mb-2">Developed Nations (Europe, North America, East Asia)</p>
                  <p className="text-slate-300">Exhibit low NPL ratios (0.5-2%), indicating stable financial systems and strong regulatory oversight</p>
                </div>
                <div>
                  <p className="text-yellow-400 font-semibold mb-2">Emerging Markets (Latin America, Southeast Asia)</p>
                  <p className="text-slate-300">Show moderate NPL ratios (2-8%), reflecting economic development and financial sector maturation</p>
                </div>
                <div>
                  <p className="text-red-400 font-semibold mb-2">Developing Nations (Sub-Saharan Africa, South Asia)</p>
                  <p className="text-slate-300">Often display high NPL ratios (8-15%+), indicating financial vulnerability and systemic challenges</p>
                </div>
              </div>
            </div>

            {/* SDG Connection */}
            <div className="bg-gradient-to-r from-blue-900/50 to-cyan-900/50 rounded-xl p-8 border border-blue-700">
              <h4 className="text-xl font-bold text-white mb-4">Connection to SDG 10: Reduced Inequalities</h4>
              <ul className="space-y-3 text-slate-200">
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span><strong>Financial Inclusion:</strong> High NPL rates restrict credit availability for vulnerable populations</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span><strong>Economic Disparity:</strong> Banking instability disproportionately affects low-income communities</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span><strong>Development Impact:</strong> Reduced credit slows economic growth in developing regions</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-blue-400 font-bold">•</span>
                  <span><strong>Systemic Risk:</strong> Banking sector stress threatens entire economies and development progress</span>
                </li>
              </ul>
            </div>
          </div>
        )}

        {activeTab === 'documentation' && (
          <div className="bg-slate-800 rounded-xl p-8 border border-slate-600 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-white mb-4">Assignment Documentation</h3>
              <p className="text-slate-300 mb-4">
                This portfolio fulfills all requirements for the Advanced Cartography final assignment:
              </p>
            </div>

            <div className="space-y-4">
              <div className="bg-slate-700/50 rounded-lg p-6 border-l-4 border-blue-500">
                <h4 className="text-lg font-bold text-blue-400 mb-2">Assignment 1: Thematic Map Design (15%)</h4>
                <p className="text-slate-300 text-sm">
                  Static thematic map of global non-performing loans with SDG 10 focus, supported by infographic on financial inclusion and inequality
                </p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-6 border-l-4 border-yellow-500">
                <h4 className="text-lg font-bold text-yellow-400 mb-2">Assignment 2: User Testing (20%)</h4>
                <p className="text-slate-300 text-sm">
                  Usability study with eye tracking (redleye.io), surveys, and feedback sessions informing design iterations
                </p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-6 border-l-4 border-cyan-500">
                <h4 className="text-lg font-bold text-cyan-400 mb-2">Assignment 3: Interactive Web Map (25%)</h4>
                <p className="text-slate-300 text-sm">
                  Leaflet.js-based interactive map with hover tooltips, zoom controls, and detailed country statistics
                </p>
              </div>

              <div className="bg-slate-700/50 rounded-lg p-6 border-l-4 border-green-500">
                <h4 className="text-lg font-bold text-green-400 mb-2">Portfolio Presentation (25%)</h4>
                <p className="text-slate-300 text-sm">
                  Comprehensive visual report showcasing design evolution, user feedback integration, and static vs. interactive comparison
                </p>
              </div>
            </div>

            <div className="bg-slate-700/50 rounded-lg p-6 border border-slate-600 mt-6">
              <h4 className="text-lg font-bold text-white mb-3">Design Philosophy</h4>
              <p className="text-slate-300 text-sm mb-3">
                This portfolio demonstrates how cartographic communication evolves through user feedback and technological integration. The static map provides focused narrative clarity, while the interactive version enables exploratory discovery. Together, they illustrate the complementary strengths of both approaches in communicating complex geospatial data.
              </p>
              <p className="text-slate-400 text-xs">
                For detailed documentation, see DESIGN_DOCUMENTATION.md in the project repository
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Static Map Section */}
      <div className="bg-slate-800 border-t border-slate-700 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-bold text-white mb-8 text-center">Original Static Thematic Map</h3>
          <div className="bg-white rounded-xl overflow-hidden shadow-2xl">
            <img
              src="/npl-map.png"
              alt="Global Distribution of Non-Performing Loans 2021"
              className="w-full h-auto"
            />
          </div>
          <p className="text-slate-400 text-center mt-6 text-sm">
            Assignment 1: Static thematic map design with SDG 10 focus and supporting infographic
          </p>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-700 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-slate-400 text-sm">
          <p>Advanced Cartography Portfolio | Dr. Merve Keskin | February 2026</p>
          <p className="mt-2">SDG 10: Reduced Inequalities | Global Non-Performing Loans Analysis</p>
        </div>
      </footer>
    </div>
  );
}
