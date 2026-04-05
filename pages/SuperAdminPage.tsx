import React, { useState } from 'react';
import { ClassReport, AttendanceLog, Student } from '../types';

interface SuperAdminPageProps {
  notify: (msg: string, type?: 'success' | 'error' | 'info') => void;
  classReports: ClassReport[];
  attendanceLogs: AttendanceLog[];
  students: Student[];
  // Add all the 'set' functions for your data states here
  setStudents: React.Dispatch<React.SetStateAction<Student[]>>;
  setTeachers: React.Dispatch<React.SetStateAction<any[]>>;
  setRombels: React.Dispatch<React.SetStateAction<any[]>>;
  setSchedule: React.Dispatch<React.SetStateAction<any[]>>;
  setAppointments: React.Dispatch<React.SetStateAction<any[]>>;
  setSessions: React.Dispatch<React.SetStateAction<any[]>>;
  setHomeVisits: React.Dispatch<React.SetStateAction<any[]>>;
  setAdvocacies: React.Dispatch<React.SetStateAction<any[]>>;
  setConferences: React.Dispatch<React.SetStateAction<any[]>>;
  setReferrals: React.Dispatch<React.SetStateAction<any[]>>;
  setMaterials: React.Dispatch<React.SetStateAction<any[]>>;
  setAssignments: React.Dispatch<React.SetStateAction<any[]>>;
  setSubmissions: React.Dispatch<React.SetStateAction<any[]>>;
  setQuestionnaireSubmissions: React.Dispatch<React.SetStateAction<any[]>>;
  setStarData: React.Dispatch<React.SetStateAction<any[]>>;
  setFeedbacks: React.Dispatch<React.SetStateAction<any[]>>;
  setSociometrySessions: React.Dispatch<React.SetStateAction<any[]>>;
  setAttendanceLogs: React.Dispatch<React.SetStateAction<any[]>>;
  setClassReports: React.Dispatch<React.SetStateAction<any[]>>;
  setMessages: React.Dispatch<React.SetStateAction<any[]>>;
}

