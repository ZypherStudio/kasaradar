"use client";

import React, { useState, useMemo } from "react";
import {
  BUILDER_CPUS,
  BUILDER_GPUS,
  BUILDER_MOTHERBOARDS,
  BUILDER_RAMS,
  BUILDER_SSDS,
  BUILDER_CASES,
  BUILDER_COOLERS,
  BUILDER_PRESETS,
  BuilderPreset
} from "@/lib/pcBuilderCatalog";
import { PrebuiltSystem } from "@/lib/types";
import { formatTL } from "@/lib/calculator";
import {
  buildWhatsAppShareUrl,
  buildFacebookShareUrl,
  buildTelegramShareUrl,
  SITE_URL
} from "@/lib/community";
import {
  X,
  Wrench,
  Cpu,
  Tv,
  CircuitBoard,
  MemoryStick,
  HardDrive,
  Box,
  Fan,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  Copy,
  Check,
  Share2,
  Send,
  RotateCcw,
  Sparkles,
  Zap,
  ArrowUpRight
} from "lucide-react";

interface PcBuilderModalProps {
  isOpen: boolean;
  onClose: () => void;
  systems: PrebuiltSystem[];
  onSelectSystemDetail: (system: PrebuiltSystem) => void;
}

export const PcBuilderModal: React.FC<PcBuilderModalProps> = ({
  isOpen,
  onClose,
  systems,
  onSelectSystemDetail
}) => {
  const [onlyCompatible, setOnlyCompatible] = useState<boolean>(true);
  const [cpuId, setCpuId] = useState<string>("cpu-r5-5600");
  const [gpuId, setGpuId] = useState<string>("gpu-rtx-4060");
  const [mbId, setMbId] = useState<string>("mb-gigabyte-a520m");
  const [ramId, setRamId] = useState<string>("ram-gskill-16-d4");
  const [ssdId, setSsdId] = useState<string>("ssd-kioxia-g3-1tb");
  const [caseId, setCaseId] = useState<string>("case-vento-650w");
  const [coolerId, setCoolerId] = useState<string>("cool-thermalright-120");
  const [copiedSummary, setCopiedSummary] = useState<boolean>(false);

  const selectedCpu = useMemo(
    () => BUILDER_CPUS.find((c) => c.id === cpuId) || BUILDER_CPUS[0],
    [cpuId]
  );

  const availableMotherboards = useMemo(() => {
    if (!onlyCompatible) return BUILDER_MOTHERBOARDS;
    return BUILDER_MOTHERBOARDS.filter((m) => m.socket === selectedCpu.socket);
  }, [onlyCompatible, selectedCpu]);

  const selectedMb = useMemo(() => {
    const exact = BUILDER_MOTHERBOARDS.find((m) => m.id === mbId);
    if (onlyCompatible && exact && exact.socket !== selectedCpu.socket) {
      return availableMotherboards[0] || BUILDER_MOTHERBOARDS[0];
    }
    return exact || availableMotherboards[0] || BUILDER_MOTHERBOARDS[0];
  }, [mbId, onlyCompatible, selectedCpu, availableMotherboards]);

  const availableRams = useMemo(() => {
    if (!onlyCompatible) return BUILDER_RAMS;
    return BUILDER_RAMS.filter((r) => r.ramType === selectedMb.ramType);
  }, [onlyCompatible, selectedMb]);

  const selectedRam = useMemo(() => {
    const exact = BUILDER_RAMS.find((r) => r.id === ramId);
    if (onlyCompatible && exact && exact.ramType !== selectedMb.ramType) {
      return availableRams[0] || BUILDER_RAMS[0];
    }
    return exact || availableRams[0] || BUILDER_RAMS[0];
  }, [ramId, onlyCompatible, selectedMb, availableRams]);

  const selectedGpu = useMemo(
    () => BUILDER_GPUS.find((g) => g.id === gpuId) || BUILDER_GPUS[0],
    [gpuId]
  );
  const selectedSsd = useMemo(
    () => BUILDER_SSDS.find((s) => s.id === ssdId) || BUILDER_SSDS[0],
    [ssdId]
  );
  const selectedCase = useMemo(
    () => BUILDER_CASES.find((c) => c.id === caseId) || BUILDER_CASES[0],
    [caseId]
  );
  const selectedCooler = useMemo(
    () => BUILDER_COOLERS.find((c) => c.id === coolerId) || BUILDER_COOLERS[0],
    [coolerId]
  );

  const summary = useMemo(() => {
    const totalPrice =
      selectedCpu.price +
      selectedGpu.price +
      selectedMb.price +
      selectedRam.price +
      selectedSsd.price +
      selectedCase.price +
      selectedCooler.price;

    const estimatedTdp = selectedCpu.tdpWatts + selectedGpu.tdpWatts + 65;
    const issues: string[] = [];

    if (selectedCpu.socket !== selectedMb.socket) {
      issues.push(
        `Soket Uyumsuzluğu: ${selectedCpu.socket} işlemci, ${selectedMb.socket} anakarta takılamaz.`
      );
    }
    if (selectedMb.ramType !== selectedRam.ramType) {
      issues.push(
        `RAM Uyumsuzluğu: ${selectedMb.ramType} anakarta ${selectedRam.ramType} bellek takılamaz.`
      );
    }
    if (!selectedCpu.supportedRam.includes(selectedRam.ramType)) {
      issues.push(
        `İşlemci Bellek Uyumsuzluğu: Seçilen işlemci ${selectedRam.ramType} desteklemiyor.`
      );
    }
    if (selectedCase.wattage < estimatedTdp + 100) {
      issues.push(
        `Güç Kaynağı Sınırda: Sistem yükte ~${estimatedTdp}W çeker, en az ${estimatedTdp + 120}W PSU önerilir.`
      );
    }

    const customPower = selectedGpu.tier * 0.65 + selectedCpu.tier * 0.35;

    // Best prebuilt alternative near or below custom build cost with equal/higher performance
    const betterPrebuilt = [...systems]
      .filter((sys) => {
        const sysPower = sys.gpuTier * 0.65 + sys.cpuTier * 0.35;
        return sys.price <= totalPrice + 2500 && sysPower >= customPower - 2;
      })
      .sort((a, b) => b.fpScore - a.fpScore)[0];

    const cs2Fps = Math.round(selectedGpu.tier * 2.4 + selectedCpu.tier * 1.9);

    return {
      totalPrice,
      estimatedTdp,
      issues,
      isCompatible: issues.length === 0,
      betterPrebuilt,
      cs2Fps
    };
  }, [
    selectedCpu,
    selectedGpu,
    selectedMb,
    selectedRam,
    selectedSsd,
    selectedCase,
    selectedCooler,
    systems
  ]);

  if (!isOpen) return null;

  const handleCpuChange = (nextCpuId: string) => {
    setCpuId(nextCpuId);
    if (onlyCompatible) {
      const nextCpu = BUILDER_CPUS.find((c) => c.id === nextCpuId);
      if (nextCpu) {
        const compatMb = BUILDER_MOTHERBOARDS.find((m) => m.socket === nextCpu.socket);
        if (compatMb && selectedMb.socket !== nextCpu.socket) {
          setMbId(compatMb.id);
          const compatRam = BUILDER_RAMS.find((r) => r.ramType === compatMb.ramType);
          if (compatRam) setRamId(compatRam.id);
        }
      }
    }
  };

  const handleMbChange = (nextMbId: string) => {
    setMbId(nextMbId);
    if (onlyCompatible) {
      const nextMb = BUILDER_MOTHERBOARDS.find((m) => m.id === nextMbId);
      if (nextMb && selectedRam.ramType !== nextMb.ramType) {
        const compatRam = BUILDER_RAMS.find((r) => r.ramType === nextMb.ramType);
        if (compatRam) setRamId(compatRam.id);
      }
    }
  };

  const applyPreset = (p: BuilderPreset) => {
    setCpuId(p.cpuId);
    setGpuId(p.gpuId);
    setMbId(p.mbId);
    setRamId(p.ramId);
    setSsdId(p.ssdId);
    setCaseId(p.caseId);
    setCoolerId(p.coolerId);
  };

  const shareText = `🛠️ KasaRadar PC Kur Listem (Toplam: ${formatTL(summary.totalPrice)})\n• CPU: ${selectedCpu.name} (${formatTL(selectedCpu.price)})\n• GPU: ${selectedGpu.name} (${formatTL(selectedGpu.price)})\n• Anakart: ${selectedMb.name} (${formatTL(selectedMb.price)})\n• RAM: ${selectedRam.name} (${formatTL(selectedRam.price)})\n• SSD: ${selectedSsd.name} (${formatTL(selectedSsd.price)})\n• Kasa/PSU: ${selectedCase.name} (${formatTL(selectedCase.price)})\n• Soğutma: ${selectedCooler.name} (${formatTL(selectedCooler.price)})\n\n🎮 Tahmini CS2: ~${summary.cs2Fps} FPS • Uyumluluk: ${summary.isCompatible ? "✅ Tam Uyumlu" : "⚠️ Kontrol Et"}\n👉 Sen de topla & hazır kasalarla kıyasla: ${SITE_URL}/#pc-kur`;

  const handleCopySummary = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(shareText);
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 3000);
    }
  };

  const rows = [
    {
      badge: "CPU",
      label: "İşlemci",
      icon: <Cpu className="w-4 h-4 text-cyan-400" />,
      value: selectedCpu.id,
      onChange: handleCpuChange,
      options: BUILDER_CPUS.map((c) => ({
        id: c.id,
        text: `${c.name} — ${formatTL(c.price)} (${c.socket})`
      })),
      meta: `${selectedCpu.store} • ${selectedCpu.storeCount} mağaza • Soket ${selectedCpu.socket}`,
      price: selectedCpu.price,
      buyUrl: selectedCpu.buyUrl
    },
    {
      badge: "GPU",
      label: "Ekran Kartı",
      icon: <Tv className="w-4 h-4 text-emerald-400" />,
      value: selectedGpu.id,
      onChange: setGpuId,
      options: BUILDER_GPUS.map((g) => ({
        id: g.id,
        text: `${g.name} — ${formatTL(g.price)}`
      })),
      meta: `${selectedGpu.store} • ${selectedGpu.storeCount} mağaza • ${selectedGpu.vramGb}GB VRAM`,
      price: selectedGpu.price,
      buyUrl: selectedGpu.buyUrl
    },
    {
      badge: "MB",
      label: "Anakart",
      icon: <CircuitBoard className="w-4 h-4 text-amber-400" />,
      value: selectedMb.id,
      onChange: handleMbChange,
      options: availableMotherboards.map((m) => ({
        id: m.id,
        text: `${m.name} — ${formatTL(m.price)}`
      })),
      meta: `${selectedMb.store} • ${selectedMb.storeCount} mağaza • ${selectedMb.socket} / ${selectedMb.ramType}`,
      price: selectedMb.price,
      buyUrl: selectedMb.buyUrl
    },
    {
      badge: "RAM",
      label: "Bellek (RAM)",
      icon: <MemoryStick className="w-4 h-4 text-purple-400" />,
      value: selectedRam.id,
      onChange: setRamId,
      options: availableRams.map((r) => ({
        id: r.id,
        text: `${r.name} — ${formatTL(r.price)}`
      })),
      meta: `${selectedRam.store} • ${selectedRam.storeCount} mağaza • ${selectedRam.speed}`,
      price: selectedRam.price,
      buyUrl: selectedRam.buyUrl
    },
    {
      badge: "SSD",
      label: "Depolama (NVMe SSD)",
      icon: <HardDrive className="w-4 h-4 text-sky-400" />,
      value: selectedSsd.id,
      onChange: setSsdId,
      options: BUILDER_SSDS.map((s) => ({
        id: s.id,
        text: `${s.name} — ${formatTL(s.price)}`
      })),
      meta: `${selectedSsd.store} • ${selectedSsd.storeCount} mağaza • ${selectedSsd.speed}`,
      price: selectedSsd.price,
      buyUrl: selectedSsd.buyUrl
    },
    {
      badge: "KASA",
      label: "Kasa & Güç Kaynağı",
      icon: <Box className="w-4 h-4 text-orange-400" />,
      value: selectedCase.id,
      onChange: setCaseId,
      options: BUILDER_CASES.map((c) => ({
        id: c.id,
        text: `${c.name} — ${formatTL(c.price)}`
      })),
      meta: `${selectedCase.store} • ${selectedCase.storeCount} mağaza • ${selectedCase.wattage}W Dahili PSU`,
      price: selectedCase.price,
      buyUrl: selectedCase.buyUrl
    },
    {
      badge: "COOL",
      label: "İşlemci Soğutma",
      icon: <Fan className="w-4 h-4 text-rose-400" />,
      value: selectedCooler.id,
      onChange: setCoolerId,
      options: BUILDER_COOLERS.map((c) => ({
        id: c.id,
        text: `${c.name} — ${formatTL(c.price)}`
      })),
      meta: `${selectedCooler.store} • ${selectedCooler.storeCount} mağaza • ${selectedCooler.type}`,
      price: selectedCooler.price,
      buyUrl: selectedCooler.buyUrl
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-6xl bg-neutral-900 border border-neutral-700 rounded-3xl p-5 sm:p-7 shadow-2xl space-y-5 overflow-y-auto max-h-[93vh]">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-400 text-neutral-950 shadow-lg shadow-emerald-500/20">
              <Wrench className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h2 className="text-lg sm:text-xl font-black text-white">
                  Sıfırdan PC Toplama Aracı (PC Kur)
                </h2>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 font-black">
                  En Ucuz Parça &amp; Uyum Kontrolü
                </span>
              </div>
              <p className="text-xs text-neutral-400">
                7 parçayı tek tek seç, soket/RAM uyumunu otomatik kontrol et ve toplam maliyeti hazır kasalarla kıyasla.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-auto">
            {/* Compatible Toggle */}
            <button
              onClick={() => setOnlyCompatible((prev) => !prev)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                onlyCompatible
                  ? "bg-emerald-500/20 border-emerald-500/50 text-emerald-300"
                  : "bg-neutral-800 border-neutral-700 text-neutral-400"
              }`}
              title="İşlemci soketine ve RAM tipine uymayan parçaları otomatik gizle"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Sadece Uyumlu: {onlyCompatible ? "AÇIK" : "KAPALI"}</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white transition-all cursor-pointer"
              aria-label="Kapat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Presets Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-neutral-950/80 border border-neutral-800">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-bold text-neutral-400">Hazır Şablonlar:</span>
            {BUILDER_PRESETS.map((p) => (
              <button
                key={p.id}
                onClick={() => applyPreset(p)}
                className="px-3 py-1.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-emerald-500/40 text-xs font-bold text-neutral-200 hover:text-emerald-300 transition-all cursor-pointer"
              >
                {p.label}
              </button>
            ))}
          </div>

          <button
            onClick={() => applyPreset(BUILDER_PRESETS[1])}
            className="px-2.5 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-300 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Sıfırla</span>
          </button>
        </div>

        {/* Main 2-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left 7 Parts Picker */}
          <div className="lg:col-span-7 space-y-2.5">
            {rows.map((row) => (
              <div
                key={row.badge}
                className="p-3.5 rounded-2xl bg-neutral-950/90 border border-neutral-800 hover:border-neutral-700 transition-all space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded-md bg-neutral-900 border border-neutral-800 text-[10px] font-black text-neutral-300 tracking-wider">
                      {row.badge}
                    </span>
                    {row.icon}
                    <span className="text-xs font-bold text-white">{row.label}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="text-sm font-black text-emerald-400">
                      {formatTL(row.price)}
                    </span>
                    <a
                      href={row.buyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-[10px] font-bold flex items-center gap-1 transition-all"
                      title="Mağazada en ucuz ilanı gör"
                    >
                      <span>En Ucuz</span>
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>

                <select
                  value={row.value}
                  onChange={(e) => row.onChange(e.target.value)}
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-emerald-500"
                >
                  {row.options.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.text}
                    </option>
                  ))}
                </select>

                <div className="text-[11px] text-neutral-400">{row.meta}</div>
              </div>
            ))}
          </div>

          {/* Right Summary & Prebuilt Comparison */}
          <div className="lg:col-span-5 space-y-4">
            {/* Live Summary Card */}
            <div className="p-5 rounded-3xl bg-gradient-to-b from-neutral-950 via-neutral-900 to-neutral-950 border border-emerald-500/35 space-y-4 shadow-xl">
              <div className="flex items-center justify-between pb-3 border-b border-neutral-800">
                <div>
                  <span className="text-xs font-black text-white uppercase tracking-wider">
                    Özet • 7 Parça
                  </span>
                  <div className="text-[11px] text-neutral-400 mt-0.5">
                    En ucuz mağaza fiyatları baz alınmıştır
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-full border text-[11px] font-black flex items-center gap-1 ${
                    summary.isCompatible
                      ? "bg-emerald-500/15 border-emerald-500/40 text-emerald-300"
                      : "bg-rose-500/15 border-rose-500/40 text-rose-300"
                  }`}
                >
                  {summary.isCompatible ? (
                    <>
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Tam Uyumlu</span>
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>{summary.issues.length} Uyarı</span>
                    </>
                  )}
                </span>
              </div>

              {/* Compact List */}
              <div className="space-y-2 text-xs">
                {[
                  { tag: "CPU", name: selectedCpu.name, price: selectedCpu.price },
                  { tag: "GPU", name: selectedGpu.name, price: selectedGpu.price },
                  { tag: "MB", name: selectedMb.name, price: selectedMb.price },
                  { tag: "RAM", name: selectedRam.name, price: selectedRam.price },
                  { tag: "SSD", name: selectedSsd.name, price: selectedSsd.price },
                  { tag: "KASA", name: selectedCase.name, price: selectedCase.price },
                  { tag: "COOL", name: selectedCooler.name, price: selectedCooler.price }
                ].map((item) => (
                  <div
                    key={item.tag}
                    className="flex items-center justify-between gap-2 pb-1.5 border-b border-neutral-800/60"
                  >
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[10px] font-bold text-neutral-500 w-9 shrink-0">
                        {item.tag}
                      </span>
                      <span className="text-neutral-200 truncate">{item.name}</span>
                    </div>
                    <span className="font-bold text-emerald-400 shrink-0">
                      {formatTL(item.price)}
                    </span>
                  </div>
                ))}
              </div>

              {/* Compatibility Warnings if any */}
              {summary.issues.length > 0 && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-1 text-[11px] text-rose-300">
                  {summary.issues.map((err, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                      <span>{err}</span>
                    </div>
                  ))}
                </div>
              )}

              {/* Power & FPS quick pills */}
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800">
                  <div className="text-[10px] text-neutral-500">Tahmini Yük / PSU</div>
                  <div className="font-bold text-amber-300">
                    ~{summary.estimatedTdp}W / {selectedCase.wattage}W
                  </div>
                </div>
                <div className="p-2.5 rounded-xl bg-neutral-950 border border-neutral-800">
                  <div className="text-[10px] text-neutral-500">Tahmini CS2</div>
                  <div className="font-bold text-cyan-300">~{summary.cs2Fps} FPS</div>
                </div>
              </div>

              {/* Big Total */}
              <div className="flex items-baseline justify-between pt-2">
                <span className="text-sm font-bold text-neutral-400">Toplam Maliyet</span>
                <span className="text-3xl font-black text-emerald-400 tracking-tight">
                  {formatTL(summary.totalPrice)}
                </span>
              </div>

              {/* Share Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={handleCopySummary}
                  className="py-2.5 px-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-neutral-950 font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-lg shadow-emerald-500/20"
                >
                  {copiedSummary ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSummary ? "Liste Kopyalandı!" : "Listeyi Paylaş"}</span>
                </button>

                <a
                  href={buildWhatsAppShareUrl(shareText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-emerald-300 border border-emerald-500/30 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>WhatsApp&apos;ta Sor</span>
                </a>

                <a
                  href={buildTelegramShareUrl(SITE_URL, shareText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-500/30 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Telegram</span>
                </a>

                <a
                  href={buildFacebookShareUrl(SITE_URL, shareText)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2 px-3 rounded-xl bg-blue-500/15 hover:bg-blue-500/25 text-blue-300 border border-blue-500/30 font-bold text-xs flex items-center justify-center gap-1.5 transition-all"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
              </div>
            </div>

            {/* KasaRadar Smart Prebuilt Comparison Box */}
            {summary.betterPrebuilt && (
              <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-950/40 via-neutral-900 to-emerald-950/30 border border-amber-500/40 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-amber-400" />
                    <span>KasaRadar F/P Uyarısı: Hazır Kasa Daha Kârlı Olabilir!</span>
                  </span>
                </div>
                <p className="text-xs text-neutral-300 leading-relaxed">
                  Seçtiğin toplama <strong>{formatTL(summary.totalPrice)}</strong> tutuyor; buna karşın{" "}
                  <strong className="text-white">{summary.betterPrebuilt.seller}</strong> mağazasındaki{" "}
                  <strong className="text-emerald-300">{summary.betterPrebuilt.title}</strong> ({summary.betterPrebuilt.gpu}){" "}
                  <strong>{formatTL(summary.betterPrebuilt.price)}</strong>!
                </p>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      onClose();
                      onSelectSystemDetail(summary.betterPrebuilt);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-neutral-950 font-black text-xs flex items-center gap-1 transition-all cursor-pointer"
                  >
                    <span>Hazır Kasayı İncele</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                  <a
                    href={summary.betterPrebuilt.directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-bold flex items-center gap-1"
                  >
                    <span>Mağazaya Git</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
