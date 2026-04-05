
import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Assignment, GuidanceMaterial, Rombel, Student, UserRole, DCMSubmission, QuestionnaireSubmission, SociometrySession, SatisfactionFeedback, Teacher } from '../types';
import { ICONS } from '../constants';

interface AssignmentManagementProps {
  assignments: Assignment[];
  setAssignments: React.Dispatch<React.SetStateAction<Assignment[]>>;
  materials: GuidanceMaterial[];
  rombels: Rombel[];
  students: Student[];
  notify: (msg: string, type?: 'success' | 'error' | 'info') => void;
  userRole?: UserRole;
  currentUserId?: string;
  dcmSubmissions?: DCMSubmission[];
  questionnaireSubmissions?: QuestionnaireSubmission[];
  sociometrySessions?: SociometrySession[];
  satisfactionFeedbacks?: SatisfactionFeedback[];
  teachers?: Teacher[];
}

const AssignmentManagement: React.FC<AssignmentManagementProps> = ({
  assignments, setAssignments, materials, rombels, students, notify, userRole, currentUserId,
  dcmSubmissions = [], questionnaireSubmissions = [], sociometrySessions = [], satisfactionFeedbacks = [],
  teachers = []
}) => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedRombel, setSelectedRombel] = useState('Semua');
  const [viewResultsId, setViewResultsId] = useState<string | null>(null); // State to view results for a specific assignment

  const getInitials = (name: string) => {
    if (!name) return '-';
    return name.trim().split(/\s+/).map(w => w[0].toUpperCase()).join('.') + '.';
  };

  const isStudent = userRole === 'student';
  const [activeTab, setActiveTab] = useState<'Aktif' | 'Selesai'>('Aktif');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const canManage = userRole === 'counselor' || userRole === 'super_admin';

  // State for Create/Edit Modal
  const [formData, setFormData] = useState<Partial<Assignment>>({
    title: '',
    category: 'Pribadi',
    type: 'General',
    instructions: '',
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    targetType: 'Rombel',
    targetId: '',
    materialId: '',
    status: 'Aktif'
  });

  // --- LOGIKA IDENTIFIKASI KELAS BINAAN (UNTUK KONSELOR) ---
  const managedRombelIds = useMemo(() => {
    if (userRole !== 'counselor' || !currentUserId) return new Set<string>(rombels.map(r => r.id));
    
    const myProfile = teachers.find(t => t.id === currentUserId);
    if (!myProfile) return new Set<string>();

    const ids = new Set<string>();
    // 1. Berdasarkan homeroomTeacherId (Wali Kelas)
    rombels.filter(r => r.homeroomTeacherId === myProfile.id).forEach(r => ids.add(r.id));

    // 2. Berdasarkan Tingkat (Konselor)
    const gradeMatch = myProfile.assignment.match(/Tingkat (X|XI|XII)/i);
    if (gradeMatch) {
      const targetGrade = gradeMatch[1].toUpperCase();
      rombels.filter(r => r.grade === targetGrade).forEach(r => ids.add(r.id));
    }

    return ids;
  }, [userRole, currentUserId, teachers, rombels]);

  const accessibleRombels = useMemo(() => {
    if (userRole === 'super_admin') return rombels;
    return rombels.filter(r => managedRombelIds.has(r.id));
  }, [userRole, rombels, managedRombelIds]);

  const filteredAssignments = assignments.filter(a => {
    const matchesSearch = a.title.toLowerCase().includes(searchTerm.toLowerCase());

    // --- LOGIKA FILTER UNTUK SISWA ---
    if (isStudent && currentUserId) {
      const student = students.find(s => s.id === currentUserId);
      if (!student) return false; // Safety check

      let isTargetMatch = false;

      // 1. Cek Target Individu (Langsung ID Siswa)
      if (a.targetType === 'Individu' && a.targetId === currentUserId) {
        isTargetMatch = true;
      }
      // 2. Cek Target Rombel (Kelas Siswa)
      else if (a.targetType === 'Rombel') {
        const targetRombelObj = rombels.find(r => r.id === a.targetId);

        if (targetRombelObj) {
          // Normalisasi Grade (misal: "XII" vs "xii ")
          const sGrade = student.grade.trim().toUpperCase();
          const rGrade = targetRombelObj.grade.trim().toUpperCase();

          // Normalisasi Nama Kelas (misal: "MIPA 1" vs "MIPA 01")
          // Ambil suffix kelas dari rombel dengan menghapus Grade di depannya
          const rSuffixRaw = targetRombelObj.name.replace(new RegExp(`^${rGrade}\\s*`, 'i'), '').trim();

          const normalize = (str: string) => str.toUpperCase().replace(/\s+/g, ' ').replace(/\b0+(\d)/g, '$1').trim();

          const sClassNorm = normalize(student.class);
          const rClassNorm = normalize(rSuffixRaw);

          if (sGrade === rGrade && sClassNorm === rClassNorm) {
            isTargetMatch = true;
          }
        }
      }

      if (!isTargetMatch) return false;

      let isCompleted = false;
      if (a.type === 'MBTI' || a.type === 'SQ' || a.type === 'EQ' || a.type === 'AQ' || a.type === 'General') {
        isCompleted = questionnaireSubmissions.some(s => s.assignmentId === a.id && s.studentId === currentUserId);
      } else if (a.type === 'DCM') {
        isCompleted = dcmSubmissions.some(s => s.studentId === currentUserId);
      } else if (a.type === 'Sociometry') {
        isCompleted = sociometrySessions.some(s => s.rombelId === a.targetId && s.choices && s.choices[currentUserId]);
      } else if (a.type === 'Satisfaction') {
        isCompleted = satisfactionFeedbacks.some(s => s.studentId === currentUserId && new Date(s.date).toDateString() === new Date().toDateString());
      }

      if (activeTab === 'Aktif') {
        return !isCompleted && a.status === 'Aktif' && matchesSearch;
      } else {
        return isCompleted && matchesSearch;
      }
    }

    // --- LOGIKA FILTER UNTUK KONSELOR/ADMIN ---
    // 2. Filter Berdasarkan Kelas yang Dipilih
    if (selectedRombel !== 'Semua') {
      if (a.targetType === 'Rombel') {
        if (a.targetId !== selectedRombel) return false;
      } else {
        const targetStudent = students.find(s => s.id === a.targetId);
        if (!targetStudent) return false;
        
        const selectedRombelObj = rombels.find(r => r.id === selectedRombel);
        if (!selectedRombelObj) return false;

        const normalize = (str: string) => str.toUpperCase().replace(/\s+/g, ' ').replace(/\b0+(\d)/g, '$1').trim();
        const rGrade = selectedRombelObj.grade.trim().toUpperCase();
        const rSuffix = normalize(selectedRombelObj.name.replace(new RegExp(`^${rGrade}\\s*`, 'i'), '').trim());
        
        if (targetStudent.grade.trim().toUpperCase() !== rGrade || normalize(targetStudent.class) !== rSuffix) {
          return false;
        }
      }
    }

    // 3. Filter Hak Akses Konselor (Hanya lihat kelas binaan)
    if (userRole === 'counselor') {
      if (a.targetType === 'Rombel') {
        return managedRombelIds.has(a.targetId);
      } else if (a.targetType === 'Individu') {
        const student = students.find(s => s.id === a.targetId);
        if (!student) return false;
        
        return rombels.some(r => 
          managedRombelIds.has(r.id) && 
          r.grade.trim().toUpperCase() === student.grade.trim().toUpperCase() && 
          r.name.toLowerCase().includes(student.class.toLowerCase().trim())
        );
      }
    }

    return true;
  });

  const getCompletionStatus = (a: Assignment, studentId: string) => {
    if (a.type === 'MBTI' || a.type === 'SQ' || a.type === 'EQ' || a.type === 'AQ' || a.type === 'General') {
      return questionnaireSubmissions.some(s => s.assignmentId === a.id && s.studentId === studentId);
    } else if (a.type === 'DCM') {
      return dcmSubmissions.some(s => s.studentId === studentId);
    } else if (a.type === 'Sociometry') {
      return sociometrySessions.some(s => s.rombelId === a.targetId && s.choices && s.choices[studentId]);
    } else if (a.type === 'Satisfaction') {
      return satisfactionFeedbacks.some(s => s.studentId === studentId && new Date(s.date).toDateString() === new Date().toDateString());
    }
    return false;
  };

  // Reset form saat membuka modal tambah baru
  const handleOpenCreate = () => {
    setEditingId(null);
    setFormData({
      title: '', category: 'Pribadi', type: 'General', instructions: '',
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      targetType: 'Rombel', targetId: '', materialId: '', status: 'Aktif'
    });
    setIsModalOpen(true);
  };

  // Muat data ke form saat edit
  const handleEdit = (assignment: Assignment) => {
    setEditingId(assignment.id);
    setFormData({
      title: assignment.title,
      category: assignment.category,
      type: assignment.type,
      instructions: assignment.instructions,
      dueDate: assignment.dueDate,
      targetType: assignment.targetType,
      targetId: assignment.targetId,
      materialId: assignment.materialId || '',
      status: assignment.status
    });
    setIsModalOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.targetId) {
      notify("Judul dan Target wajib diisi.", "error");
      return;
    }

    if (editingId) {
      // UPDATE EXISTING
      setAssignments(prev => prev.map(a => a.id === editingId ? {
        ...a,
        ...formData,
        // Pastikan field mandatory terisi
        title: formData.title!,
        category: formData.category as any,
        type: formData.type as any,
        instructions: formData.instructions || '',
        dueDate: formData.dueDate!,
        targetType: formData.targetType as any,
        targetId: formData.targetId!,
      } : a));
      notify("Tugas berhasil diperbarui.");
    } else {
      // CREATE NEW
      const newAssignment: Assignment = {
        id: `assign-${Date.now()}`,
        title: formData.title!,
        category: formData.category as any,
        type: formData.type as any,
        instructions: formData.instructions || '',
        dueDate: formData.dueDate!,
        targetType: formData.targetType as any,
        targetId: formData.targetId!,
        materialId: formData.materialId,
        status: 'Aktif',
        dateCreated: new Date().toISOString()
      };
      setAssignments(prev => [newAssignment, ...prev]);
      notify("Tugas berhasil diterbitkan.");
    }

    setIsModalOpen(false);
    setEditingId(null);
    setFormData({
      title: '',
      category: 'Pribadi',
      type: 'General',
      instructions: '',
      dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
      targetType: 'Rombel',
      targetId: '',
      materialId: '',
      status: 'Aktif'
    });
  };

  const handleMarkComplete = (id: string) => {
    if (confirm("Tandai tugas ini sebagai selesai?")) {
      setAssignments(prev => prev.map(a => a.id === id ? { ...a, status: 'Selesai' } : a));
      notify("Status tugas diperbarui.");
    }
  };

  const handleDelete = (id: string) => {
    if (confirm("Hapus tugas ini? Data yang terkait mungkin akan hilang.")) {
      setAssignments(prev => prev.filter(a => a.id !== id));
      notify("Tugas dihapus.");
    }
  };

  const getTargetName = (type: string, id: string) => {
    if (type === 'Rombel') return rombels.find(r => r.id === id)?.name || 'Kelas Tidak Ditemukan';
    return students.find(s => s.id === id)?.name || 'Siswa Tidak Ditemukan';
  };

  const handleNavigateToTask = (assign: Assignment) => {
    if (assign.type === 'DCM') {
      navigate('/dcm');
    } else if (assign.type === 'Sociometry') {
      navigate('/sociometry');
    } else if (assign.type === 'Satisfaction') {
      navigate('/satisfaction-input');
    } else {
      navigate(`/fill-questionnaire/${assign.id}`);
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Manajemen & Tugas Angket</h2>
          <p className="text-slate-500 text-sm">{isStudent ? 'Daftar tugas dan instrumen yang perlu Anda selesaikan.' : 'Distribusikan materi bimbingan dan instrumen asesmen kepada siswa.'}</p>
        </div>
        {canManage && (
          <button onClick={handleOpenCreate} className="bg-teal-600 text-white px-6 py-3 rounded-2xl text-xs font-black uppercase tracking-widest hover:bg-teal-700 shadow-xl shadow-teal-100 transition-all flex items-center gap-2 active:scale-95">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><path d="M12 5v14M5 12h14" /></svg>
            Buat Tugas Baru
          </button>
        )}
      </header>

      <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white p-4 rounded-[2rem] border shadow-sm">
        <div className="flex flex-wrap gap-2">
          <div className="flex gap-2 p-1 bg-slate-100 rounded-xl">
            <button onClick={() => { setActiveTab('Aktif'); setViewResultsId(null); }} className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'Aktif' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Aktif</button>
            <button onClick={() => { setActiveTab('Selesai'); setViewResultsId(null); }} className={`px-6 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all ${activeTab === 'Selesai' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}>Selesai</button>
          </div>
          
          {canManage && (
            <select 
              className="bg-slate-100 border-none rounded-xl px-4 py-2 text-[10px] font-black uppercase tracking-widest text-slate-600 outline-none focus:ring-2 focus:ring-teal-100"
              value={selectedRombel}
              onChange={(e) => setSelectedRombel(e.target.value)}
            >
              <option value="Semua">{userRole === 'super_admin' ? 'Semua Kelas' : 'Semua Kelas Binaan'}</option>
              {accessibleRombels.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
            </select>
          )}
        </div>

        <div className="relative w-full md:w-72">
          <svg className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" /></svg>
          <input type="text" placeholder="Cari tugas..." className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border rounded-xl text-xs font-bold outline-none focus:ring-2 focus:ring-teal-100" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {filteredAssignments.map(assign => {
          const material = materials.find(m => m.id === assign.materialId);
          const isViewingResults = viewResultsId === assign.id;
          
          // Get students for this assignment
          const targetStudents = assign.targetType === 'Rombel' 
            ? students.filter(s => {
                const rombel = rombels.find(r => r.id === assign.targetId);
                if (!rombel) return false;
                const rGrade = rombel.grade.trim().toUpperCase();
                const rSuffixRaw = rombel.name.replace(new RegExp(`^${rGrade}\\s*`, 'i'), '').trim();
                const normalize = (str: string) => str.toUpperCase().replace(/\s+/g, ' ').replace(/\b0+(\d)/g, '$1').trim();
                return s.grade.trim().toUpperCase() === rGrade && normalize(s.class) === normalize(rSuffixRaw);
              })
            : students.filter(s => s.id === assign.targetId);

          const completedCount = targetStudents.filter(s => getCompletionStatus(assign, s.id)).length;

          return (
            <div key={assign.id} className="space-y-4">
              <div className={`bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-lg transition-all flex flex-col md:flex-row items-start md:items-center gap-6 group relative overflow-hidden ${assign.status === 'Selesai' ? 'border-teal-200' : ''}`}>
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 ${assign.type === 'DCM' || assign.type === 'Sociometry' ? 'bg-rose-500' : 'bg-teal-500'}`}>
                  {assign.type === 'DCM' ? <ICONS.DCM /> : assign.type === 'Sociometry' ? <ICONS.Sociometry /> : <ICONS.Assignments />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap gap-2 mb-2">
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-black uppercase tracking-widest">{assign.category}</span>
                    <span className="px-2 py-0.5 bg-slate-100 text-slate-500 rounded text-[9px] font-black uppercase tracking-widest">{assign.type}</span>
                    {assign.targetType && <span className="px-2 py-0.5 bg-cyan-50 text-cyan-600 rounded text-[9px] font-black uppercase tracking-widest">To: {getTargetName(assign.targetType, assign.targetId)}</span>}
                    {canManage && <span className="px-2 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[9px] font-black uppercase tracking-widest">{completedCount} / {targetStudents.length} Selesai</span>}
                  </div>
                  <h3 className="text-lg font-bold text-slate-800 truncate">{assign.title}</h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-1">{assign.instructions || (material ? `Materi: ${material.title}` : 'Tidak ada instruksi khusus.')}</p>
                  <p className="text-[10px] font-bold text-rose-500 mt-2 uppercase tracking-wide">Deadline: {new Date(assign.dueDate).toLocaleDateString('id-ID')}</p>
                </div>
                <div className="flex items-center gap-3 w-full md:w-auto mt-4 md:mt-0">
                  {isStudent ? (
                    <button
                      onClick={() => handleNavigateToTask(assign)}
                      disabled={activeTab === 'Selesai'}
                      className={`px-8 py-4 ${activeTab === 'Selesai' ? 'bg-slate-200 text-slate-400 cursor-not-allowed shadow-none' : 'bg-teal-600 text-white shadow-xl shadow-teal-200 hover:bg-teal-700 active:scale-95'} rounded-2xl text-xs font-black uppercase tracking-widest transition-all  flex-1 md:flex-none text-center`}
                    >
                      {activeTab === 'Selesai' ? 'Sudah Dikerjakan' : 'Kerjakan Sekarang'}
                    </button>
                  ) : canManage ? (
                    <div className="flex gap-2">
                      <button 
                        onClick={() => setViewResultsId(isViewingResults ? null : assign.id)} 
                        className={`p-3 rounded-xl transition-colors ${isViewingResults ? 'bg-teal-600 text-white' : 'bg-teal-50 text-teal-600 hover:bg-teal-100'}`}
                        title="Lihat Hasil Siswa"
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
                      </button>
                      <button onClick={() => handleEdit(assign)} className="p-3 bg-amber-50 text-amber-600 rounded-xl hover:bg-amber-100 transition-colors" title="Edit Tugas">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z" /></svg>
                      </button>
                      {assign.status === 'Aktif' && (
                        <button onClick={() => handleMarkComplete(assign.id)} className="p-3 bg-emerald-50 text-emerald-600 rounded-xl hover:bg-emerald-100 transition-colors" title="Tandai Selesai">
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                        </button>
                      )}
                      <button onClick={() => handleDelete(assign.id)} className="p-3 bg-rose-50 text-rose-600 rounded-xl hover:bg-rose-100 transition-colors" title="Hapus Tugas">
                        <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                      </button>
                    </div>
                  ) : isStudent && activeTab === 'Selesai' ? (
                    <button 
                      onClick={() => setViewResultsId(isViewingResults ? null : assign.id)} 
                      className={`p-3 rounded-xl transition-colors ${isViewingResults ? 'bg-indigo-600 text-white' : 'bg-indigo-50 text-indigo-600 hover:bg-indigo-100'}`}
                      title="Lihat Hasil Saya"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                    </button>
                  ) : null}
                </div>
              </div>

              {/* Individual Result or Student Results Table */}
              {(isViewingResults) && (
                <div className="bg-slate-50 rounded-[2rem] border border-slate-100 p-6 animate-in slide-in-from-top-4 duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-xs font-black text-slate-800 uppercase tracking-widest">
                      {isStudent ? 'Hasil Tugas Saya' : `Detail Pelaksanaan Siswa - ${assign.title}`}
                    </h4>
                    {!isStudent && <span className="text-[10px] font-bold text-slate-400">{completedCount} dari {targetStudents.length} siswa telah menyelesaikan.</span>}
                  </div>
                  
                  {isStudent ? (
                    <div className="bg-white p-6 rounded-3xl border border-indigo-100 shadow-sm relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50 rounded-bl-full -mr-8 -mt-8 opacity-50" />
                       <p className="text-xs font-bold text-slate-700 mb-3 flex items-center gap-2">
                         Status: <span className="bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded text-[9px] uppercase font-black">Selesai ✅</span>
                       </p>
                       <div className="space-y-4 relative z-10">
                          {assign.type === 'MBTI' && questionnaireSubmissions.find(s => s.assignmentId === assign.id && s.studentId === currentUserId)?.mbtiResult && (
                             <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Tipe Kepribadian Anda</p>
                                <p className="text-2xl font-black text-indigo-700 italic">{questionnaireSubmissions.find(s => s.assignmentId === assign.id && s.studentId === currentUserId)?.mbtiResult}</p>
                             </div>
                          )}
                          {(assign.type === 'SQ' || assign.type === 'EQ' || assign.type === 'AQ') && (
                             <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                                <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Skor {assign.type}</p>
                                <p className="text-2xl font-black text-indigo-700">
                                  {assign.type === 'SQ' ? questionnaireSubmissions.find(s => s.assignmentId === assign.id && s.studentId === currentUserId)?.sqScore :
                                   assign.type === 'EQ' ? questionnaireSubmissions.find(s => s.assignmentId === assign.id && s.studentId === currentUserId)?.eqScore :
                                   questionnaireSubmissions.find(s => s.assignmentId === assign.id && s.studentId === currentUserId)?.aqScore}
                                </p>
                             </div>
                          )}
                          <p className="text-[10px] text-slate-400 font-medium italic">
                            Informasi lebih detail mengenai hasil instrumen ini dapat Anda lihat di halaman <span className="text-indigo-600 font-bold">Profil Saya</span> atau hubungi <span className="text-indigo-600 font-bold">Konselor</span> Anda.
                          </p>
                       </div>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {targetStudents.length > 0 ? targetStudents.map(student => {
                        const done = getCompletionStatus(assign, student.id);
                        return (
                          <div key={student.id} className="bg-white p-3 rounded-xl border border-slate-100 flex items-center justify-between shadow-sm">
                            <div className="flex items-center gap-2">
                               <div className={`w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs ${done ? 'bg-emerald-50 text-emerald-600' : 'bg-slate-50 text-slate-400'}`}>
                                 {getInitials(student.name).charAt(0)}
                               </div>
                               <div className="min-w-0">
                                 <p className="text-[10px] font-bold text-slate-800 truncate">{getInitials(student.name)}</p>
                                 <p className="text-[8px] text-slate-400 font-medium">-</p>
                               </div>
                            </div>
                            <div className={`px-2 py-0.5 rounded text-[7px] font-black uppercase ${done ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-300'}`}>
                              {done ? 'Selesai' : 'Belum'}
                            </div>
                          </div>
                        );
                      }) : (
                        <p className="col-span-full py-4 text-center text-[10px] font-bold text-slate-400 italic">Tidak ada siswa yang terdaftar dalam target ini.</p>
                      )}
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
        {filteredAssignments.length === 0 && (
          <div className="py-20 text-center bg-white rounded-[2.5rem] border border-dashed border-slate-200">
            <p className="text-slate-400 italic text-sm font-medium">Tidak ada tugas dalam kategori ini.</p>
            {isStudent && (
              <p className="text-[10px] text-slate-300 mt-2">Pastikan Anda terdaftar di kelas yang benar.</p>
            )}
          </div>
        )}
      </div>

      {isModalOpen && canManage && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-[2.5rem] w-full max-w-lg shadow-2xl overflow-hidden border border-white/20 flex flex-col max-h-[90vh]">
            <header className={`p-8 ${editingId ? 'bg-amber-600' : 'bg-teal-600'} text-white shrink-0`}>
              <h3 className="text-xl font-black uppercase tracking-tight italic">{editingId ? 'Edit Tugas' : 'Buat Penugasan Baru'}</h3>
              <p className="text-white/80 text-xs mt-1">Distribusikan angket atau materi ke siswa.</p>
            </header>
            <form onSubmit={handleSave} className="p-8 space-y-5 overflow-y-auto custom-scrollbar">
              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Judul Tugas</label>
                <input autoFocus required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-4 focus:ring-teal-100" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Tipe Instrumen</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none" value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value as any })}>
                    <option value="General">Tugas Umum / Materi</option>
                    <option value="DCM">Asesmen DCM</option>
                    <option value="Sociometry">Asesmen Sosiometri</option>
                    <option value="MBTI">Tes MBTI</option>
                    <option value="SQ">Tes SQ</option>
                    <option value="EQ">Tes EQ</option>
                    <option value="AQ">Tes AQ</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Batas Waktu</label>
                  <input type="date" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none" value={formData.dueDate} onChange={e => setFormData({ ...formData, dueDate: e.target.value })} />
                </div>
              </div>

              {formData.type === 'General' && (
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Tautkan Materi / Modul (Opsional)</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none" value={formData.materialId} onChange={e => setFormData({ ...formData, materialId: e.target.value })}>
                    <option value="">-- Tidak Ada Materi --</option>
                    {materials.map(m => <option key={m.id} value={m.id}>{m.title}</option>)}
                  </select>
                </div>
              )}

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Target Distribusi</label>
                <div className="flex p-1 bg-slate-100 rounded-xl mb-2">
                  <button type="button" onClick={() => { setFormData({ ...formData, targetType: 'Rombel', targetId: '' }); }} className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase ${formData.targetType === 'Rombel' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-400'}`}>Satu Kelas</button>
                  <button type="button" onClick={() => { setFormData({ ...formData, targetType: 'Individu', targetId: '' }); }} className={`flex-1 py-2 rounded-lg text-[9px] font-black uppercase ${formData.targetType === 'Individu' ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-400'}`}>Satu Siswa</button>
                </div>
                <select required className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-bold outline-none" value={formData.targetId} onChange={e => setFormData({ ...formData, targetId: e.target.value })}>
                  <option value="">-- Pilih Target --</option>
                  {formData.targetType === 'Rombel'
                    ? accessibleRombels.map(r => <option key={r.id} value={r.id}>{r.name}</option>)
                    : students.filter(s => s.status === 'Aktif' && (userRole === 'super_admin' || (rombels.find(r => r.grade === s.grade && r.name.includes(s.class)) && managedRombelIds.has(rombels.find(r => r.grade === s.grade && r.name.includes(s.class))!.id)))).map(s => <option key={s.id} value={s.id}>{s.name} ({s.grade}-{s.class})</option>)
                  }
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest px-1">Instruksi Tambahan</label>
                <textarea className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium h-24 resize-none outline-none" placeholder="Catatan untuk siswa..." value={formData.instructions} onChange={e => setFormData({ ...formData, instructions: e.target.value })} />
              </div>

              <div className="flex gap-4 pt-4 border-t border-slate-50">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 text-sm font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600">Batal</button>
                <button type="submit" className={`flex-[2] py-3 text-white rounded-xl text-xs font-black uppercase tracking-widest shadow-xl transition-all active:scale-95 ${editingId ? 'bg-amber-600 hover:bg-amber-700' : 'bg-teal-600 hover:bg-teal-700'}`}>
                  {editingId ? 'Simpan Perubahan' : 'Terbitkan Tugas'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AssignmentManagement;