const SuperAdminPage: React.FC<SuperAdminPageProps> = ({
  notify,
  classReports,
  attendanceLogs,
  students,
  setStudents,
  setTeachers,
  setRombels,
  setSchedule,
  setAppointments,
  setSessions,
  setHomeVisits,
  setAdvocacies,
  setConferences,
  setReferrals,
  setMaterials,
  setAssignments,
  setSubmissions,
  setQuestionnaireSubmissions,
  setStarData,
  setFeedbacks,
  setSociometrySessions,
  setAttendanceLogs,
  setClassReports,
  setMessages,
}) => {
  const [confirmationText, setConfirmationText] = useState('');
  const CONFIRMATION_PHRASE = 'HAPUS SEMUA DATA';

  const handleReconstructAttendance = () => {
    const approvedReports = classReports.filter(r => r.status === 'Approved');
    let addedCount = 0;

    const newLogs: AttendanceLog[] = [];

    approvedReports.forEach(report => {
      report.absentees.forEach(absentee => {
        const logId = `att-report-${report.id}-${absentee.studentId}`;
        const exists = attendanceLogs.some(l => l.id === logId);

        if (!exists) {
          newLogs.push({
            id: logId,
            studentId: absentee.studentId,
            slotId: `report-${report.rombelId}`,
            date: report.date,
            timestamp: new Date().toISOString(),
            status: absentee.status === 'H' ? 'Hadir' : absentee.status === 'S' ? 'Sakit' : absentee.status === 'I' ? 'Izin' : 'Alfa',
          });
          addedCount++;
        }
      });
    });

    if (newLogs.length > 0) {
      setAttendanceLogs(prev => [...prev, ...newLogs]);
      notify(`Berhasil memulihkan ${addedCount} data absensi dari laporan yang sudah disetujui.`, 'success');
    } else {
      notify('Tidak ada data absensi yang perlu dipulihkan.', 'info');
    }
  };

  const handleBackupData = async () => {
    try {
      const allLocalStorageData: { [key: string]: string } = {};
      for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        if (key) {
          allLocalStorageData[key] = localStorage.getItem(key) || '';
        }
      }

      const blob = new Blob([JSON.stringify(allLocalStorageData, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `star_prestasi_backup_${new Date().toISOString().split('T')[0]}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      notify('Data berhasil di-backup dan diunduh.', 'success');
    } catch (error) {
      console.error('Error backing up data:', error);
      notify('Gagal melakukan backup data.', 'error');
    }
  };

  const handleRestoreData = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) {
      notify('Tidak ada file yang dipilih untuk restore.', 'info');
      return;
    }

    const reader = new FileReader();
    reader.onload = async (e) => {
      try {
        const content = e.target?.result as string;
        const dataToRestore = JSON.parse(content);

        if (window.confirm('Apakah Anda yakin ingin mengembalikan data? Sistem akan dimuat ulang setelah proses selesai untuk menerapkan data baru.')) {
          // Clear existing localStorage data related to the app
          const appKeys = Object.keys(localStorage).filter(key => key.startsWith('star_'));
          appKeys.forEach(key => {
            localStorage.removeItem(key);
          });

          // Apply restored data
          for (const key in dataToRestore) {
            if (Object.prototype.hasOwnProperty.call(dataToRestore, key)) {
              localStorage.setItem(key, dataToRestore[key]);
            }
          }

          notify('Data berhasil dipulihkan. Sistem sedang dimuat ulang...', 'success');
          setTimeout(() => {
            window.location.reload();
          }, 1500);
        }
      } catch (error) {
        console.error('Error restoring data:', error);
        notify('Gagal memulihkan data. Pastikan file adalah JSON yang valid.', 'error');
      }
    };
    reader.readAsText(file);
  };

  const handleDeleteAllData = async () => {
    if (confirmationText === CONFIRMATION_PHRASE) {
      // Auto backup first before deleting
      await handleBackupData();

      // Reset data states except preserved ones:
      // Preserved: Manajemen User (appUsers), Pusat Karir (universities, etc), 
      // Tracer Alumni (students with status 'Alumni'), Info Pengembang (devBioData), 
      // Materi & Modul (materials), Konfigurasi Sekolah (schoolProfile, gradesConfig, quotes)

      setStudents(prev => prev.filter(s => s.status === 'Alumni'));
      setTeachers([]);
      setRombels([]);
      setSchedule([]);
      setAppointments([]);
      setSessions([]);
      setHomeVisits([]);
      setAdvocacies([]);
      setConferences([]);
      setReferrals([]);
      // setMaterials([]); // Preserved: Materi & Modul
      setAssignments([]);
      setSubmissions([]);
      setQuestionnaireSubmissions([]);
      setStarData([]);
      setFeedbacks([]);
      setSociometrySessions([]);
      setAttendanceLogs([]);
      setClassReports([]);
      setMessages([]);

      localStorage.removeItem('star_forumPosts');

      notify('Data aplikasi telah direset. Sistem sedang dimuat ulang untuk membersihkan memori...', 'success');
      setConfirmationText('');
      setTimeout(() => {
        window.location.reload();
      }, 1500);
    } else {
      notify('Teks konfirmasi tidak cocok. Aksi dibatalkan.', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <header>
        <h2 className="text-3xl font-black text-slate-900 tracking-tight">Super Admin</h2>
        <p className="text-slate-500 text-sm">Pengaturan dan aksi berbahaya untuk Super Counselor.</p>
      </header>

      <div className="bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <h3 className="text-xl font-bold text-slate-800">Data Recovery</h3>
        <p className="text-slate-500 text-sm mt-1">Gunakan fitur ini jika data absensi hilang namun laporan kelas masih ada.</p>

        <div className="mt-6 space-y-4">
          <h4 className="font-bold text-slate-800">Rekonstruksi Data Absensi</h4>
          <p className="text-sm text-slate-600">Sistem akan memindai semua laporan kelas yang berstatus "Approved" dan memastikan data absensi yang sesuai telah tercatat di log sistem.</p>

          <button
            onClick={handleReconstructAttendance}
            className="bg-indigo-600 text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-indigo-700 transition-all"
          >
            Pulihkan Log Absensi
          </button>

          <h4 className="font-bold text-slate-800 mt-8">Backup & Restore Data Aplikasi</h4>
          <p className="text-sm text-slate-600">Cadangkan semua data aplikasi (Akun Siswa, Konselor, Super Admin, Laporan, dll) ke file lokal atau pulihkan dari file yang sudah ada.</p>

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={handleBackupData}
              className="bg-emerald-600 text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-emerald-700 transition-all"
            >
              Backup Data
            </button>
            <label className="bg-blue-600 text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-blue-700 transition-all cursor-pointer">
              Restore Data
              <input
                type="file"
                accept=".json"
                onChange={handleRestoreData}
                className="hidden"
              />
            </label>
          </div>
        </div>
      </div>

      <div className="bg-rose-50 border-2 border-dashed border-rose-200 p-8 rounded-[2.5rem]">
        <h3 className="text-xl font-bold text-rose-800">Danger Zone</h3>
        <p className="text-rose-600 text-sm mt-1">Aksi di bawah ini tidak dapat diurungkan. Lanjutkan dengan hati-hati.</p>

        <div className="mt-6 space-y-4">
          <h4 className="font-bold text-slate-800">Hapus Data Transaksional</h4>
          <p className="text-sm text-slate-600">Aksi ini akan menghapus data siswa (kecuali alumni), guru, rombel, jadwal, sesi konseling, laporan, dan log lainnya. Data Manajemen User, Pusat Karir, Materi, dan Konfigurasi Sekolah akan tetap dipertahankan. Sistem akan otomatis melakukan backup sebelum penghapusan, dan data yang dihapus dapat dikembalikan dengan cara Restore Data.</p>

          <div className="space-y-2">
            <label className="text-xs font-bold text-slate-500">Ketik "{CONFIRMATION_PHRASE}" untuk konfirmasi:</label>
            <input
              type="text"
              value={confirmationText}
              onChange={(e) => setConfirmationText(e.target.value)}
              className="w-full max-w-md bg-white border border-slate-300 rounded-lg px-4 py-2 text-sm font-bold focus:ring-2 focus:ring-rose-500 focus:border-rose-500"
            />
          </div>

          <button
            onClick={handleDeleteAllData}
            disabled={confirmationText !== CONFIRMATION_PHRASE}
            className="bg-rose-600 text-white px-6 py-3 rounded-lg text-sm font-bold hover:bg-rose-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Hapus Data Transaksional
          </button>
        </div>
      </div>
    </div>
  );
};

export default SuperAdminPage;
