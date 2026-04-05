
import React, { useState, useMemo, useRef } from 'react';
import { University, StudyProgram, Scholarship, TrackGuidanceData, CareerVisibility, UserRole } from '../types';
import { ICONS } from '../constants';
import * as XLSX from 'xlsx';

interface CareerGuideProps {
  universities: University[];
  setUniversities: React.Dispatch<React.SetStateAction<University[]>>;
  studyPrograms: StudyProgram[];
  setStudyPrograms: React.Dispatch<React.SetStateAction<StudyProgram[]>>;
  scholarships: Scholarship[];
  setScholarships: React.Dispatch<React.SetStateAction<Scholarship[]>>;
  trackGuidance: TrackGuidanceData;
  setTrackGuidance: React.Dispatch<React.SetStateAction<TrackGuidanceData>>;
  careerVisibility: CareerVisibility;
  setCareerVisibility: React.Dispatch<React.SetStateAction<CareerVisibility>>;
  notify: (msg: string, type?: 'success' | 'error' | 'info') => void;
  userRole?: UserRole;
}

const CareerGuide: React.FC<CareerGuideProps> = ({
  universities, setUniversities,
  studyPrograms, setStudyPrograms,
  scholarships, setScholarships,
  trackGuidance, setTrackGuidance,
  careerVisibility, setCareerVisibility,
  notify, userRole
}) => {
  const [activeTab, setActiveTab] = useState('Panduan');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProvince, setSelectedProvince] = useState('');
  const [viewingUni, setViewingUni] = useState<University | null>(null);
  const [editingUni, setEditingUni] = useState<University | null>(null);
  const [showImportFormat, setShowImportFormat] = useState(false);
  const [showProdiImportFormat, setShowProdiImportFormat] = useState(false);
  const [showKedinasanImportFormat, setShowKedinasanImportFormat] = useState(false);
  const [showAddScholarship, setShowAddScholarship] = useState(false);
  const [newScholarship, setNewScholarship] = useState<Partial<Scholarship>>({});
  const [editingScholarship, setEditingScholarship] = useState<Scholarship | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const fileInputProdiRef = useRef<HTMLInputElement>(null);
  const fileInputKedinasanRef = useRef<HTMLInputElement>(null);

  // Logika Admin (super_admin = Super Konselor)
  const canManage = userRole === 'super_admin';

  // Filter
  const uniqueProvinces = useMemo(() => {
    let relevant = universities;
    if (activeTab === 'Kedinasan') {
      relevant = relevant.filter(u => u.status_pt === 'Kedinasan');
    } else if (activeTab === 'PT') {
      relevant = relevant.filter(u => u.status_pt !== 'Kedinasan');
    } else {
      return [];
    }
    const provinces = relevant.map(u => u.provinsi).filter(Boolean);
    return Array.from(new Set(provinces)).sort();
  }, [universities, activeTab]);

  const filteredUniversities = useMemo(() => {
    let filtered = universities;

    if (activeTab === 'Kedinasan') {
      filtered = filtered.filter(u => u.status_pt === 'Kedinasan');
    } else if (activeTab === 'PT') {
      filtered = filtered.filter(u => u.status_pt !== 'Kedinasan');
    }

    if (selectedProvince) {
      filtered = filtered.filter(u => u.provinsi === selectedProvince);
    }

    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      filtered = filtered.filter(u => u.nama_pt.toLowerCase().includes(lower) || u.kota.toLowerCase().includes(lower));
    }

    return filtered;
  }, [universities, activeTab, searchTerm, selectedProvince]);

  const filteredPrograms = useMemo(() => {
    if (activeTab !== 'Rasio') return [];
    let filtered = studyPrograms;
    if (searchTerm) {
      const lower = searchTerm.toLowerCase();
      filtered = filtered.filter(p =>
        p.nama_prodi.toLowerCase().includes(lower) ||
        p.pt_name.toLowerCase().includes(lower) ||
        p.kode_prodi.includes(lower)
      );
    }
    return filtered;
  }, [studyPrograms, activeTab, searchTerm]);

  // Penanganan (Handlers)
  const handleOpenEditPT = (e: React.MouseEvent, uni: University) => {
    e.stopPropagation();
    setEditingUni({ ...uni });
  };

  const handleSaveEditPT = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingUni) return;

    setUniversities(prev => prev.map(u => u.id === editingUni.id ? editingUni : u));
    setEditingUni(null);
    notify("Data kampus berhasil diperbarui.", "success");
  };

  const handleDeletePT = (e: React.MouseEvent, id: string, name: string) => {
    e.stopPropagation();
    if (confirm(`Hapus ${name}?`)) {
      setUniversities(prev => prev.filter(u => u.id !== id));
      notify(`${name} dihapus.`);
    }
  };

  const getAccColor = (acc: string) => {
    if (acc === 'Unggul' || acc === 'A') return 'emerald';
    if (acc === 'Baik Sekali' || acc === 'B') return 'blue';
    return 'slate';
  };

  const handleOpenWebsite = (uni: University) => {
    if (uni.website) window.open(uni.website.startsWith('http') ? uni.website : `https://${uni.website}`, '_blank');
  };

  const handleImportUniversities = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        const validStatusPT = ['Negeri', 'Swasta', 'Kedinasan'];
        const validAccreditation = ['Unggul', 'A', 'Baik Sekali', 'B', 'Baik', 'C'];

        const newUnis: University[] = data.map((row, index) => {
          const rawStatus = row.status_pt || row['Status PT'] || 'Negeri';
          const rawAcc = row.akreditasi || row['Akreditasi'] || 'B';

          return {
            id: `uni-imp-${Date.now()}-${index}`,
            kode_pt: String(row.kode_pt || row['Kode PT'] || ''),
            nama_pt: (() => {
              const name = String(row.nama_pt || row['Nama PT'] || '');
              const status = (validStatusPT.includes(rawStatus) ? rawStatus : 'Negeri');
              if (status === 'Negeri' && !name.includes('(Negeri)')) return `${name} (Negeri)`;
              if (status === 'Swasta' && !name.includes('(Swasta)')) return `${name} (Swasta)`;
              if (status === 'Kedinasan' && !name.includes('(Kedinasan)')) return `${name} (Kedinasan)`;
              return name;
            })(),
            status_pt: (validStatusPT.includes(rawStatus) ? rawStatus : 'Negeri') as any,
            provinsi: String(row.provinsi || row['Provinsi'] || ''),
            kota: String(row.kota || row['Kota'] || ''),
            akreditasi: validAccreditation.includes(rawAcc) ? rawAcc : 'B',
            website: String(row.website || row['Website'] || ''),
            pddikti_url: String(row.pddikti_url || row['PDDIKTI URL'] || ''),
            logo: String(row.logo || row['Logo'] || ''),
            description: String(row.description || row['Deskripsi'] || '')
          };
        }).filter(u => u.nama_pt);

        if (newUnis.length === 0) {
          notify("Tidak ada data kampus yang valid ditemukan.", "error");
          return;
        }

        setUniversities(prev => {
          // Hindari duplikasi berdasarkan nama
          const existingNames = new Set(prev.map(u => u.nama_pt.toLowerCase()));
          const uniqueNew = newUnis.filter(u => !existingNames.has(u.nama_pt.toLowerCase()));
          return [...prev, ...uniqueNew];
        });

        notify(`Berhasil mengimpor ${newUnis.length} data kampus.`, "success");
      } catch (err) {
        console.error(err);
        notify("Gagal membaca file Excel.", "error");
      }
    };
    reader.readAsBinaryString(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleExportUniversities = () => {
    try {
      const exportData = universities.filter(u => u.status_pt !== 'Kedinasan').map(u => ({
        'Kode PT': u.kode_pt,
        'Nama PT': u.nama_pt,
        'Status PT': u.status_pt,
        'Provinsi': u.provinsi,
        'Kota': u.kota,
        'Akreditasi': u.akreditasi,
        'Website': u.website,
        'PDDIKTI URL': u.pddikti_url,
        'Logo': u.logo,
        'Deskripsi': u.description
      }));

      const ws = XLSX.utils.json_to_sheet(exportData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Data Kampus");
      XLSX.writeFile(wb, `Data_Kampus_Umum_${Date.now()}.xlsx`);
      notify("Data kampus berhasil diekspor.", "success");
    } catch (err) {
      console.error(err);
      notify("Gagal mengekspor data.", "error");
    }
  };

  const handleImportKedinasan = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        const validAccreditation = ['Unggul', 'A', 'Baik Sekali', 'B', 'Baik', 'C'];

        const newUnis: University[] = data.map((row, index) => {
          const rawAcc = row.akreditasi || row['Akreditasi'] || 'B';

          return {
            id: `uni-imp-ked-${Date.now()}-${index}`,
            kode_pt: String(row.kode_pt || row['Kode PT'] || ''),
            nama_pt: (() => {
              const name = String(row.nama_pt || row['Nama PT'] || '');
              if (!name.includes('(Kedinasan)')) return `${name} (Kedinasan)`;
              return name;
            })(),
            status_pt: 'Kedinasan' as any,
            provinsi: String(row.provinsi || row['Provinsi'] || ''),
            kota: String(row.kota || row['Kota'] || ''),
            akreditasi: validAccreditation.includes(rawAcc) ? rawAcc : 'B',
            website: String(row.website || row['Website'] || ''),
            pddikti_url: String(row.pddikti_url || row['PDDIKTI URL'] || ''),
            logo: String(row.logo || row['Logo'] || ''),
            description: String(row.description || row['Deskripsi'] || '')
          };
        }).filter(u => u.nama_pt);

        if (newUnis.length === 0) {
          notify("Tidak ada data kedinasan yang valid ditemukan.", "error");
          return;
        }

        setUniversities(prev => {
          // Hindari duplikasi berdasarkan nama
          const existingNames = new Set(prev.map(u => u.nama_pt.toLowerCase()));
          const uniqueNew = newUnis.filter(u => !existingNames.has(u.nama_pt.toLowerCase()));
          return [...prev, ...uniqueNew];
        });

        notify(`Berhasil mengimpor ${newUnis.length} data sekolah kedinasan.`, "success");
      } catch (err) {
        console.error(err);
        notify("Gagal membaca file Excel.", "error");
      }
    };
    reader.readAsBinaryString(file);
    if (fileInputKedinasanRef.current) fileInputKedinasanRef.current.value = '';
  };

  const handleImportStudyPrograms = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      try {
        const bstr = evt.target?.result;
        const wb = XLSX.read(bstr, { type: 'binary' });
        const wsname = wb.SheetNames[0];
        const ws = wb.Sheets[wsname];
        const data = XLSX.utils.sheet_to_json(ws) as any[];

        const validStatus = ['Aktif', 'Non-Aktif'];
        const validAccreditation = ['Unggul', 'A', 'Baik Sekali', 'B', 'Baik', 'C'];

        const newProdis: StudyProgram[] = data.map((row, index) => {
          const rawStatus = row.status || row['Status'] || 'Aktif';
          const rawAcc = row.akreditasi || row['Akreditasi'] || 'B';
          const rawPeminat = Number(row.peminat || row['Peminat']);
          const rawQuota = Number(row.quota || row['Daya Tampung']);

          return {
            id: `prodi-imp-${Date.now()}-${index}`,
            kode_prodi: String(row.kode_prodi || row['Kode Prodi'] || ''),
            nama_prodi: String(row.nama_prodi || row['Nama Prodi'] || ''),
            jenjang: String(row.jenjang || row['Jenjang'] || 'S1'),
            akreditasi: validAccreditation.includes(rawAcc) ? rawAcc : 'B',
            pt_name: String(row.pt_name || row['Nama PT'] || ''),
            status: (validStatus.includes(rawStatus) ? rawStatus : 'Aktif') as any,
            peminat: isNaN(rawPeminat) ? 0 : rawPeminat,
            quota: isNaN(rawQuota) ? 0 : rawQuota,
            description: String(row.description || row['Deskripsi'] || '')
          };
        }).filter(p => p.nama_prodi && p.pt_name);

        if (newProdis.length === 0) {
          notify("Tidak ada data prodi yang valid ditemukan.", "error");
          return;
        }

        setStudyPrograms(prev => {
          // Hindari duplikasi berdasarkan kode dan nama PT
          const existingKeys = new Set(prev.map(p => `${p.kode_prodi}-${p.pt_name}`.toLowerCase()));
          const uniqueNew = newProdis.filter(p => !existingKeys.has(`${p.kode_prodi}-${p.pt_name}`.toLowerCase()));
          return [...prev, ...uniqueNew];
        });

        notify(`Berhasil mengimpor ${newProdis.length} data prodi.`, "success");
      } catch (err) {
        console.error(err);
        notify("Gagal membaca file Excel.", "error");
      }
    };
    reader.readAsBinaryString(file);
    if (fileInputProdiRef.current) fileInputProdiRef.current.value = '';
  };

  const handleAddScholarship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newScholarship.title || !newScholarship.provider || !newScholarship.deadline) {
      notify("Mohon lengkapi judul, penyelenggara, dan deadline.", "error");
      return;
    }

    const scholarship: Scholarship = {
      id: `sch-${Date.now()}`,
      title: newScholarship.title,
      provider: newScholarship.provider,
      description: newScholarship.description || '',
      deadline: newScholarship.deadline,
      website: newScholarship.website || ''
    };

    setScholarships(prev => [...prev, scholarship]);
    setNewScholarship({});
    setShowAddScholarship(false);
    notify("Beasiswa berhasil ditambahkan.", "success");
  };

  const handleDeleteScholarship = (id: string) => {
    if (confirm("Hapus beasiswa ini?")) {
      setScholarships(prev => prev.filter(s => s.id !== id));
      notify("Beasiswa dihapus.");
    }
  };

  const handleSaveEditScholarship = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingScholarship || !editingScholarship.title || !editingScholarship.provider || !editingScholarship.deadline) {
      notify("Mohon lengkapi judul, penyelenggara, dan deadline.", "error");
      return;
    }

    setScholarships(prev => prev.map(s => s.id === editingScholarship.id ? editingScholarship as Scholarship : s));
    setEditingScholarship(null);
    notify("Beasiswa berhasil diperbarui.", "success");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col items-start gap-6">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Pusat Karir & Studi Lanjut</h2>
          <p className="text-slate-500 text-sm">Informasi perguruan tinggi, sekolah kedinasan, dan beasiswa</p>
        </div>

        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-4 w-full">
          {canManage && activeTab === 'PT' && (
            <>
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleImportUniversities}
                accept=".xlsx, .xls"
                className="hidden"
              />
              <button
                onClick={() => fileInputRef.current?.click()}
                className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>
                Import Kampus
              </button>
              <button
                onClick={handleExportUniversities}
                className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-indigo-100 hover:bg-indigo-700 transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
                Export Kampus
              </button>
              <button
                onClick={() => setShowImportFormat(true)}
                className="bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
                Format Import
              </button>
            </>
          )}
          {canManage && activeTab === 'Kedinasan' && (
            <>
              <input
                type="file"
                ref={fileInputKedinasanRef}
                onChange={handleImportKedinasan}
                accept=".xlsx, .xls"
                className="hidden"
              />
              <button
                onClick={() => fileInputKedinasanRef.current?.click()}
                className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>
                Import Kedinasan
              </button>
              <button
                onClick={() => setShowKedinasanImportFormat(true)}
                className="bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
                Format Import
              </button>
            </>
          )}
          {canManage && activeTab === 'Rasio' && (
            <>
              <input
                type="file"
                ref={fileInputProdiRef}
                onChange={handleImportStudyPrograms}
                accept=".xlsx, .xls"
                className="hidden"
              />
              <button
                onClick={() => fileInputProdiRef.current?.click()}
                className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="17 8 12 3 7 8" /><line x1="12" x2="12" y1="3" y2="15" /></svg>
                Import Prodi
              </button>
              <button
                onClick={() => setShowProdiImportFormat(true)}
                className="bg-white border border-slate-200 text-slate-600 px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><circle cx="12" cy="12" r="10" /><path d="M12 16v-4" /><path d="M12 8h.01" /></svg>
                Format Import
              </button>
            </>
          )}
          <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl w-fit overflow-x-auto">
            {['Panduan', 'PT', 'Kedinasan', 'Beasiswa', 'Rasio'].map(tab => (
              <button
                key={tab}
                onClick={() => { setActiveTab(tab); setSearchTerm(''); }}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest whitespace-nowrap transition-all ${activeTab === tab ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                {tab === 'PT' ? 'Kampus Umum' : tab === 'Rasio' ? 'Rasio Prodi' : tab}
              </button>
            ))}
          </div>
        </div>
      </header>

      {/* Search Bar for PT/Kedinasan/Rasio */}
      {(activeTab === 'PT' || activeTab === 'Kedinasan' || activeTab === 'Rasio') && (
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder={activeTab === 'Rasio' ? "Cari prodi atau kampus..." : "Cari nama kampus atau kota..."}
              className="w-full pl-12 pr-4 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          </div>

          {(activeTab === 'PT' || activeTab === 'Kedinasan') && (
            <div className="relative md:w-64 shrink-0">
              <select
                value={selectedProvince}
                onChange={(e) => setSelectedProvince(e.target.value)}
                className="w-full pl-4 pr-10 py-3 bg-white border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:ring-4 focus:ring-indigo-500/10 transition-all appearance-none text-slate-700"
              >
                <option value="">Semua Provinsi</option>
                {uniqueProvinces.map(p => (
                  <option key={p} value={p}>{p}</option>
                ))}
              </select>
              <svg className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="m6 9 6 6 6-6" /></svg>
            </div>
          )}
        </div>
      )}

      {/* TAB: KAMPUS UMUM (PTN) & SEKOLAH KEDINASAN */}
      {(activeTab === 'PT' || activeTab === 'Kedinasan') && (
        <section className="space-y-6 md:space-y-8 animate-in fade-in duration-700">
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 2xl:grid-cols-6 gap-3 md:gap-4 lg:gap-6">
            {filteredUniversities.map(pt => {
              const prodiCount = studyPrograms.filter(p => p.pt_name.toLowerCase() === pt.nama_pt.toLowerCase()).length;
              return (
                <div key={pt.id} className="bg-white p-4 md:p-5 lg:p-6 rounded-[1.5rem] md:rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all group flex flex-col overflow-hidden relative cursor-pointer" onClick={() => setViewingUni(pt)}>
                  <div className="flex justify-end items-start mb-3 md:mb-4 relative z-10 min-h-[20px]">
                    {canManage && (
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={(e) => handleOpenEditPT(e, pt)} className="p-1.5 bg-slate-50 text-slate-400 hover:text-indigo-600 rounded-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                        </button>
                        <button onClick={(e) => handleDeletePT(e, pt.id, pt.nama_pt)} className="p-1.5 bg-slate-50 text-slate-400 hover:text-rose-600 rounded-lg">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                        </button>
                      </div>
                    )}
                  </div>
                  <div className="mb-4 aspect-[4/3] bg-slate-50 rounded-2xl flex flex-col items-center justify-center p-4 text-center border border-slate-100 group-hover:bg-indigo-50 group-hover:border-indigo-100 transition-all duration-300">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">{pt.kode_pt}</span>
                    <h4 className="text-[11px] font-black text-slate-800 leading-tight italic break-words line-clamp-3">{pt.nama_pt}</h4>
                  </div>

                  <div className="flex items-center gap-1.5 text-[8px] md:text-[9px] text-slate-400 font-bold mb-4 md:mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="shrink-0"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>
                    <span className="truncate">{pt.kota}, {pt.provinsi}</span>
                  </div>

                  <div className="mt-auto pt-3 md:pt-4 border-t border-slate-50 space-y-3 md:space-y-4">
                    <div className="flex justify-between items-center">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[7px] md:text-[8px] font-black text-slate-300 uppercase tracking-widest">Akreditasi</span>
                        <span className={`px-1.5 py-0.5 rounded-md text-[7px] md:text-[8px] font-black uppercase bg-${getAccColor(pt.akreditasi)}-50 text-${getAccColor(pt.akreditasi)}-600 border border-${getAccColor(pt.akreditasi)}-100`}>{pt.akreditasi}</span>
                      </div>
                      {prodiCount > 0 && (
                        <span className="px-1.5 py-0.5 bg-slate-100 text-slate-500 rounded text-[7px] md:text-[8px] font-bold">
                          {prodiCount} Prodi
                        </span>
                      )}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <button onClick={(e) => { e.stopPropagation(); setViewingUni(pt); }} className="py-2 md:py-2.5 bg-slate-50 text-slate-600 rounded-lg md:rounded-xl text-[8px] md:text-[9px] font-black uppercase tracking-widest hover:bg-slate-100 transition-all active:scale-95 shadow-sm">Detail</button>
                      <button onClick={(e) => { e.stopPropagation(); handleOpenWebsite(pt); }} className="py-2 md:py-2.5 bg-slate-900 text-white rounded-lg md:rounded-xl text-[8px] md:text-[9px] font-black uppercase tracking-widest hover:bg-black transition-all shadow-md active:scale-95">Web</button>
                      <button onClick={(e) => {
                        e.stopPropagation();
                        if (pt.pddikti_url) window.open(pt.pddikti_url, '_blank');
                        else notify("Link PDDIKTI belum tersedia untuk kampus ini.", "info");
                      }} className={`py-2 md:py-2.5 rounded-lg md:rounded-xl text-[8px] md:text-[9px] font-black uppercase tracking-widest transition-all shadow-md active:scale-95 ${pt.pddikti_url ? 'bg-blue-600 text-white hover:bg-blue-700' : 'bg-slate-100 text-slate-400 cursor-not-allowed'}`}>
                        PDDIKTI
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
          {filteredUniversities.length === 0 && (
            <div className="py-20 md:py-32 text-center bg-white rounded-[2.5rem] border border-dashed border-slate-200">
              <p className="text-slate-400 font-black italic uppercase tracking-widest text-[10px] md:text-xs">Database kampus kosong. Gunakan fitur Import atau Tambah Manual.</p>
            </div>
          )}
        </section>
      )}

      {/* Viewing Uni Modal */}
      {viewingUni && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
            <div className="p-8 bg-slate-900 text-white shrink-0">
              <h3 className="text-xl font-black italic">{viewingUni.nama_pt}</h3>
              <p className="text-slate-400 text-xs mt-1">{viewingUni.kota}, {viewingUni.provinsi}</p>
            </div>
            <div className="p-8 overflow-y-auto custom-scrollbar space-y-6">
              <div>
                <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Program Studi</h4>
                <div className="space-y-2">
                  {studyPrograms.filter(p => p.pt_name === viewingUni.nama_pt).map(p => (
                    <div key={p.id} className="flex justify-between items-center p-3 bg-slate-50 rounded-xl border border-slate-100">
                      <div>
                        <span className="text-[9px] font-black bg-indigo-100 text-indigo-700 px-1.5 py-0.5 rounded mr-2">{p.jenjang}</span>
                        <span className="text-xs font-bold text-slate-700">{p.nama_prodi}</span>
                      </div>
                      <span className={`text-[9px] font-black px-2 py-0.5 rounded uppercase bg-${getAccColor(p.akreditasi)}-50 text-${getAccColor(p.akreditasi)}-600`}>{p.akreditasi}</span>
                    </div>
                  ))}
                  {studyPrograms.filter(p => p.pt_name === viewingUni.nama_pt).length === 0 && (
                    <p className="text-slate-400 text-xs italic text-center">Belum ada data prodi.</p>
                  )}
                </div>
              </div>
              {viewingUni.description && (
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Deskripsi Singkat</h4>
                  <p className="text-sm text-slate-600 leading-relaxed italic">"{viewingUni.description}"</p>
                </div>
              )}
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end">
              <button onClick={() => setViewingUni(null)} className="px-6 py-2 bg-slate-200 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-300">Tutup</button>
            </div>
          </div>
        </div>
      )}

      {/* Tab Panduan */}
      {activeTab === 'Panduan' && (
        <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-8 animate-in fade-in">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <h3 className="text-2xl font-black text-slate-900 tracking-tight">{trackGuidance.heroTitle}</h3>
            <p className="text-slate-500 font-medium">{trackGuidance.heroSubtitle}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {trackGuidance.details.map(d => (
              <div key={d.id} className={`p-6 rounded-[2rem] border-2 bg-${d.color}-50/30 border-${d.color}-100 flex flex-col h-full`}>
                <div className="mb-4">
                  <span className={`px-3 py-1 bg-${d.color}-100 text-${d.color}-700 rounded-lg text-[9px] font-black uppercase tracking-widest`}>{d.type}</span>
                </div>
                <h4 className={`text-lg font-black text-${d.color}-900 mb-2`}>{d.title}</h4>
                <p className={`text-xs text-${d.color}-800/70 mb-4 flex-1`}>{d.description}</p>
                <div className="space-y-3">
                  <div>
                    <p className={`text-[9px] font-black text-${d.color}-400 uppercase mb-1`}>Kelebihan</p>
                    <ul className="text-[10px] space-y-1 font-bold">
                      {d.pros.map((p, i) => <li key={i} className="flex gap-2 items-center"><div className={`w-1 h-1 rounded-full bg-${d.color}-500`} />{p}</li>)}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-[2rem] border border-slate-200">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-widest font-black text-[9px]">
                <tr>
                  <th className="p-4">Aspek</th>
                  <th className="p-4">Sarjana (S1)</th>
                  <th className="p-4">Vokasi (D3/D4)</th>
                  <th className="p-4">Kedinasan</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {trackGuidance.comparison.map((row, i) => (
                  <tr key={i}>
                    <td className="p-4 font-bold text-slate-900 align-top">{row.aspect}</td>
                    <td className="p-4 align-top">{row.s1}</td>
                    <td className="p-4 align-top">{row.vokasi}</td>
                    <td className="p-4 align-top">{row.kedinasan}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab Beasiswa */}
      {activeTab === 'Beasiswa' && (
        <div className="space-y-6 animate-in fade-in">
          {canManage && (
            <div className="flex justify-end">
              <button
                onClick={() => setShowAddScholarship(true)}
                className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all flex items-center gap-2"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
                Tambah Beasiswa
              </button>
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scholarships.map(s => (
              <div key={s.id} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all group relative overflow-hidden">
                <div className="absolute top-0 right-0 p-6 opacity-5 rotate-12">
                  <svg xmlns="http://www.w3.org/2000/svg" width="80" height="80" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L2 7l10 5 10-5-10-5Z" /><path d="M2 17l10 5 10-5" /><path d="M2 12l10 5 10-5" /></svg>
                </div>
                {canManage && (
                  <div className="absolute top-4 right-4 z-20 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => setEditingScholarship({ ...s })}
                      className="p-2 bg-indigo-50 text-indigo-500 rounded-lg hover:bg-indigo-100"
                      title="Edit Beasiswa"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M12 20h9" /><path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" /></svg>
                    </button>
                    <button
                      onClick={() => handleDeleteScholarship(s.id)}
                      className="p-2 bg-rose-50 text-rose-500 rounded-lg hover:bg-rose-100"
                      title="Hapus Beasiswa"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                    </button>
                  </div>
                )}
                <div className="relative z-10">
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-600 rounded-lg text-[9px] font-black uppercase tracking-widest mb-3 inline-block">Beasiswa</span>
                  <h4 className="text-lg font-black text-slate-800 italic mb-1">{s.title}</h4>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-wide mb-4">{s.provider}</p>
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-3 mb-6">"{s.description}"</p>
                  <div className="flex justify-between items-center border-t border-slate-50 pt-4">
                    <div>
                      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Deadline</p>
                      <p className="text-xs font-bold text-rose-500">{new Date(s.deadline).toLocaleDateString('id-ID')}</p>
                    </div>
                    {s.website && (
                      <button onClick={() => window.open(s.website, '_blank')} className="p-2 bg-slate-900 text-white rounded-xl hover:bg-black transition-colors">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" /><polyline points="15 3 21 3 21 9" /><line x1="10" x2="21" y1="14" y2="3" /></svg>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}
            {scholarships.length === 0 && (
              <div className="col-span-full py-20 text-center bg-white rounded-[2.5rem] border border-dashed border-slate-200">
                <p className="text-slate-400 font-black italic uppercase tracking-widest text-xs">Belum ada informasi beasiswa.</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab Rasio Prodi */}
      {activeTab === 'Rasio' && (
        <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden animate-in fade-in">
          <div className="overflow-x-auto">
            <table className="w-full text-xs text-left">
              <thead className="bg-slate-50 text-slate-500 uppercase tracking-widest font-black text-[9px]">
                <tr>
                  <th className="p-4 border-b border-slate-100">Kode</th>
                  <th className="p-4 border-b border-slate-100">Nama Prodi</th>
                  <th className="p-4 border-b border-slate-100">PTN</th>
                  <th className="p-4 border-b border-slate-100 text-center">Pendaftar</th>
                  <th className="p-4 border-b border-slate-100 text-center">Diterima</th>
                  <th className="p-4 border-b border-slate-100 text-center">Rasio</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                {filteredPrograms.map((p) => {
                  const ratio = p.quota && p.peminat
                    ? `1 : ${(p.peminat / p.quota).toFixed(0)}`
                    : (p.peminat || '-');

                  return (
                    <tr key={p.id} className="hover:bg-slate-50 transition-colors">
                      <td className="p-4 font-mono text-slate-400 align-top">{p.kode_prodi}</td>
                      <td className="p-4 font-bold text-slate-900 align-top">{p.nama_prodi}</td>
                      <td className="p-4 align-top">{p.pt_name}</td>
                      <td className="p-4 text-center align-top">{p.peminat || '-'}</td>
                      <td className="p-4 text-center align-top">{p.quota || '-'}</td>
                      <td className="p-4 text-center font-black text-indigo-600 align-top">{ratio}</td>
                    </tr>
                  );
                })}
                {filteredPrograms.length === 0 && (
                  <tr>
                    <td colSpan={6} className="p-8 text-center text-slate-400 italic">Tidak ada data prodi ditemukan.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Edit University Modal */}
      {editingUni && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-8 bg-indigo-600 text-white shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight">Edit Data Kampus</h3>
              <p className="text-indigo-100 text-xs mt-1">Perbarui informasi perguruan tinggi.</p>
            </div>
            <form onSubmit={handleSaveEditPT} className="flex flex-col flex-1 overflow-hidden">
              <div className="p-8 overflow-y-auto custom-scrollbar space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Nama Perguruan Tinggi</label>
                  <input
                    type="text"
                    value={editingUni.nama_pt}
                    onChange={e => setEditingUni({ ...editingUni, nama_pt: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Kode PT</label>
                    <input
                      type="text"
                      value={editingUni.kode_pt}
                      onChange={e => setEditingUni({ ...editingUni, kode_pt: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Akreditasi</label>
                    <select
                      value={editingUni.akreditasi}
                      onChange={e => setEditingUni({ ...editingUni, akreditasi: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    >
                      <option value="Unggul">Unggul</option>
                      <option value="A">A</option>
                      <option value="Baik Sekali">Baik Sekali</option>
                      <option value="B">B</option>
                      <option value="Baik">Baik</option>
                      <option value="C">C</option>
                    </select>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Provinsi</label>
                    <input
                      type="text"
                      value={editingUni.provinsi}
                      onChange={e => setEditingUni({ ...editingUni, provinsi: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Kota</label>
                    <input
                      type="text"
                      value={editingUni.kota}
                      onChange={e => setEditingUni({ ...editingUni, kota: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Website (tanpa https://)</label>
                  <input
                    type="text"
                    value={editingUni.website}
                    onChange={e => setEditingUni({ ...editingUni, website: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">PDDIKTI URL</label>
                  <input
                    type="text"
                    value={editingUni.pddikti_url || ''}
                    onChange={e => setEditingUni({ ...editingUni, pddikti_url: e.target.value })}
                    placeholder="https://pddikti.kemdikbud.go.id/data_pt/..."
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                  />
                  <p className="text-[10px] text-slate-400 mt-1 italic">Masukkan URL profil kampus di PDDIKTI.</p>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
                <button type="button" onClick={() => setEditingUni(null)} className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all">Batal</button>
                <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Scholarship Modal */}
      {showAddScholarship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-8 bg-emerald-600 text-white shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight">Tambah Beasiswa</h3>
              <p className="text-emerald-100 text-xs mt-1">Masukkan informasi beasiswa baru.</p>
            </div>
            <form onSubmit={handleAddScholarship} className="flex flex-col flex-1 overflow-hidden">
              <div className="p-8 overflow-y-auto custom-scrollbar space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Nama Beasiswa</label>
                  <input
                    type="text"
                    value={newScholarship.title || ''}
                    onChange={e => setNewScholarship({ ...newScholarship, title: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Penyelenggara</label>
                  <input
                    type="text"
                    value={newScholarship.provider || ''}
                    onChange={e => setNewScholarship({ ...newScholarship, provider: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Deskripsi</label>
                  <textarea
                    value={newScholarship.description || ''}
                    onChange={e => setNewScholarship({ ...newScholarship, description: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none h-24"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Deadline</label>
                    <input
                      type="date"
                      value={newScholarship.deadline || ''}
                      onChange={e => setNewScholarship({ ...newScholarship, deadline: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Website</label>
                    <input
                      type="text"
                      value={newScholarship.website || ''}
                      onChange={e => setNewScholarship({ ...newScholarship, website: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
                <button type="button" onClick={() => setShowAddScholarship(false)} className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all">Batal</button>
                <button type="submit" className="px-6 py-2.5 bg-emerald-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Edit Scholarship Modal */}
      {editingScholarship && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-8 bg-indigo-600 text-white shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight">Edit Beasiswa</h3>
              <p className="text-indigo-100 text-xs mt-1">Perbarui informasi beasiswa.</p>
            </div>
            <form onSubmit={handleSaveEditScholarship} className="flex flex-col flex-1 overflow-hidden">
              <div className="p-8 overflow-y-auto custom-scrollbar space-y-4">
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Nama Beasiswa</label>
                  <input
                    type="text"
                    value={editingScholarship.title}
                    onChange={e => setEditingScholarship({ ...editingScholarship, title: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Penyelenggara</label>
                  <input
                    type="text"
                    value={editingScholarship.provider}
                    onChange={e => setEditingScholarship({ ...editingScholarship, provider: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    required
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Deskripsi</label>
                  <textarea
                    value={editingScholarship.description}
                    onChange={e => setEditingScholarship({ ...editingScholarship, description: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none h-24"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Deadline</label>
                    <input
                      type="date"
                      value={editingScholarship.deadline}
                      onChange={e => setEditingScholarship({ ...editingScholarship, deadline: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Website</label>
                    <input
                      type="text"
                      value={editingScholarship.website || ''}
                      onChange={e => setEditingScholarship({ ...editingScholarship, website: e.target.value })}
                      placeholder="https://..."
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-bold text-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    />
                  </div>
                </div>
              </div>
              <div className="p-6 border-t border-slate-100 flex justify-end gap-3 bg-slate-50">
                <button type="button" onClick={() => setEditingScholarship(null)} className="px-6 py-2.5 bg-white border border-slate-200 text-slate-600 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-slate-50 transition-all">Batal</button>
                <button type="submit" className="px-6 py-2.5 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200">Simpan</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Import Format Modal */}
      {showImportFormat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-8 bg-emerald-600 text-white shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight">Format Import Kampus</h3>
              <p className="text-emerald-100 text-xs mt-1">Gunakan judul kolom berikut pada file Excel Anda.</p>
            </div>
            <div className="p-8 overflow-y-auto custom-scrollbar space-y-6">
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-[10px] text-left">
                  <thead className="bg-slate-50 text-slate-500 uppercase tracking-widest font-black">
                    <tr>
                      <th className="p-4 border-r border-slate-200">Judul Kolom (Opsi 1)</th>
                      <th className="p-4 border-r border-slate-200">Judul Kolom (Opsi 2)</th>
                      <th className="p-4">Contoh Isi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-bold text-slate-700">
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50 align-top">Nama PT</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50 align-top">nama_pt</td>
                      <td className="p-4 text-indigo-600 italic align-top">Universitas Indonesia</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 align-top">Kode PT</td>
                      <td className="p-4 border-r border-slate-200 align-top">kode_pt</td>
                      <td className="p-4 text-indigo-600 italic align-top">001001</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Status PT</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">status_pt</td>
                      <td className="p-4 text-indigo-600 italic">Negeri / Swasta / Kedinasan</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200">Provinsi</td>
                      <td className="p-4 border-r border-slate-200">provinsi</td>
                      <td className="p-4 text-indigo-600 italic">Jawa Barat</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Kota</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">kota</td>
                      <td className="p-4 text-indigo-600 italic">Depok</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200">Akreditasi</td>
                      <td className="p-4 border-r border-slate-200">akreditasi</td>
                      <td className="p-4 text-indigo-600 italic">Unggul / A / B</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Website</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">website</td>
                      <td className="p-4 text-indigo-600 italic">ui.ac.id</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200">PDDIKTI URL</td>
                      <td className="p-4 border-r border-slate-200">pddikti_url</td>
                      <td className="p-4 text-indigo-600 italic">https://pddikti.kemdikbud.go.id/...</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Deskripsi</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">description</td>
                      <td className="p-4 text-indigo-600 italic">Kampus perjuangan...</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl">
                <p className="text-[10px] font-bold text-amber-800 leading-relaxed">
                  <span className="font-black uppercase tracking-widest">Penting:</span> Kolom <span className="underline">Nama PT</span> wajib diisi. Kolom lainnya bersifat opsional. Pastikan file dalam format .xlsx atau .xls.
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end">
              <button onClick={() => setShowImportFormat(false)} className="px-8 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg active:scale-95">Mengerti</button>
            </div>
          </div>
        </div>
      )}

      {/* Kedinasan Import Format Modal */}
      {showKedinasanImportFormat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-8 bg-emerald-600 text-white shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight">Format Import Kedinasan</h3>
              <p className="text-emerald-100 text-xs mt-1">Gunakan judul kolom berikut pada file Excel Anda.</p>
            </div>
            <div className="p-8 overflow-y-auto custom-scrollbar space-y-6">
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-[10px] text-left">
                  <thead className="bg-slate-50 text-slate-500 uppercase tracking-widest font-black">
                    <tr>
                      <th className="p-4 border-r border-slate-200">Judul Kolom (Opsi 1)</th>
                      <th className="p-4 border-r border-slate-200">Judul Kolom (Opsi 2)</th>
                      <th className="p-4">Contoh Isi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-bold text-slate-700">
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50 align-top">Nama PT</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50 align-top">nama_pt</td>
                      <td className="p-4 text-indigo-600 italic align-top">PKN STAN</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 align-top">Kode PT</td>
                      <td className="p-4 border-r border-slate-200 align-top">kode_pt</td>
                      <td className="p-4 text-indigo-600 italic align-top">001001</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Status PT</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">status_pt</td>
                      <td className="p-4 text-indigo-600 italic">Kedinasan (Otomatis)</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200">Provinsi</td>
                      <td className="p-4 border-r border-slate-200">provinsi</td>
                      <td className="p-4 text-indigo-600 italic">Banten</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Kota</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">kota</td>
                      <td className="p-4 text-indigo-600 italic">Tangerang Selatan</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200">Akreditasi</td>
                      <td className="p-4 border-r border-slate-200">akreditasi</td>
                      <td className="p-4 text-indigo-600 italic">Unggul / A / B</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Website</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">website</td>
                      <td className="p-4 text-indigo-600 italic">pknstan.ac.id</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200">PDDIKTI URL</td>
                      <td className="p-4 border-r border-slate-200">pddikti_url</td>
                      <td className="p-4 text-indigo-600 italic">https://pddikti.kemdikbud.go.id/...</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Deskripsi</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">description</td>
                      <td className="p-4 text-indigo-600 italic">Politeknik Keuangan Negara...</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl">
                <p className="text-[10px] font-bold text-amber-800 leading-relaxed">
                  <span className="font-black uppercase tracking-widest">Penting:</span> Kolom <span className="underline">Nama PT</span> wajib diisi. Kolom lainnya bersifat opsional. Pastikan file dalam format .xlsx atau .xls.
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end">
              <button onClick={() => setShowKedinasanImportFormat(false)} className="px-8 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg active:scale-95">Mengerti</button>
            </div>
          </div>
        </div>
      )}

      {/* Prodi Import Format Modal */}
      {showProdiImportFormat && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-4xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
            <div className="p-8 bg-emerald-600 text-white shrink-0">
              <h3 className="text-xl font-black italic uppercase tracking-tight">Format Import Prodi</h3>
              <p className="text-emerald-100 text-xs mt-1">Gunakan judul kolom berikut pada file Excel Anda.</p>
            </div>
            <div className="p-8 overflow-y-auto custom-scrollbar space-y-6">
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-[10px] text-left">
                  <thead className="bg-slate-50 text-slate-500 uppercase tracking-widest font-black">
                    <tr>
                      <th className="p-4 border-r border-slate-200">Judul Kolom (Opsi 1)</th>
                      <th className="p-4 border-r border-slate-200">Judul Kolom (Opsi 2)</th>
                      <th className="p-4">Contoh Isi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-bold text-slate-700">
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50 align-top">Kode Prodi</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50 align-top">kode_prodi</td>
                      <td className="p-4 text-indigo-600 italic align-top">361016</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 align-top">Nama Prodi</td>
                      <td className="p-4 border-r border-slate-200 align-top">nama_prodi</td>
                      <td className="p-4 text-indigo-600 italic align-top">KEDOKTERAN</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Jenjang</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">jenjang</td>
                      <td className="p-4 text-indigo-600 italic">S1 / D3 / D4</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200">Nama PT</td>
                      <td className="p-4 border-r border-slate-200">pt_name</td>
                      <td className="p-4 text-indigo-600 italic">UNIVERSITAS GADJAH MADA</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Akreditasi</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">akreditasi</td>
                      <td className="p-4 text-indigo-600 italic">Unggul / A</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200">Peminat</td>
                      <td className="p-4 border-r border-slate-200">peminat</td>
                      <td className="p-4 text-indigo-600 italic">3800</td>
                    </tr>
                    <tr>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">Daya Tampung</td>
                      <td className="p-4 border-r border-slate-200 bg-slate-50/50">quota</td>
                      <td className="p-4 text-indigo-600 italic">175</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="bg-amber-50 border border-amber-100 p-4 rounded-2xl">
                <p className="text-[10px] font-bold text-amber-800 leading-relaxed">
                  <span className="font-black uppercase tracking-widest">Penting:</span> Kolom <span className="underline">Nama Prodi</span> dan <span className="underline">Nama PT</span> wajib diisi. Pastikan file dalam format .xlsx atau .xls.
                </p>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end">
              <button onClick={() => setShowProdiImportFormat(false)} className="px-8 py-3 bg-slate-900 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-black transition-all shadow-lg active:scale-95">Mengerti</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CareerGuide;
