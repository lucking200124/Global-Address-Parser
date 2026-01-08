import React, { useState } from 'react';
import { MapPin, User, Phone, Building, Flag, Map, Mail, Briefcase, Sparkles, ArrowRight, Command } from 'lucide-react';
import { parseAddressInfo } from './services/geminiService';
import { AddressData } from './types';
import { ResultCard } from './components/ResultCard';
import { FileUpload } from './components/FileUpload';

const App: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AddressData | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    if (!inputText.trim() && !selectedImage) {
      setError("Please enter text or upload an image");
      return;
    }

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const data = await parseAddressInfo(inputText, selectedImage);
      setResult(data);
    } catch (err: any) {
      setError("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen selection:bg-blue-100 selection:text-blue-900 pb-20">
      {/* Sticky Glass Header */}
      <nav className="sticky top-0 z-50 glass-panel border-b border-white/20 px-6 py-4 mb-12">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center text-white">
              <MapPin size={18} fill="currentColor" />
            </div>
            <span className="font-semibold text-lg tracking-tight">Address<span className="text-gray-400">Pro</span></span>
          </div>
          <div className="text-xs font-medium text-gray-400 px-3 py-1 rounded-full bg-gray-100">
            AI Powered v2.0
          </div>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6">
        {/* Hero Section */}
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h1 className="text-5xl md:text-6xl font-bold text-apple-text tracking-tight mb-4">
            Global Address <br className="hidden md:block"/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">Intelligence.</span>
          </h1>
          <p className="text-lg md:text-xl text-apple-subtext max-w-2xl mx-auto font-light leading-relaxed">
            Instantly parse unstructured text or images into structured data.
            Localized for global logistics.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Input Panel */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-[24px] shadow-apple p-1">
              <div className="p-6 space-y-6">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Image Upload */}
                  <div>
                    <label className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 block pl-1">
                      Source Image
                    </label>
                    <FileUpload selectedFile={selectedImage} onFileSelect={setSelectedImage} />
                  </div>

                  {/* Text Input */}
                  <div>
                    <label htmlFor="addressText" className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 block pl-1">
                      Raw Text
                    </label>
                    <div className="relative group">
                      <textarea
                        id="addressText"
                        rows={5}
                        className="w-full px-4 py-3 bg-gray-50 rounded-xl border-none focus:ring-2 focus:ring-blue-500/20 text-gray-800 placeholder:text-gray-400 resize-none transition-all duration-200"
                        placeholder="Paste any address format here..."
                        value={inputText}
                        onChange={(e) => setInputText(e.target.value)}
                      />
                      <div className="absolute bottom-3 right-3">
                        <Command size={16} className="text-gray-300" />
                      </div>
                    </div>
                  </div>

                  {/* Action Button */}
                  <button
                    type="submit"
                    disabled={loading || (!inputText && !selectedImage)}
                    className={`
                      w-full h-14 rounded-2xl font-semibold text-white text-[15px] flex items-center justify-center gap-2 transition-all duration-300
                      ${loading || (!inputText && !selectedImage)
                        ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                        : 'bg-[#0071E3] hover:bg-[#0077ED] shadow-lg shadow-blue-500/30 hover:shadow-blue-500/40 hover:-translate-y-0.5 active:scale-95'
                      }
                    `}
                  >
                    {loading ? (
                      <div className="flex items-center gap-2">
                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        <span>Processing...</span>
                      </div>
                    ) : (
                      <>
                        <span>Analyze Address</span>
                        <ArrowRight size={18} />
                      </>
                    )}
                  </button>
                </form>

                {error && (
                  <div className="p-4 bg-red-50 text-red-600 rounded-xl text-sm font-medium animate-in fade-in">
                    {error}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="lg:col-span-7">
            {!result && !loading && (
               <div className="h-full min-h-[400px] rounded-[24px] border-2 border-dashed border-gray-200 flex flex-col items-center justify-center text-gray-400 p-8 text-center">
                 <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4">
                    <Sparkles size={24} className="text-gray-300" />
                 </div>
                 <p className="font-medium">Ready to Analyze</p>
                 <p className="text-sm opacity-60 mt-1 max-w-xs">Results will appear here with translations and structured formatting.</p>
               </div>
            )}

            {result && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="md:col-span-2">
                  <ResultCard 
                    label="Recipient Name" 
                    value={result.fullName} 
                    subValue={result.fullName_cn}
                    icon={<User />} 
                    delay={0}
                  />
                </div>
                
                <ResultCard 
                  label="Phone Number" 
                  value={result.phoneNumber} 
                  icon={<Phone />} 
                  delay={100}
                />
                
                <ResultCard 
                  label="Company / Org" 
                  value={result.company} 
                  subValue={result.company_cn}
                  icon={<Briefcase />} 
                  delay={150}
                />

                <div className="md:col-span-2">
                  <ResultCard 
                    label="Street Address" 
                    value={result.streetAddress} 
                    subValue={result.streetAddress_cn}
                    icon={<MapPin />} 
                    delay={200}
                  />
                </div>

                <ResultCard 
                  label="City" 
                  value={result.city}           // Main: English
                  subValue={result.city_cn}     // Sub: Chinese
                  copyValue={result.city}       // Copy: English
                  icon={<Building />} 
                  delay={250}
                />

                <ResultCard 
                  label="State / Province" 
                  value={result.stateProvince}      // Main: English
                  subValue={result.stateProvince_cn} // Sub: Chinese
                  badge={result.stateProvinceCode}  // Badge: Code
                  copyValue={result.stateProvinceCode} // Copy: Code
                  icon={<Map />} 
                  delay={300}
                />

                <ResultCard 
                  label="Postal Code" 
                  value={result.postalCode} 
                  icon={<MapPin />} 
                  delay={350}
                />

                <ResultCard 
                  label="Country" 
                  value={result.country}            // Main: English
                  subValue={result.country_cn}      // Sub: Chinese
                  copyValue={result.country}        // Copy: English
                  icon={<Flag />} 
                  delay={400}
                />

                {result.email && (
                  <div className="md:col-span-2">
                    <ResultCard 
                      label="Email Address" 
                      value={result.email} 
                      icon={<Mail />} 
                      delay={450}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;