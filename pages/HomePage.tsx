
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import Card from '../components/Card';

const LinkIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 text-gray-400"><path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m13.35-.622l1.757-1.757a4.5 4.5 0 00-6.364-6.364l-4.5 4.5a4.5 4.5 0 001.242 7.244" /></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-green-500"><path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;
const XCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 text-red-500"><path strokeLinecap="round" strokeLinejoin="round" d="M9.75 9.75l4.5 4.5m0-4.5l-4.5 4.5M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>;


const HomePage: React.FC = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ status: 'safe' | 'blocked'; reason?: string } | null>(null);
  const navigate = useNavigate();

  const handleCheckLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url) return;
    setLoading(true);
    setResult(null);
    const res = await api.checkLink(url);
    setResult(res);
    setLoading(false);
  };

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 leading-tight">
            A Safer Digital World for Your Family
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
            StoreGuard actively blocks harmful links, betting apps, and inappropriate content on Android devices, giving you peace of mind.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <button onClick={() => navigate('/features')} className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition-transform transform hover:scale-105">
              Explore Features
            </button>
            <button onClick={() => navigate('/login')} className="px-8 py-3 bg-gray-200 text-gray-800 font-semibold rounded-lg hover:bg-gray-300 transition-transform transform hover:scale-105">
              Get Started
            </button>
          </div>
        </motion.div>
      </section>

      {/* Link Checker Section */}
      <section className="max-w-3xl mx-auto">
        <Card className="p-6 md:p-8">
            <h2 className="text-2xl font-bold text-center text-gray-800">Check a Link's Safety</h2>
            <p className="text-center text-gray-500 mt-2 mb-6">Enter any URL to see if it's on our monitored list.</p>
            <form onSubmit={handleCheckLink} className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <LinkIcon />
                </div>
                <input
                  type="text"
                  value={url}
                  onChange={(e) => setUrl(e.target.value)}
                  placeholder="e.g., example.com"
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-sm hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition"
              >
                {loading ? 'Checking...' : 'Check Now'}
              </button>
            </form>
            {result && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`mt-6 p-4 rounded-lg flex items-center gap-4 ${
                  result.status === 'safe' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                }`}
              >
                {result.status === 'safe' ? <CheckCircleIcon /> : <XCircleIcon />}
                <div>
                  <p className="font-bold">{result.status === 'safe' ? '✅ Safe Link' : '🚫 Blocked'}</p>
                  <p className="text-sm">{result.status === 'safe' ? 'This link does not appear on our blocklist.' : `Reason: ${result.reason}`}</p>
                </div>
              </motion.div>
            )}
        </Card>
      </section>

       {/* How it works section */}
      <section>
        <div className="text-center">
          <h2 className="text-3xl font-bold text-gray-900">How StoreGuard Works</h2>
          <p className="mt-2 text-lg text-gray-600">Simple steps to a safer online experience.</p>
        </div>
        <div className="mt-12 grid gap-8 md:grid-cols-3">
          <div className="text-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600 mx-auto text-2xl font-bold">1</div>
            <h3 className="mt-5 text-lg font-medium text-gray-900">Install & Activate</h3>
            <p className="mt-2 text-base text-gray-500">Easily install StoreGuard on any Android device and activate Safe Mode from the parent dashboard.</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600 mx-auto text-2xl font-bold">2</div>
            <h3 className="mt-5 text-lg font-medium text-gray-900">AI-Powered Monitoring</h3>
            <p className="mt-2 text-base text-gray-500">Our smart filters run in the background, checking links, apps, and content in real-time against our threat database.</p>
          </div>
          <div className="text-center">
            <div className="flex items-center justify-center h-12 w-12 rounded-full bg-blue-100 text-blue-600 mx-auto text-2xl font-bold">3</div>
            <h3 className="mt-5 text-lg font-medium text-gray-900">Stay Informed</h3>
            <p className="mt-2 text-base text-gray-500">Receive alerts and view detailed reports in your dashboard to understand and manage your child's digital activity.</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
