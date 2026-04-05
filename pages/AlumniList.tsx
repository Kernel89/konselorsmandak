
import React, { useState, useMemo } from 'react';
import { Student, UserRole, SchoolProfile } from '../types';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { drawLetterhead } from '../utils/pdfHelper';

interface AlumniListProps {
  students: Student[];
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  schoolProfile: SchoolProfile;
  notify: (msg: string, type?: 'success' | 'error' | 'info') => void;
  userRole?: UserRole;
}

const AlumniList: React.FC<AlumniListProps> = ({ students, setStudents, schoolProfile, notify, userRole }) => {


  const [searchTerm, setSearchTerm] = useState('');
  const [selectedYear, setSelectedYear] = useState('Semua');
  const [selectedGradClass, setSelectedGradClass] = useState('Semua');
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingAlumniId, setEditingAlumniId] = useState<string | null>(null);

  const alumni = students.filter(s => s.status === 'Alumni');
  const isPrincipal = userRole === 'principal' || userRole === 'supervisor';

  const graduationYears = useMemo(() =>
    ['Semua', ...Array.from(new Set(alumni.map(a => a.graduationYear?.toString()))).filter(Boolean).sort((a, b) => Number(b) - Number(a))],
    [alumni]
  );

  const graduationClasses = useMemo(() =>
    ['Semua', ...Array.from(new Set(alumni.map(a => a.graduationClass))).filter(Boolean).sort()],
    [alumni]
  );

  const filteredAlumni = alumni.filter(a => {
    const s = searchTerm.toLowerCase();
    const matchesSearchInput = a.name.toLowerCase().includes(s) || (a.nisn || '').includes(s) || (a.alumniNumber || '').includes(s);
    const matchesYear = selectedYear === 'Semua' || a.graduationYear?.toString() === selectedYear;
    const matchesClass = selectedGradClass === 'Semua' || a.graduationClass === selectedGradClass;
    const matchesStatus = statusFilter === 'Semua' || a.alumniStatus === statusFilter;
    return matchesSearchInput && matchesYear && matchesStatus && matchesClass;
  });

  const handleExportAll = () => {
    if (filteredAlumni.length === 0) return;
    const doc = new jsPDF('landscape');

    const startY = drawLetterhead(doc, schoolProfile, 'l');

    // --- JUDUL LAPORAN ---
    doc.setFontSize(13); doc.setFont("times", "bold");
    doc.text(`LAPORAN REKAPITULASI TRACER ALUMNI`, 148.5, startY + 5, { align: 'center' });
    doc.setFontSize(10); doc.setFont("times", "normal");
    const filterInfo = `Filter - Tahun: ${selectedYear} | Kelas: ${selectedGradClass} | Status: ${statusFilter}`;
    doc.text(filterInfo, 148.5, startY + 11, { align: 'center' });
    doc.text(`Dicetak pada: ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`, 148.5, startY + 17, { align: 'center' });

    // --- DATA TABEL ---
    let headRow = ['No', 'Nama Lengkap', 'Lulus', 'Status Pasca Lulus', 'Instansi / Kampus', 'Program / Unit'];
    if (!isPrincipal) {
      headRow = ['No', 'Nama Lengkap', 'Lulus', 'Kontak (HP/IG)', 'Status', 'Instansi / Kampus', 'Program / Unit'];
    }

    const tableData = filteredAlumni.map((a, index) => {
      const row = [
        index + 1,
        a.name,
        a.graduationYear?.toString() || "-",
      ];

      if (!isPrincipal) {
        row.push(`${a.phone || '-'}\n${a.instagram || '-'}\n${a.linkedin || '-'}`);
      }

      row.push(a.alumniStatus || "Belum Isi");
      row.push(a.alumniStatus === 'Kuliah' ? (a.universityName || '-') : a.alumniStatus === 'Kerja' ? (a.companyName || '-') : "-");
      row.push(a.alumniStatus === 'Kuliah' ? (a.studyProgram || '-') : a.alumniStatus === 'Kerja' ? (a.workUnit || '-') : "-");

      return row;
    });

    autoTable(doc, {
      head: [headRow],
      body: tableData,
      startY: startY + 25,
      styles: { font: 'times', fontSize: 8, cellPadding: 3 },
      headStyles: { fillColor: [30, 41, 59], halign: 'center', textColor: 255, fontStyle: 'bold' },
      columnStyles: {
        0: { halign: 'center', cellWidth: 10 },
        1: { fontStyle: 'bold', cellWidth: 45 },
        2: { halign: 'center', cellWidth: 15 }
      }
    });

    // --- STATISTIK RINGKAS DI BAWAH TABEL ---
    const finalY = (doc as any).lastAutoTable.finalY + 10;
    const total = filteredAlumni.length;
    const kuliah = filteredAlumni.filter(x => x.alumniStatus === 'Kuliah').length;
    const kerja = filteredAlumni.filter(x => x.alumniStatus === 'Kerja').length;
    const lain = total - (kuliah + kerja);

    doc.setFontSize(9); doc.setFont("times", "bold");
    doc.text("RINGKASAN STATISTIK:", 15, finalY);
    doc.setFont("times", "normal");
    doc.text(`Total Alumni: ${total} | Kuliah: ${kuliah} (${Math.round(kuliah / total * 100)}%) | Kerja: ${kerja} (${Math.round(kerja / total * 100)}%) | Lainnya: ${lain}`, 15, finalY + 5);

    // --- TANDA TANGAN ---
    const signY = finalY + 20;
    if (signY > 170) doc.addPage();

    doc.text("Mengetahui,", 40, signY);
    doc.text("Kepala Sekolah,", 40, signY + 5);
    doc.text(`${schoolProfile.city || '...'}, ${new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}`, 220, signY);
    doc.text("Guru BK / Konselor,", 220, signY + 5);

    doc.setFont("times", "bold");
    doc.text(schoolProfile.principalName, 40, signY + 30);
    doc.text(schoolProfile.counselorName, 220, signY + 30);
    doc.setFont("times", "normal"); doc.setFontSize(8);
    doc.text(`NIP. ${schoolProfile.principalNip}`, 40, signY + 35);
    doc.text(`NIP. ${schoolProfile.counselorNip}`, 220, signY + 35);

    doc.save(`Rekap_Tracer_Alumni_${Date.now()}.pdf`);
    notify("Rekapitulasi PDF berhasil diunduh.");
  };

  const handlePrintIndividualCV = async (a: Student) => {
    // 85.6 mm x 53.98 mm. Scale for quality (approx 12x = ~1024px width)
    const scale = 12;
    const width = 85.6 * scale;
    const height = 53.98 * scale;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const colors = {
      gold: '#B45309',
      black: '#1E293B',
      slate: '#64748B',
      slateLight: '#F1F5F9',
      white: '#FFFFFF'
    };

    const mmToPx = (mm: number) => mm * scale;

    const loadImage = (src: string): Promise<HTMLImageElement | null> => {
      return new Promise((resolve) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
      });
    };

    const getAlumniNumber = (currAlumni: Student) => {
      if (currAlumni.alumniNumber) return currAlumni.alumniNumber;
      const sameYear = alumni.filter(x => x.graduationYear === currAlumni.graduationYear).sort((x, y) => x.id.localeCompare(y.id));
      const idx = sameYear.findIndex(x => x.id === currAlumni.id);
      return `${currAlumni.graduationYear || '0000'}${(idx + 1).toString().padStart(4, '0')}`;
    };

    // 1. Background
    if (schoolProfile.alumniCardBackground) {
      const bgImg = await loadImage(schoolProfile.alumniCardBackground);
      if (bgImg) {
        ctx.drawImage(bgImg, 0, 0, width, height);
      } else {
        ctx.fillStyle = colors.white;
        ctx.fillRect(0, 0, width, height);
      }
    } else {
      ctx.fillStyle = colors.white;
      ctx.fillRect(0, 0, width, height);
    }

    // 2. Gold Sidebar
    ctx.fillStyle = colors.gold;
    ctx.fillRect(0, 0, mmToPx(1.5), height);

    // 3. Header Bar
    if (!schoolProfile.alumniCardBackground) {
      ctx.fillStyle = colors.slateLight;
      ctx.fillRect(mmToPx(1.5), 0, width - mmToPx(1.5), mmToPx(14));
    } else {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.fillRect(mmToPx(1.5), 0, width - mmToPx(1.5), mmToPx(14));
    }

    // 4. Logo Layer
    if (schoolProfile.logo) {
      const logoImg = await loadImage(schoolProfile.logo);
      if (logoImg) {
        ctx.drawImage(logoImg, mmToPx(6), mmToPx(2.5), mmToPx(10), mmToPx(10));
      }
    }
    // Identity with Shadow
    ctx.textAlign = 'left';
    ctx.shadowColor = 'rgba(0,0,0,0.3)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 2;

    ctx.fillStyle = colors.slate;
    ctx.font = `bold ${mmToPx(1.8)}px Helvetica`;
    ctx.fillText(schoolProfile.agencyName.toUpperCase(), mmToPx(18), mmToPx(4.5));

    ctx.fillStyle = colors.black;
    ctx.font = `bold ${mmToPx(2.8)}px Helvetica`;
    ctx.fillText(schoolProfile.name.toUpperCase(), mmToPx(18), mmToPx(8.5));

    ctx.fillStyle = colors.gold;
    ctx.font = `bold ${mmToPx(1.5)}px Helvetica`;
    ctx.fillText("ALUMNI EXECUTIVE CREDENTIAL", mmToPx(18), mmToPx(11.5));

    // Reset shadow for divider
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // Divider
    ctx.strokeStyle = colors.gold;
    ctx.lineWidth = mmToPx(0.5);
    ctx.beginPath();
    ctx.moveTo(mmToPx(6), mmToPx(17));
    ctx.lineTo(mmToPx(30), mmToPx(17));
    ctx.stroke();

    // Name with Shadow and Auto-scaling
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 3;
    
    ctx.fillStyle = colors.black;
    let nameFontSize = 3.2; // Base font size in mm (Reduced from 4.8)
    const maxNameWidth = mmToPx(73.6); // 85.6mm - 6mm left - 6mm right - 1.5mm sidebar
    
    ctx.font = `900 ${mmToPx(nameFontSize)}px Helvetica`;
    while (ctx.measureText(a.name).width > maxNameWidth && nameFontSize > 1.5) {
      nameFontSize -= 0.1;
      ctx.font = `900 ${mmToPx(nameFontSize)}px Helvetica`;
    }
    ctx.fillText(a.name.toUpperCase(), mmToPx(6), mmToPx(22));

    // Reset Shadow for Info Grid labels
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // Info Grid
    let cur_y_pos = mmToPx(29);
    const addField = (label: string, value: string, x: number) => {
      ctx.fillStyle = colors.gold;
      ctx.font = `bold ${mmToPx(1.6)}px Helvetica`;
      ctx.fillText(label.toUpperCase(), mmToPx(x), cur_y_pos);

      ctx.fillStyle = colors.black;
      ctx.font = `bold ${mmToPx(2.4)}px Helvetica`;

      // Apply shadow for values to make them pop
      ctx.shadowColor = 'rgba(0,0,0,0.2)';
      ctx.shadowBlur = 3;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 1;

      const words = value.split('\n');
      let currentY = cur_y_pos + mmToPx(4.5);
      words.forEach(line => {
        ctx.fillText(line.toUpperCase(), mmToPx(x), currentY);
        currentY += mmToPx(3.5);
      });

      // Clear shadow after values
      ctx.shadowColor = 'transparent';
      ctx.shadowBlur = 0;
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 0;
      
      return currentY;
    };

    addField("Alumni ID", getAlumniNumber(a), 6);
    addField("Batch / Year", a.graduationYear?.toString() || '-', 40);

    cur_y_pos += mmToPx(10);
    let statusTitle = "Current Status";
    let statusText = a.alumniStatus || 'NOT REPORTED';
    if (a.alumniStatus === 'Kuliah') {
      statusTitle = "EDUCATION";
      statusText = `${a.universityName || '-'}\n${a.studyProgram || '-'} (${a.degreeLevel || '-'})`;
    } else if (a.alumniStatus === 'Kerja') {
      statusTitle = "CAREER";
      statusText = `${a.companyName || '-'}\n${a.workUnit || '-'}`;
    }
    addField(statusTitle, statusText, 6);


    // Trigger Download
    const link = document.createElement('a');
    link.download = `ALUMNI_CARD_${a.name.replace(/\s+/g, '_')}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
    notify(`Kartu Profil Eksklusif ${a.name} berhasil diunduh (PNG).`, "success");
  };




  const [form, setForm] = useState({
    name: '',
    nisn: '',
    graduationYear: new Date().getFullYear(),
    graduationClass: '',
    phone: '',
    instagram: '',
    linkedin: '',
    alumniStatus: 'Lain-lain' as 'Kerja' | 'Kuliah' | 'Lain-lain',
    universityName: '',
    degreeLevel: 'S1' as 'D3' | 'D4' | 'S1',
    studyProgram: '',
    companyName: '',
    workUnit: ''
  });

  const handleOpenEdit = (alumniData: Student) => {
    setEditingAlumniId(alumniData.id);
    setForm({
      name: alumniData.name,
      nisn: alumniData.nisn || '',
      graduationYear: alumniData.graduationYear || new Date().getFullYear(),
      graduationClass: alumniData.graduationClass || '',
      phone: alumniData.phone || '',
      instagram: alumniData.instagram || '',
      linkedin: alumniData.linkedin || '',
      alumniStatus: alumniData.alumniStatus || 'Lain-lain',
      universityName: alumniData.universityName || '',
      degreeLevel: alumniData.degreeLevel || 'S1',
      studyProgram: alumniData.studyProgram || '',
      companyName: alumniData.companyName || '',
      workUnit: alumniData.workUnit || ''
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateAlumni = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingAlumniId) return;
    setStudents(prev => prev.map(s => s.id === editingAlumniId ? { ...s, ...form } : s));
    setIsEditModalOpen(false);
    setEditingAlumniId(null);
    notify(`Data alumni ${form.name} berhasil diperbarui.`, "success");
  };

  const handleAddAlumni = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;
    const gradYear = form.graduationYear || new Date().getFullYear();
    const yearAlumniCount = alumni.filter(x => x.graduationYear === gradYear).length;
    const alumniNo = `${gradYear}${(yearAlumniCount + 1).toString().padStart(4, '0')}`;

    const newAlumni: Student = {
      id: `alumni-${Date.now()}`,
      name: form.name,
      nis: '-',
      nisn: form.nisn,
      alumniNumber: alumniNo,
      username: `alumni.${form.name.toLowerCase().replace(/\s+/g, '.')}`,
      grade: 'Alumni',
      class: 'Lulus',
      lastMood: 'Netral' as any,
      attendanceRate: 100,
      totalSessions: 0,
      riskLevel: 'Rendah',
      email: '-',
      parentName: '-',
      parentPhone: '-',
      address: '-',
      status: 'Alumni',
      ...form
    };
    setStudents(prev => [newAlumni, ...prev]);
    setIsAddModalOpen(false);
    notify(`Alumni ${form.name} ditambahkan.`, "success");
    resetForm();
  };

  const resetForm = () => {
    setForm({ name: '', nisn: '', graduationYear: new Date().getFullYear(), graduationClass: '', phone: '', instagram: '', linkedin: '', alumniStatus: 'Lain-lain', universityName: '', degreeLevel: 'S1', studyProgram: '', companyName: '', workUnit: '' });
  };

  const handleDeleteAlumni = (id: string, name: string) => {
    if (confirm(`Hapus permanen data alumni ${name}? Tindakan ini tidak bisa dibatalkan.`)) {
      setStudents(prev => prev.filter(s => s.id !== id));
      notify(`Data ${name} telah dihapus.`, "info");
    }
  };

  const handleDeleteAll = () => {
    if (alumni.length === 0) {
      notify("Tidak ada data alumni untuk dihapus.", "info");
      return;
    }
    if (confirm("PERINGATAN KRITIKAL: Anda yakin ingin menghapus SEMUA data tracer alumni secara total? Tindakan ini permanen dan tidak bisa dibatalkan!")) {
      setStudents(prev => prev.filter(s => s.status !== 'Alumni'));
      notify("Seluruh data tracer alumni telah dihapus secara total.", "success");
    }
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-500 pb-10">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">Tracer Alumni</h2>
          <p className="text-slate-500 text-sm">Pelacakan data lulusan pasca sekolah untuk laporan mutu institusi.</p>
        </div>
        <div className="flex gap-2">
          <button onClick={handleExportAll} className="bg-teal-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-lg shadow-teal-100 hover:bg-teal-700 flex items-center gap-2 transition-all">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" x2="12" y1="15" y2="3" /></svg>
            Cetak Rekap PDF
          </button>
          {!isPrincipal && (
            <>
              <button onClick={() => { resetForm(); setIsAddModalOpen(true); }} className="bg-amber-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:bg-amber-700 transition-all flex items-center justify-center gap-2 shadow-lg active:scale-95">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14" /><path d="M12 5v14" /></svg>
                Tambah Alumni
              </button>
            </>
          )}
        </div>
      </header>

      {/* Statistik Ringkas */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Terdata</p>
          <p className="text-2xl font-black text-slate-800">{alumni.length}</p>
        </div>
        <div className="bg-cyan-50 p-5 rounded-2xl border border-cyan-100 shadow-sm">
          <p className="text-[10px] font-black text-cyan-400 uppercase tracking-widest">Kuliah</p>
          <p className="text-2xl font-black text-cyan-700">{alumni.filter(a => a.alumniStatus === 'Kuliah').length}</p>
        </div>
        <div className="bg-emerald-50 p-5 rounded-2xl border border-emerald-100 shadow-sm">
          <p className="text-[10px] font-black text-emerald-400 uppercase tracking-widest">Kerja</p>
          <p className="text-2xl font-black text-emerald-700">{alumni.filter(a => a.alumniStatus === 'Kerja').length}</p>
        </div>
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-200 shadow-sm">
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lain-lain</p>
          <p className="text-2xl font-black text-slate-500">{alumni.filter(a => a.alumniStatus === 'Lain-lain').length}</p>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col gap-4">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
            <input type="text" placeholder="Cari nama alumni atau NISN..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
          </div>
          <div className="flex items-center gap-2 bg-slate-50 p-1 rounded-xl border overflow-x-auto">
            {['Semua', 'Kuliah', 'Kerja', 'Lain-lain'].map((st) => (
              <button key={st} onClick={() => setStatusFilter(st)} className={`px-4 py-1.5 rounded-lg text-xs font-black uppercase transition-all whitespace-nowrap ${statusFilter === st ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>
                {st}
              </button>
            ))}
          </div>
        </div>
        <div className="flex flex-wrap gap-4 items-center border-t border-slate-50 pt-4">
          <div className="flex items-center gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tahun Lulus:</label>
            <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold" value={selectedYear} onChange={e => setSelectedYear(e.target.value)}>
              {graduationYears.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kelas Asal:</label>
            <select className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-1.5 text-xs font-bold" value={selectedGradClass} onChange={e => setSelectedGradClass(e.target.value)}>
              {graduationClasses.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredAlumni.map((a) => (
          <div key={a.id} className="relative bg-white rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 group overflow-hidden flex flex-col">
            {/* Card Header with Status Color */}
            <div className={`h-2 w-full ${a.alumniStatus === 'Kuliah' ? 'bg-cyan-500' : a.alumniStatus === 'Kerja' ? 'bg-emerald-500' : 'bg-slate-300'}`} />

            <div className="p-6 flex-1">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center font-black text-xl border-4 ${a.alumniStatus === 'Kuliah' ? 'bg-cyan-50 border-cyan-100 text-cyan-600' : a.alumniStatus === 'Kerja' ? 'bg-emerald-50 border-emerald-100 text-emerald-600' : 'bg-slate-50 border-slate-100 text-slate-400'}`}>
                    {(a.name || '-').charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-black text-slate-800 text-[11px] leading-tight">{a.name}</h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-0.5">Lulusan {a.graduationYear}</p>
                  </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-[8px] font-black uppercase tracking-tighter ${a.alumniStatus === 'Kuliah' ? 'bg-cyan-100 text-cyan-700' : a.alumniStatus === 'Kerja' ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-500'}`}>
                  {a.alumniStatus}
                </div>
              </div>

              <div className="space-y-4">
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100/50">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-2">Informasi Tracer</p>
                  {a.alumniStatus === 'Kuliah' ? (
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-700">{a.universityName || '-'}</p>
                      <p className="text-[10px] text-cyan-600 font-medium">{a.studyProgram || '-'} ({a.degreeLevel || '-'})</p>
                    </div>
                  ) : a.alumniStatus === 'Kerja' ? (
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-slate-700">{a.companyName || '-'}</p>
                      <p className="text-[10px] text-emerald-600 font-medium">{a.workUnit || '-'}</p>
                    </div>
                  ) : (
                    <p className="text-xs font-bold text-slate-400 italic">Belum mengisi data karir.</p>
                  )}
                </div>

                {!isPrincipal && (
                  <div className="flex flex-wrap gap-2">
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-100 rounded-xl">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-slate-400"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" /></svg>
                      <span className="text-[9px] font-bold text-slate-600">{a.phone || '-'}</span>
                    </div>
                    <div className="flex items-center gap-2 px-3 py-1.5 bg-white border border-slate-100 rounded-xl">
                      <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" className="text-teal-500"><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></svg>
                      <span className="text-[9px] font-bold text-slate-600">{a.instagram || '-'}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 pt-0 flex gap-2">
              <button onClick={() => handlePrintIndividualCV(a)} className="flex-1 py-2.5 bg-slate-900 text-white rounded-xl text-[10px] font-black uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2 shadow-lg shadow-slate-200">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M6 9V2h12v7" /><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" /><path d="M6 14h12v8H6z" /></svg>
                Cetak Kartu
              </button>

              {!isPrincipal && (
                <>
                  <button onClick={() => handleOpenEdit(a)} className="p-2.5 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-100 transition-all border border-amber-100/50">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                  </button>
                  <button onClick={() => handleDeleteAlumni(a.id, a.name)} className="p-2.5 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-all border border-rose-100/50">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
        {filteredAlumni.length === 0 && (
          <div className="col-span-full py-20 text-center bg-white rounded-[2rem] border border-dashed border-slate-200">
            <p className="text-slate-400 font-bold italic">Database alumni tidak ditemukan.</p>
          </div>
        )}
      </div>


      {/* Modal Add / Edit Alumni */}
      {(isAddModalOpen || isEditModalOpen) && !isPrincipal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-200 overflow-hidden flex flex-col max-h-[90vh]">
            <header className={`p-8 text-white shrink-0 ${isEditModalOpen ? 'bg-teal-600' : 'bg-amber-600'}`}>
              <h3 className="text-xl font-black">{isEditModalOpen ? 'Edit Data Alumni' : 'Tambah Alumni Manual'}</h3>
              <p className="text-white/80 text-xs mt-1">Perbarui informasi pendidikan atau pekerjaan lulusan.</p>
            </header>
            <form onSubmit={isEditModalOpen ? handleUpdateAlumni : handleAddAlumni} className="p-8 space-y-4 overflow-y-auto custom-scrollbar">
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Nama Lengkap</label>
                <input required className="w-full bg-slate-50 border p-3 rounded-xl focus:ring-2 focus:ring-amber-500/20 outline-none font-bold" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tahun Lulus</label>
                  <input type="number" className="w-full bg-slate-50 border p-3 rounded-xl outline-none font-bold" value={form.graduationYear} onChange={e => setForm({ ...form, graduationYear: parseInt(e.target.value) })} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Kelas Asal</label>
                  <input className="w-full bg-slate-50 border p-3 rounded-xl outline-none font-bold" placeholder="XII MIPA 1" value={form.graduationClass} onChange={e => setForm({ ...form, graduationClass: e.target.value })} />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">No. HP / WA</label>
                  <input className="w-full bg-slate-50 border p-3 rounded-xl outline-none font-bold" placeholder="08..." value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Instagram</label>
                  <input className="w-full bg-slate-50 border p-3 rounded-xl outline-none font-bold" placeholder="@username" value={form.instagram} onChange={e => setForm({ ...form, instagram: e.target.value })} />
                </div>
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">LinkedIn URL</label>
                <input className="w-full bg-slate-50 border p-3 rounded-xl outline-none font-bold" placeholder="linkedin.com/in/..." value={form.linkedin} onChange={e => setForm({ ...form, linkedin: e.target.value })} />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Status Saat Ini</label>
                <select className="w-full bg-slate-50 border p-3 rounded-xl outline-none font-bold" value={form.alumniStatus} onChange={e => setForm({ ...form, alumniStatus: e.target.value as any })}>
                  <option value="Lain-lain">Lain-lain / Belum Isi</option>
                  <option value="Kuliah">Kuliah / Studi Lanjut</option>
                  <option value="Kerja">Kerja / Wirausaha</option>
                </select>
              </div>

              {form.alumniStatus === 'Kuliah' && (
                <div className="p-4 bg-cyan-50 border border-cyan-100 rounded-2xl space-y-4 animate-in slide-in-from-top-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-cyan-400 uppercase">Perguruan Tinggi</label>
                    <input required className="w-full bg-white border border-cyan-100 p-2 rounded-lg text-sm font-bold outline-none" value={form.universityName} onChange={e => setForm({ ...form, universityName: e.target.value })} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-cyan-400 uppercase">Jenjang</label>
                      <select className="w-full bg-white border border-cyan-100 p-2 rounded-lg text-sm font-bold" value={form.degreeLevel} onChange={e => setForm({ ...form, degreeLevel: e.target.value as any })}>
                        <option value="D3">D3</option><option value="D4">D4</option><option value="S1">S1</option>
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-black text-cyan-400 uppercase">Prodi</label>
                      <input required className="w-full bg-white border border-cyan-100 p-2 rounded-lg text-sm font-bold outline-none" value={form.studyProgram} onChange={e => setForm({ ...form, studyProgram: e.target.value })} />
                    </div>
                  </div>
                </div>
              )}

              {form.alumniStatus === 'Kerja' && (
                <div className="p-4 bg-emerald-50 border border-emerald-100 rounded-2xl space-y-4 animate-in slide-in-from-top-2">
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-emerald-400 uppercase">Perusahaan / Instansi</label>
                    <input required className="w-full bg-white border border-emerald-100 p-2 rounded-lg text-sm font-bold outline-none" value={form.companyName} onChange={e => setForm({ ...form, companyName: e.target.value })} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-black text-emerald-400 uppercase">Jabatan</label>
                    <input required className="w-full bg-white border border-emerald-100 p-2 rounded-lg text-sm font-bold outline-none" value={form.workUnit} onChange={e => setForm({ ...form, workUnit: e.target.value })} />
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4 sticky bottom-0 bg-white">
                <button type="button" onClick={() => { setIsAddModalOpen(false); setIsEditModalOpen(false); }} className="flex-1 py-4 text-sm font-bold text-slate-400 uppercase tracking-widest">Batal</button>
                <button type="submit" className={`flex-[2] py-4 rounded-2xl text-xs font-black uppercase tracking-widest shadow-xl transition-all text-white ${isEditModalOpen ? 'bg-teal-600 shadow-teal-100' : 'bg-amber-600 shadow-amber-100'}`}>
                  {isEditModalOpen ? 'Simpan Data' : 'Tambah Alumni'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AlumniList;
