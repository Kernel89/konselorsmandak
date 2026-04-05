import React, { useState, useMemo } from 'react';
import { Student, Rombel, SchoolProfile, Teacher, CounselorProfileData, UserSession, TeachingSlot } from '../types';
import { jsPDF } from 'jspdf';
import autoTable from 'jspdf-autotable';
import { drawLetterhead } from '../utils/pdfHelper';
import StudentBioReport from './StudentBioReport';

interface StudentCareBookProps {
  students: Student[];
  rombels: Rombel[];
  schoolProfile: SchoolProfile;
  teachers: Teacher[];
  counselorProfile: CounselorProfileData;
  notify: (msg: string, type?: 'success' | 'error' | 'info') => void;
  currentUser: UserSession | null;
  schedule: TeachingSlot[];
}

const StudentCareBook: React.FC<StudentCareBookProps> = ({ students, rombels, schoolProfile, teachers, counselorProfile, notify, currentUser, schedule }) => {


  const [activeTab, setActiveTab] = useState<'Search' | 'Report'>('Search');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrade, setSelectedGrade] = useState('Semua');
  const [selectedClass, setSelectedClass] = useState('Semua');
  const [viewingStudent, setViewingStudent] = useState<Student | null>(null);
  
  const activeStudents = useMemo(() => students.filter(s => s.status === 'Aktif'), [students]);
  const grades = useMemo(() => ['Semua', ...Array.from(new Set(activeStudents.map(s => s.grade))).sort()], [activeStudents]);
  
  const classes = useMemo(() => {
    if (selectedGrade === 'Semua') return ['Semua'];
    const classNames = activeStudents
      .filter(s => s.grade === selectedGrade)
      .map(s => s.class);
    return ['Semua', ...Array.from(new Set(classNames)).sort()];
  }, [activeStudents, selectedGrade]);

  const filteredStudents = activeStudents.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         (s.nis || '').includes(searchTerm);
    const matchesGrade = selectedGrade === 'Semua' || s.grade === selectedGrade;
    const matchesClass = selectedClass === 'Semua' || s.class === selectedClass;
    return matchesSearch && matchesGrade && matchesClass;
  });

  const handlePrintBiodata = (student: Student) => {
    const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
    
    const startY = drawLetterhead(doc, schoolProfile, 'p');

    // Judul Dokumen
    doc.setFontSize(14); doc.setFont("times", "bold");
    doc.text("BUKU SISWA ASUH (BIODATA SISWA)", 105, startY + 5, { align: 'center' });

    let yPos = startY + 18;
    const addSection = (title: string) => {
        doc.setFontSize(11); doc.setFont("times", "bold");
        doc.setFillColor(240, 240, 240);
        doc.rect(15, yPos, 180, 7, 'F');
        doc.text(title, 20, yPos + 5);
        yPos += 12;
    };

    // A. KETERANGAN PRIBADI
    addSection("A. KETERANGAN PRIBADI");

    const photoY = yPos - 4; 
    const photoH = 40;
    const photoBottomY = photoY + photoH;

    if (student.photo) {
        try {
            doc.addImage(student.photo, 'JPEG', 160, photoY, 30, photoH);
        } catch (e) {
            doc.rect(160, photoY, 30, photoH);
            doc.setFontSize(8); doc.text("Foto", 175, photoY + 20, { align: 'center' });
        }
    } else {
        doc.rect(160, photoY, 30, photoH);
        doc.setFontSize(8); doc.text("3x4", 175, photoY + 20, { align: 'center' });
    }

    const addField = (label: string, value: string) => {
        doc.setFontSize(10); doc.setFont("times", "normal");
        doc.text(label, 20, yPos);
        doc.text(":", 60, yPos);
        
        const isBesidePhoto = (yPos >= photoY) && (yPos <= photoBottomY);
        const maxWidth = isBesidePhoto ? 90 : 130; 
        
        const splitText = doc.splitTextToSize(value || '-', maxWidth);
        doc.text(splitText, 65, yPos);
        yPos += (splitText.length * 5) + 2;
    };

    addField("1. Nama Lengkap", student.name);
    addField("2. Nama Panggilan", student.nickname || '-');
    addField("3. Jenis Kelamin", student.gender || '-');
    addField("4. Tempat, Tgl Lahir", `${student.birthPlace || '-'}, ${student.birthDate ? new Date(student.birthDate).toLocaleDateString('id-ID') : '-'}`);
    addField("5. Agama", student.religion || '-');
    addField("6. Anak ke-", student.birthOrder ? `${student.birthOrder}` : '-');
    addField("7. Status Keluarga", student.familyStatus || '-');
    addField("8. Sekolah Asal", student.juniorHighOrigin || '-');
    addField("9. Diterima Kelas X", student.acceptedClassX || '-');
    addField("10. No. Telepon / WA", student.phone || '-');
    addField("11. Email / Akun", student.email || '-');

    yPos += 3;
    addSection("B. TEMPAT TINGGAL SISWA");
    addField("1. Alamat Lengkap", student.address || '-');
    
    yPos += 3;
    if (yPos > 240) { doc.addPage(); yPos = 20; }
    addSection("C. DATA ORANG TUA / WALI");
    
    doc.setFont("times", "bold"); doc.text("Ayah Kandung", 20, yPos); yPos += 6;
    addField("   Nama", student.fatherName || '-');
    addField("   Pekerjaan", student.fatherJob || '-');
    addField("   No. Telepon", student.fatherPhone || '-');
    addField("   Alamat", student.fatherAddress || 'Sama dengan siswa');

    yPos += 3;
    doc.setFont("times", "bold"); doc.text("Ibu Kandung", 20, yPos); yPos += 6;
    addField("   Nama", student.motherName || '-');
    addField("   Pekerjaan", student.motherJob || '-');
    addField("   No. Telepon", student.motherPhone || '-');
    addField("   Alamat", student.motherAddress || 'Sama dengan siswa');

    if (student.hasGuardian) {
        yPos += 3;
        doc.setFont("times", "bold"); doc.text("Wali", 20, yPos); yPos += 6;
        addField("   Nama", student.guardianName || '-');
        addField("   Pekerjaan", student.guardianJob || '-');
        addField("   No. Telepon", student.guardianPhone || '-');
        addField("   Alamat", student.guardianAddress || '-');
    }

    if (yPos > 240) { doc.addPage(); yPos = 30; } else { yPos += 20; }
    
    const dateStr = `${schoolProfile.city || 'Tempat'}, ${new Date().toLocaleDateString('id-ID', {day: 'numeric', month: 'long', year: 'numeric'})}`;
    doc.text(dateStr, 140, yPos);
    doc.text("Guru BK / Konselor,", 140, yPos + 5);
    doc.setFont("times", "bold");
    doc.text(counselorProfile.name || schoolProfile.counselorName, 140, yPos + 30);
    doc.setFont("times", "normal");
    doc.text(`NIP. ${counselorProfile.nip || schoolProfile.counselorNip}`, 140, yPos + 35);

    doc.save(`Biodata_${Date.now()}.pdf`);
    notify("Lembar buku siswa berhasil diunduh.", "success");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-6 no-print">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Siswa Asuh</h2>
          <p className="text-slate-500 text-sm font-medium">Rekapitulasi biodata lengkap peserta didik aktif.</p>
        </div>
        <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl">
            <button 
                onClick={() => setActiveTab('Search')}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'Search' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
            >
                Cari Siswa
            </button>
            <button 
                onClick={() => setActiveTab('Report')}
                className={`px-6 py-2 rounded-xl text-sm font-bold transition-all ${activeTab === 'Report' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
            >
                Laporan Kelas
            </button>
        </div>
      </header>

      {activeTab === 'Search' ? (
        <>
            <div className="bg-white p-6 rounded-[2.5rem] border border-slate-100 shadow-sm space-y-6 no-print">
                <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
                    <div className="flex gap-2 w-full md:w-auto">
                    <select 
                        className="bg-slate-50 border border-slate-200 text-slate-700 text-sm font-bold rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-100"
                        value={selectedGrade}
                        onChange={(e) => { setSelectedGrade(e.target.value); setSelectedClass('Semua'); }}
                    >
                        {grades.map(g => <option key={g} value={g}>{g === 'Semua' ? 'Semua Tingkat' : `Kelas ${g}`}</option>)}
                    </select>
                    <select 
                        className="bg-slate-50 border border-slate-200 text-slate-700 text-sm font-bold rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-100"
                        value={selectedClass}
                        onChange={(e) => setSelectedClass(e.target.value)}
                        disabled={selectedGrade === 'Semua'}
                    >
                        <option value="Semua">Semua Kelas</option>
                        {classes.filter(c => c !== 'Semua').map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                    </div>
                    <div className="relative w-full md:w-80">
                    <svg className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                    <input 
                        type="text" 
                        placeholder="Cari nama atau NIS..." 
                        className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-bold outline-none focus:ring-2 focus:ring-indigo-100 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 no-print">
                {filteredStudents.map(student => (
                <div key={student.id} onClick={() => setViewingStudent(student)} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all cursor-pointer group flex items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-slate-100 border-2 border-white shadow-md overflow-hidden shrink-0 flex items-center justify-center">
                        {student.photo ? (
                            <img src={student.photo} alt={student.name} className="w-full h-full object-cover" />
                        ) : (
                            <span className="text-xl font-black text-slate-300">{student.name.charAt(0)}</span>
                        )}
                    </div>
                    <div className="min-w-0">
                        <h4 className="font-bold text-slate-800 text-sm truncate">{student.name}</h4>
                        <p className="text-[10px] font-mono text-slate-400 uppercase tracking-widest mt-0.5">{student.grade} - {student.class}</p>
                        <div className="mt-2 flex items-center gap-1 text-[9px] font-bold text-indigo-600 uppercase">
                        <span>Lihat Biodata</span>
                        <svg className="w-3 h-3 group-hover:translate-x-1 transition-transform" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
                        </div>
                    </div>
                </div>
                ))}
                {filteredStudents.length === 0 && (
                    <div className="col-span-full py-20 text-center bg-white rounded-[3rem] border border-dashed border-slate-200 text-slate-400 italic">
                        Tidak ada data siswa yang sesuai.
                    </div>
                )}
            </div>
        </>
      ) : (
        <StudentBioReport 
            students={students}
            rombels={rombels}
            schedule={schedule} 
            teachers={teachers}
            schoolProfile={schoolProfile}
            currentUser={currentUser}
            counselorProfile={counselorProfile}
            notify={notify}
        />
      )}

      {viewingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto no-print">
           <div className="bg-white rounded-[2.5rem] w-full max-w-3xl shadow-2xl overflow-hidden border border-white/20 my-8 flex flex-col max-h-[90vh]">
              <div className="bg-slate-900 p-8 text-white shrink-0 flex justify-between items-start">
                 <div>
                    <h3 className="text-2xl font-black">Lembar Buku Siswa</h3>
                    <p className="text-slate-400 text-xs mt-1">Biodata Lengkap Peserta Didik</p>
                 </div>
                 <div className="flex gap-2">
                    <button onClick={() => handlePrintBiodata(viewingStudent)} className="bg-white/20 hover:bg-white/30 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-2 transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>
                        Unduh PDF
                    </button>
                    <button onClick={() => setViewingStudent(null)} className="bg-white/10 hover:bg-white/20 p-2 rounded-xl transition-all">
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                    </button>
                 </div>
              </div>

              <div className="p-8 overflow-y-auto custom-scrollbar flex-1 bg-slate-50">
                 <div className="bg-white p-8 rounded-[2rem] border border-slate-100 shadow-sm space-y-8">
                    <div className="flex items-start gap-6 pb-6 border-b border-slate-100">
                        <div className="w-24 h-32 bg-slate-200 rounded-2xl overflow-hidden shadow-inner shrink-0">
                            {viewingStudent.photo ? (
                                <img src={viewingStudent.photo} alt={viewingStudent.name} className="w-full h-full object-cover" />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-slate-400 text-xs font-bold">No Photo</div>
                            )}
                        </div>
                        <div className="flex-1 space-y-2">
                            <h2 className="text-2xl font-black text-slate-800">{viewingStudent.name}</h2>
                            <div className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm">
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">NIS / NISN</p>
                                    <p className="font-mono text-slate-700">{viewingStudent.nis} / {viewingStudent.nisn || '-'}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Kelas Saat Ini</p>
                                    <p className="font-bold text-indigo-600">{viewingStudent.grade} - {viewingStudent.class}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Tempat, Tgl Lahir</p>
                                    <p className="text-slate-700">{viewingStudent.birthPlace || '-'}, {viewingStudent.birthDate ? new Date(viewingStudent.birthDate).toLocaleDateString('id-ID') : '-'}</p>
                                </div>
                                <div>
                                    <p className="text-[10px] font-bold text-slate-400 uppercase">Jenis Kelamin</p>
                                    <p className="text-slate-700">{viewingStudent.gender || '-'}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <section>
                            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <span className="w-8 h-1 bg-indigo-500 rounded-full"></span> Data Pribadi
                            </h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase">Agama</p>
                                    <p className="font-bold text-slate-700">{viewingStudent.religion || '-'}</p>
                                </div>
                                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase">Status dalam Keluarga</p>
                                    <p className="font-bold text-slate-700">{viewingStudent.familyStatus || '-'} (Anak ke-{viewingStudent.birthOrder || '-'})</p>
                                </div>
                                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase">Asal Sekolah (SMP)</p>
                                    <p className="font-bold text-slate-700">{viewingStudent.juniorHighOrigin || '-'}</p>
                                </div>
                                <div className="p-3 bg-slate-50 rounded-xl border border-slate-100">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase">Kontak Siswa</p>
                                    <p className="font-bold text-slate-700">{viewingStudent.phone || '-'}</p>
                                </div>
                                <div className="md:col-span-2 p-3 bg-slate-50 rounded-xl border border-slate-100">
                                    <p className="text-[9px] font-bold text-slate-400 uppercase">Alamat Lengkap</p>
                                    <p className="font-medium text-slate-700 leading-relaxed">{viewingStudent.address || '-'}</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <span className="w-8 h-1 bg-emerald-500 rounded-full"></span> Data Orang Tua / Wali
                            </h4>
                            <div className="space-y-4 text-sm">
                                <div className="p-4 bg-emerald-50/50 rounded-2xl border border-emerald-100">
                                    <p className="text-[10px] font-black text-emerald-600 uppercase mb-2">Ayah Kandung</p>
                                    <div className="grid grid-cols-2 gap-2">
                                        <p><span className="text-slate-400 text-xs">Nama:</span> <span className="font-bold">{viewingStudent.fatherName || '-'}</span></p>
                                        <p><span className="text-slate-400 text-xs">Pekerjaan:</span> <span className="font-bold">{viewingStudent.fatherJob || '-'}</span></p>
                                        <p className="col-span-2"><span className="text-slate-400 text-xs">Alamat:</span> <span className="italic">{viewingStudent.fatherAddress || 'Sama dengan siswa'}</span></p>
                                    </div>
                                </div>
                                <div className="p-4 bg-pink-50/50 rounded-2xl border border-pink-100">
                                    <p className="text-[10px] font-black text-pink-600 uppercase mb-2">Ibu Kandung</p>
                                    <div className="grid grid-cols-2 gap-2">
                                        <p><span className="text-slate-400 text-xs">Nama:</span> <span className="font-bold">{viewingStudent.motherName || '-'}</span></p>
                                        <p><span className="text-slate-400 text-xs">Pekerjaan:</span> <span className="font-bold">{viewingStudent.motherJob || '-'}</span></p>
                                        <p className="col-span-2"><span className="text-slate-400 text-xs">Alamat:</span> <span className="italic">{viewingStudent.motherAddress || 'Sama dengan siswa'}</span></p>
                                    </div>
                                </div>
                                {viewingStudent.hasGuardian && (
                                    <div className="p-4 bg-amber-50/50 rounded-2xl border border-amber-100">
                                        <p className="text-[10px] font-black text-amber-600 uppercase mb-2">Wali Murid</p>
                                        <div className="grid grid-cols-2 gap-2">
                                            <p><span className="text-slate-400 text-xs">Nama:</span> <span className="font-bold">{viewingStudent.guardianName || '-'}</span></p>
                                            <p><span className="text-slate-400 text-xs">Pekerjaan:</span> <span className="font-bold">{viewingStudent.guardianJob || '-'}</span></p>
                                            <p className="col-span-2"><span className="text-slate-400 text-xs">Alamat:</span> <span className="italic">{viewingStudent.guardianAddress || '-'}</span></p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </section>
                    </div>
                 </div>
              </div>
           </div>
        </div>
      )}
    </div>
  );
};

export default StudentCareBook;