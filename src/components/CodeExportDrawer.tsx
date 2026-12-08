import { useEffect, useMemo, useState } from 'react';
import { Check, Copy, Download, RotateCcw, X } from 'lucide-react';
import { DEFAULT_SCHOOL_CONFIG, type SchoolConfig } from '../data/schoolData';
import {
  generateStaticSiteFiles,
  type ExportFileName,
} from '../utils/codeGenerator';

interface CodeExportDrawerProps {
  open: boolean;
  config: SchoolConfig;
  onUpdateConfig: (next: SchoolConfig) => void;
  onClose: () => void;
}

export function CodeExportDrawer({
  open,
  config,
  onUpdateConfig,
  onClose,
}: CodeExportDrawerProps) {
  const [activeTab, setActiveTab] = useState<'code' | 'customize'>('code');
  const [selectedFile, setSelectedFile] = useState<ExportFileName>('index.html');
  const [copiedFile, setCopiedFile] = useState<string | null>(null);
  const [coordError, setCoordError] = useState<string | null>(null);

  const [latInput, setLatInput] = useState(String(config.latitude));
  const [lngInput, setLngInput] = useState(String(config.longitude));

  useEffect(() => {
    setLatInput(String(config.latitude));
    setLngInput(String(config.longitude));
  }, [config.latitude, config.longitude]);

  useEffect(() => {
    if (!open) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  const files = useMemo(() => generateStaticSiteFiles(config), [config]);
  const currentFile = files.find((f) => f.filename === selectedFile) ?? files[0];

  if (!open) {
    return null;
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentFile.content);
      setCopiedFile(currentFile.filename);
      window.setTimeout(() => setCopiedFile(null), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = currentFile.content;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedFile(currentFile.filename);
      window.setTimeout(() => setCopiedFile(null), 2000);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([currentFile.content], {
      type: currentFile.language === 'css' ? 'text/css;charset=utf-8' : 'text/html;charset=utf-8',
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = currentFile.filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleCoordinateChange = (axis: 'lat' | 'lng', raw: string) => {
    if (axis === 'lat') {
      setLatInput(raw);
    } else {
      setLngInput(raw);
    }

    const parsedLat = Number(axis === 'lat' ? raw : latInput);
    const parsedLng = Number(axis === 'lng' ? raw : lngInput);

    if (
      !Number.isFinite(parsedLat) ||
      !Number.isFinite(parsedLng) ||
      parsedLat < -85 ||
      parsedLat > 85 ||
      parsedLng < -180 ||
      parsedLng > 180
    ) {
      setCoordError('Enter valid coordinates: latitude (-85 to 85) and longitude (-180 to 180).');
      return;
    }

    setCoordError(null);
    onUpdateConfig({
      ...config,
      latitude: parsedLat,
      longitude: parsedLng,
    });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#17161F]/55 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        className="flex h-full w-full max-w-[780px] flex-col border-l border-[#E5DDD0] bg-[#FAF7F2] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="dhaka-ribbon" aria-hidden="true" />

        {/* Drawer Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E5DDD0] bg-white px-6 py-4">
          <div>
            <h2
              id="export-drawer-title"
              className="font-serif text-[21px] font-medium text-[#1E1B5E]"
            >
              Standalone Static HTML &amp; CSS
            </h2>
            <p className="text-[13px] text-[#524E59]">
              Pure semantic HTML5 &amp; vanilla CSS for {config.name} — zero build tools required.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close code export drawer"
            onClick={onClose}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[5px] border border-[#E5DDD0] bg-white text-[#17161F] hover:border-[#B91C1C] hover:text-[#B91C1C] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Mode Switch */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E5DDD0] bg-white px-6 py-2.5">
          <div role="tablist" aria-label="Export views" className="flex items-center gap-1">
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'code'}
              onClick={() => setActiveTab('code')}
              className={`min-h-[36px] rounded-[4px] px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'code'
                  ? 'bg-[#B91C1C] text-white'
                  : 'text-[#524E59] hover:bg-[#FAF7F2] hover:text-[#17161F]'
              }`}
            >
              HTML &amp; CSS Files ({files.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'customize'}
              onClick={() => setActiveTab('customize')}
              className={`min-h-[36px] rounded-[4px] px-3.5 py-1.5 text-[13px] font-medium whitespace-nowrap transition-colors cursor-pointer ${
                activeTab === 'customize'
                  ? 'bg-[#B91C1C] text-white'
                  : 'text-[#524E59] hover:bg-[#FAF7F2] hover:text-[#17161F]'
              }`}
            >
              Customize School Info
            </button>
          </div>

          {activeTab === 'code' && (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] border border-[#E5DDD0] bg-white px-3 py-1.5 text-[13px] font-medium text-[#17161F] whitespace-nowrap hover:border-[#1E1B5E] transition-colors cursor-pointer"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download</span>
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] bg-[#1E1B5E] px-3.5 py-1.5 text-[13px] font-semibold text-white whitespace-nowrap hover:bg-[#B91C1C] transition-colors cursor-pointer"
              >
                {copiedFile === currentFile.filename ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy File</span>
                  </>
                )}
              </button>
            </div>
          )}
        </div>

        {/* Drawer Body */}
        {activeTab === 'code' ? (
          <div className="flex min-h-0 flex-1 flex-col">
            {/* File Selector Tabs */}
            <div className="flex flex-wrap gap-1 border-b border-[#E5DDD0] bg-[#FAF7F2] px-6 py-2.5">
              {files.map((file) => {
                const isSelected = file.filename === currentFile.filename;
                return (
                  <button
                    key={file.filename}
                    type="button"
                    onClick={() => setSelectedFile(file.filename)}
                    className={`min-h-[34px] rounded-[4px] px-3 py-1 font-mono text-[12px] whitespace-nowrap transition-colors cursor-pointer ${
                      isSelected
                        ? 'border border-[#B91C1C] bg-white font-medium text-[#B91C1C]'
                        : 'border border-transparent text-[#524E59] hover:bg-white hover:text-[#17161F]'
                    }`}
                  >
                    {file.filename}
                  </button>
                );
              })}
            </div>

            <div className="border-b border-[#E5DDD0] bg-white px-6 py-2.5 text-[13px] text-[#524E59]">
              {currentFile.description}
            </div>

            <div className="min-h-0 flex-1 overflow-auto bg-[#17161F] p-6">
              <pre
                data-testid="exported-code-block"
                className="font-mono text-[12.5px] leading-[1.6] text-[#EFECE6] whitespace-pre"
              >
                <code>{currentFile.content}</code>
              </pre>
            </div>
          </div>
        ) : (
          <div className="min-h-0 flex-1 overflow-y-auto p-6">
            <div className="flex items-center justify-between gap-4 pb-5 border-b border-[#E5DDD0]">
              <p className="text-[14px] text-[#524E59]">
                Changes update both the live site preview and all {files.length} generated HTML/CSS
                files.
              </p>
              <button
                type="button"
                onClick={() => {
                  setCoordError(null);
                  onUpdateConfig(DEFAULT_SCHOOL_CONFIG);
                }}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-[4px] border border-[#E5DDD0] bg-white px-3 py-1.5 text-[13px] font-medium text-[#17161F] whitespace-nowrap hover:border-[#1E1B5E] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Defaults</span>
              </button>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <label className="block sm:col-span-2">
                <span className="block text-[13px] font-medium text-[#17161F]">School Name</span>
                <input
                  type="text"
                  value={config.name}
                  onChange={(e) => onUpdateConfig({ ...config, name: e.target.value })}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 text-[14px] text-[#17161F]"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="block text-[13px] font-medium text-[#17161F]">
                  Nepali Name (Devanagari)
                </span>
                <input
                  type="text"
                  value={config.nepaliName}
                  onChange={(e) => onUpdateConfig({ ...config, nepaliName: e.target.value })}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 font-devanagari text-[14px] text-[#17161F]"
                />
              </label>

              <label className="block">
                <span className="block text-[13px] font-medium text-[#17161F]">Grades Span</span>
                <input
                  type="text"
                  value={config.gradesSpan}
                  onChange={(e) => onUpdateConfig({ ...config, gradesSpan: e.target.value })}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 text-[14px] text-[#17161F]"
                />
              </label>

              <label className="block">
                <span className="block text-[13px] font-medium text-[#17161F]">
                  Academic Session (B.S.)
                </span>
                <input
                  type="text"
                  value={config.academicSessionBS}
                  onChange={(e) => onUpdateConfig({ ...config, academicSessionBS: e.target.value })}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 text-[14px] text-[#17161F]"
                />
              </label>

              <label className="block sm:col-span-2">
                <span className="block text-[13px] font-medium text-[#17161F]">
                  Short Motto / Statement
                </span>
                <textarea
                  rows={2}
                  value={config.motto}
                  onChange={(e) => onUpdateConfig({ ...config, motto: e.target.value })}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 text-[14px] text-[#17161F]"
                />
              </label>

              <label className="block">
                <span className="block text-[13px] font-medium text-[#17161F]">
                  Municipality / Address
                </span>
                <input
                  type="text"
                  value={config.streetAddress}
                  onChange={(e) => onUpdateConfig({ ...config, streetAddress: e.target.value })}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 text-[14px] text-[#17161F]"
                />
              </label>

              <label className="block">
                <span className="block text-[13px] font-medium text-[#17161F]">
                  Province / Country
                </span>
                <input
                  type="text"
                  value={config.cityRegion}
                  onChange={(e) => onUpdateConfig({ ...config, cityRegion: e.target.value })}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 text-[14px] text-[#17161F]"
                />
              </label>

              <label className="block">
                <span className="block text-[13px] font-medium text-[#17161F]">Telephone</span>
                <input
                  type="text"
                  value={config.phone}
                  onChange={(e) => onUpdateConfig({ ...config, phone: e.target.value })}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 font-mono text-[13px] text-[#17161F]"
                />
              </label>

              <label className="block">
                <span className="block text-[13px] font-medium text-[#17161F]">Office Email</span>
                <input
                  type="email"
                  value={config.email}
                  onChange={(e) => onUpdateConfig({ ...config, email: e.target.value })}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 text-[14px] text-[#17161F]"
                />
              </label>

              <label className="block">
                <span className="block text-[13px] font-medium text-[#17161F]">
                  Map Latitude
                </span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={latInput}
                  onChange={(e) => handleCoordinateChange('lat', e.target.value)}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 font-mono text-[13px] text-[#17161F]"
                />
              </label>

              <label className="block">
                <span className="block text-[13px] font-medium text-[#17161F]">
                  Map Longitude
                </span>
                <input
                  type="text"
                  inputMode="decimal"
                  value={lngInput}
                  onChange={(e) => handleCoordinateChange('lng', e.target.value)}
                  className="mt-1.5 w-full rounded-[4px] border border-[#E5DDD0] bg-white px-3.5 py-2.5 font-mono text-[13px] text-[#17161F]"
                />
              </label>

              {coordError && (
                <p role="alert" className="text-[13px] text-[#B91C1C] sm:col-span-2">
                  {coordError}
                </p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
