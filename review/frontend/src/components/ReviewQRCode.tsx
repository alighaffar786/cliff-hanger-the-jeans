import React, { useState, useRef } from 'react';
import { QRCodeCanvas, QRCodeSVG } from 'qrcode.react';
import { Download, Copy, Printer, Check, QrCode as QrIcon, Sparkles, Camera, Star, Tag, Link2, RefreshCw } from 'lucide-react';

interface ReviewQRCodeProps {
  publicReviewUrl?: string;
}

export const ReviewQRCode: React.FC<ReviewQRCodeProps> = ({ publicReviewUrl }) => {
  const [copied, setCopied] = useState(false);
  const [tagStyle, setTagStyle] = useState<'classic' | 'hangtag' | 'dark'>('classic');
  
  // Custom domain URL state: prioritizes prop -> VITE_FRONTEND_URL -> production domain -> window location
  const defaultDomain =
    publicReviewUrl ||
    import.meta.env.VITE_FRONTEND_URL ||
    'https://reviewscliffhanger.cliffhangerthejeans.com';

  const [customDomain, setCustomDomain] = useState<string>(defaultDomain);

  const cardRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<HTMLDivElement>(null);

  // Compute final QR target URL: guarantees /review route at the end
  const cleanDomain = customDomain.trim().replace(/\/+$/, '');
  const targetUrl = cleanDomain.endsWith('/review') ? cleanDomain : `${cleanDomain}/review`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(targetUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadPNG = () => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current.querySelector('canvas');
    if (!canvas) return;

    const image = canvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.href = image;
    link.download = 'Cliffhanger-The-Jeans-Review-QR.png';
    link.click();
  };

  const handleDownloadSVG = () => {
    if (!svgRef.current) return;
    const svg = svgRef.current.querySelector('svg');
    if (!svg) return;

    const svgData = new XMLSerializer().serializeToString(svg);
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const svgUrl = URL.createObjectURL(svgBlob);

    const downloadLink = document.createElement('a');
    downloadLink.href = svgUrl;
    downloadLink.download = 'Cliffhanger-The-Jeans-Review-QR.svg';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  const handlePrintTag = () => {
    window.print();
  };

  return (
    <div className="space-y-8">
      {/* Top Banner & Mode Switcher */}
      <div className="bg-white border border-slate-200/80 rounded-3xl p-6 sm:p-8 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-brand-green/10 text-brand-green text-xs font-bold rounded-full mb-2">
            <Tag className="w-3.5 h-3.5" /> Official Brand Packaging Tag
          </div>
          <h2 className="text-2xl font-black font-outfit text-slate-900">
            Customer Review QR Code Tag
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-xl">
            Designed to match <strong>Cliffhanger The Jeans</strong> brand identity. Scanning this QR code with any mobile camera immediately opens the customer review page.
          </p>
        </div>

        {/* Style Selector */}
        <div className="flex items-center gap-2 bg-slate-100 p-1.5 rounded-2xl border border-slate-200 self-stretch md:self-auto justify-center">
          <button
            onClick={() => setTagStyle('classic')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              tagStyle === 'classic'
                ? 'bg-white text-brand-green shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Package Insert Card
          </button>
          <button
            onClick={() => setTagStyle('hangtag')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              tagStyle === 'hangtag'
                ? 'bg-white text-brand-green shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Denim Hangtag
          </button>
          <button
            onClick={() => setTagStyle('dark')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all ${
              tagStyle === 'dark'
                ? 'bg-slate-900 text-amber-400 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Luxury Dark Tag
          </button>
        </div>
      </div>

      {/* Main Tag Display & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Live Tag Preview Card */}
        <div className="lg:col-span-7 flex justify-center">
          <div
            ref={cardRef}
            id="printable-tag-area"
            className={`relative transition-all duration-300 w-full max-w-md ${
              tagStyle === 'hangtag'
                ? 'rounded-3xl border-2 border-brand-green p-8 text-center bg-white shadow-xl'
                : tagStyle === 'dark'
                ? 'rounded-3xl border-2 border-amber-400/40 p-8 text-center bg-slate-950 text-white shadow-2xl'
                : 'rounded-3xl border border-slate-300/80 p-8 text-center bg-brand-offwhite shadow-lg'
            }`}
          >
            {/* Hangtag Ribbon Hole */}
            {tagStyle === 'hangtag' && (
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-200 border-4 border-white shadow-inner flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-slate-400" />
              </div>
            )}

            {/* Brand Emblem & Logo Title */}
            <div className="space-y-1 mb-6">
              <div className="w-12 h-12 bg-brand-green text-white font-black font-outfit rounded-2xl flex items-center justify-center text-2xl mx-auto shadow-md">
                C
              </div>
              <h3
                className={`text-2xl font-black font-outfit tracking-tight ${
                  tagStyle === 'dark' ? 'text-white' : 'text-brand-green'
                }`}
              >
                CLIFFHANGER
              </h3>
              <span className="text-[11px] font-bold text-amber-600 uppercase tracking-widest block">
                THE JEANS — PREMIUM DENIM
              </span>
            </div>

            {/* Scannable QR Container */}
            <div className="my-6 inline-block relative p-4 bg-white rounded-2xl border-2 border-slate-200/90 shadow-md">
              <div ref={canvasRef}>
                <QRCodeCanvas
                  value={targetUrl}
                  size={200}
                  level="H"
                  includeMargin={true}
                />
              </div>

              {/* Hidden SVG for download */}
              <div ref={svgRef} className="hidden">
                <QRCodeSVG value={targetUrl} size={300} level="H" includeMargin={true} />
              </div>

              <div className="mt-2 text-[11px] font-bold text-slate-700 flex items-center justify-center gap-1">
                <Camera className="w-3.5 h-3.5 text-brand-green" /> Point Phone Camera Here
              </div>
            </div>

            {/* High-Converting CTA Keywords & Instructions */}
            <div className="space-y-3">
              <div className="inline-flex items-center gap-1 px-3 py-1 bg-amber-400/20 text-amber-600 rounded-full text-xs font-bold">
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                <span>Rate Your Fit & Quality</span>
                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
              </div>

              <h4
                className={`text-lg font-bold font-outfit ${
                  tagStyle === 'dark' ? 'text-slate-100' : 'text-slate-900'
                }`}
              >
                Scan To Share Your Experience!
              </h4>

              <p
                className={`text-xs max-w-xs mx-auto leading-relaxed ${
                  tagStyle === 'dark' ? 'text-slate-400' : 'text-slate-600'
                }`}
              >
                How do your new jeans fit? Scan this QR code with your phone to leave a 1-minute review & help us craft perfect denim.
              </p>

              <div className="pt-2 text-[10px] font-mono text-slate-400 tracking-wider">
                {targetUrl}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Actions & Print Controls */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-slate-200/80 rounded-3xl p-6 shadow-sm space-y-5">
            <h3 className="text-lg font-bold font-outfit text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-brand-green" /> QR Configuration & Actions
            </h3>

            {/* Domain Customizer Input */}
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Target Domain URL
                </label>
                <button
                  type="button"
                  onClick={() => setCustomDomain(defaultDomain)}
                  className="text-[10px] font-bold text-brand-green hover:underline flex items-center gap-0.5"
                >
                  <RefreshCw className="w-3 h-3" /> Reset Default
                </button>
              </div>
              <div className="relative">
                <Link2 className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="url"
                  value={customDomain}
                  onChange={(e) => setCustomDomain(e.target.value)}
                  placeholder="https://reviewscliffhanger.cliffhangerthejeans.com"
                  className="w-full pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs font-mono text-slate-900 focus:outline-none focus:ring-2 focus:ring-brand-green/20"
                />
              </div>
              <span className="text-[10px] text-slate-400 mt-1 block">
                Scanning QR will immediately open: <strong className="text-slate-700">{targetUrl}</strong>
              </span>
            </div>

            {/* Encoded URL Display */}
            <div>
              <label className="block text-xs font-bold text-slate-600 uppercase tracking-wider mb-1.5">
                Encoded QR Target URL
              </label>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-3 flex items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-700 truncate select-all">
                  {targetUrl}
                </span>
                <button
                  onClick={handleCopyLink}
                  className="p-2 bg-white border border-slate-200 hover:bg-slate-100 rounded-lg text-slate-700 text-xs font-semibold flex items-center gap-1 flex-shrink-0 transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4 text-emerald-600" />
                      <span className="text-emerald-600">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Export Buttons */}
            <div className="space-y-3 pt-2">
              <button
                onClick={handlePrintTag}
                className="w-full py-3 px-4 bg-brand-green hover:bg-brand-darkgreen text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Printer className="w-4 h-4" /> Print Tag Insert Card
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleDownloadPNG}
                  className="py-2.5 px-3 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <Download className="w-4 h-4" /> Download PNG
                </button>

                <button
                  onClick={handleDownloadSVG}
                  className="py-2.5 px-3 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 font-bold text-xs rounded-xl shadow-xs transition-all flex items-center justify-center gap-1.5 active:scale-95"
                >
                  <Download className="w-4 h-4 text-slate-500" /> Download SVG
                </button>
              </div>
            </div>
          </div>

          {/* Quick Packaging Tip Card */}
          <div className="bg-amber-50/70 border border-amber-200 rounded-2xl p-5 text-xs text-amber-900 space-y-2">
            <span className="font-bold uppercase tracking-wider flex items-center gap-1 text-amber-800">
              <QrIcon className="w-4 h-4 text-amber-600" /> Instant Camera Scanning
            </span>
            <p className="leading-relaxed text-amber-900/90">
              When any iPhone Camera, Android Camera, or QR app scans this QR tag, it instantly opens <strong>{targetUrl}</strong> directly to the review submission page!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
