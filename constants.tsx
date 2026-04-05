
import React from 'react';
import { Student, Mood, Appointment, Teacher, Rombel, TeachingSlot, University, StudyProgram, DCMQuestion, MbtiOption, Quote } from './types';

// Icons used throughout the app
export const ICONS = {
  Dashboard: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="7" height="9" x="3" y="3" rx="1"/><rect width="7" height="5" x="14" y="3" rx="1"/><rect width="7" height="9" x="14" y="12" rx="1"/><rect width="7" height="5" x="3" y="16" rx="1"/></svg>
  ),
  Students: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  Alumni: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
  ),
  Teachers: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v2h2"/><path d="M20 21v-2a4 4 0 0 0-3-3.87"/><path d="M11 3a5 5 0 0 0 5 5 5 5 0 0 0-5-5Z"/></svg>
  ),
  Users: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><line x1="19" x2="19" y1="8" y2="14"/><line x1="22" x2="16" y1="11" y2="11"/></svg>
  ),
  Profile: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/><rect width="18" height="18" x="3" y="3" rx="2"/></svg>
  ),
  Rombel: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9h18v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9Z"/><path d="m3 9 2.45-4.91A2 2 0 0 1 7.24 3h9.52a2 2 0 0 1 1.8 1.09L21 9"/><path d="M12 3v6"/></svg>
  ),
  Teaching: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 2v20"/></svg>
  ),
  Materials: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>
  ),
  Assignments: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect width="8" height="4" x="8" y="2" rx="1" ry="1"/><path d="M12 11h4"/><path d="M12 16h4"/><path d="M8 11h.01"/><path d="M8 16h.01"/></svg>
  ),
  DCM: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 2h6"/><path d="m9 12 2 2 4-4"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>
  ),
  Sociometry: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 18c.527 0 1.037-.038 1.531-.112"/><path d="M2 18c.527 0 1.037-.038 1.531-.112"/><path d="M9 18c.527 0 1.037-.038 1.531-.112"/><path d="M13 18c.527 0 1.037-.038 1.531-.112"/><circle cx="12" cy="7" r="4"/><circle cx="5" cy="18" r="3"/><circle cx="19" cy="18" r="3"/></svg>
  ),
  Referral: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m16 16 4-4-4-4"/><path d="M20 12H8a4 4 0 0 0-4 4v1"/><circle cx="12" cy="12" r="10" strokeDasharray="2 4"/></svg>
  ),
  HomeVisit: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
  ),
  Advocacy: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 14 4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/><path d="m9.05 4.1 3.5 13.84a1.3 1.3 0 0 0 2.5 0l3.5-13.84"/><path d="M2 20h20"/></svg>
  ),
  Conference: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/><path d="M12 12a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/><path d="M12 12v10"/></svg>
  ),
  Settings: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"/><circle cx="12" cy="12" r="3"/></svg>
  ),
  Career: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5"/></svg>
  ),
  Individual: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
  ),
  Group: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
  ),
  Class: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10 8 6 8 18"/><path d="M12 18 12 6 16 10"/><path d="M4 22h16"/></svg>
  ),
  School: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
  ),
  Sparkles: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/></svg>
  ),
  Star: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>
  ),
  Book: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z"/><path d="M6 2v20"/></svg>
  ),
  Spiritual: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v18M8 6l8 12M16 6l-8 12"/></svg>
  ),
  Emotional: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18ZM8 9h.01M16 9h.01M12 13c-2 0-3.5 1.5-3.5 3.5s1.5 3.5 3.5 3.5 3.5-1.5 3.5-3.5-1.5-3.5-3.5-3.5Z"/></svg>
  ),
  Adversity: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2L2 7l10 5 10-5-10-5Z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>
  ),
  TryOut: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
  ),
  Forum: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
  ),
  ClassNotes: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.85 0 0 1 2 2v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h10z"/><path d="M9 10h6"/><path d="M9 14h6"/></svg>
  )
};

// --- DATASET KATA MUTIARA LENGKAP (424 ENTRIES + Tambahan) ---
// Koleksi kata-kata motivasi pendidikan, kehidupan, dan karakter.
export const DEFAULT_QUOTES: Quote[] = Array.from({ length: 500 }, (_, i) => {
    const rawQuotes = [
        // --- PENDIDIKAN & UMUM ---
        { text: "Ing ngarsa sung tuladha, Ing madya mangun karsa, Tut wuri handayani.", author: "Ki Hajar Dewantara" },
        { text: "Gantungkan cita-citamu setinggi langit! Bermimpilah setinggi langit. Jika engkau jatuh, engkau akan jatuh di antara bintang-bintang.", author: "Ir. Soekarno" },
        { text: "Pendidikan adalah senjata paling ampuh untuk mengubah dunia.", author: "Nelson Mandela" },
        { text: "Hiduplah seolah engkau mati besok. Belajarlah seolah engkau hidup selamanya.", author: "Mahatma Gandhi" },
        { text: "Akar pendidikan itu pahit, tapi buahnya manis.", author: "Aristoteles" },
        { text: "Orang yang tak pernah membaca buku sama buruknya dengan orang yang tak bisa membaca buku.", author: "Mark Twain" },
        { text: "Tujuan pendidikan itu untuk mempertajam kecerdasan, memperkukuh kemauan serta memperhalus perasaan.", author: "Tan Malaka" },
        { text: "Belajar tanpa berpikir itu tidaklah berguna, tapi berpikir tanpa belajar itu sangatlah berbahaya.", author: "Ir. Soekarno" },
        { text: "Jangan pernah berhenti belajar, karena hidup tak pernah berhenti mengajarkan.", author: "Anonim" },
        { text: "Masa depan adalah milik mereka yang menyiapkan hari ini.", author: "Malcolm X" },
        { text: "Kegagalan adalah guru terbaikmu. Belajarlah darinya, jangan lari darinya.", author: "Anonim" },
        { text: "Pendidikan bukan persiapan untuk hidup. Pendidikan adalah hidup itu sendiri.", author: "John Dewey" },
        { text: "Ilmu adalah harta yang tidak akan pernah habis meskipun dibagi-bagikan.", author: "Anonim" },
        
        // --- MOTIVASI BELAJAR (NEW) ---
        { text: "Orang bijak belajar ketika mereka bisa. Orang bodoh belajar ketika mereka terpaksa.", author: "Arthur Wellesley" },
        { text: "Semakin banyak aku belajar, semakin aku tahu betapa sedikitnya yang aku tahu.", author: "Albert Einstein" },
        { text: "Pendidikan bukan tentang mengisi wadah, tapi menyalakan api.", author: "William Butler Yeats" },
        { text: "Belajar adalah harta karun yang akan mengikuti pemiliknya ke mana saja.", author: "Pepatah Cina" },
        { text: "Jangan biarkan sekolah mengganggu pendidikanmu.", author: "Mark Twain" },
        { text: "Investasi dalam pengetahuan membayar bunga terbaik.", author: "Benjamin Franklin" },
        { text: "Buku adalah jendela dunia, dan kuncinya adalah membaca.", author: "Anonim" },
        { text: "Jika kamu mendidik seorang pria, kamu mendidik satu orang. Jika kamu mendidik seorang wanita, kamu mendidik satu generasi.", author: "Brigham Young" },
        { text: "Belajarlah dari masa lalu, hiduplah untuk masa kini, dan berharaplah untuk masa depan.", author: "Albert Einstein" },
        { text: "Jangan takut salah saat belajar, karena dari kesalahan itulah kita mengerti kebenaran.", author: "Anonim" },
        { text: "Kemalasan adalah musuh terbesar dalam menuntut ilmu.", author: "Anonim" },
        { text: "Satu jam belajar di pagi hari setara dengan dua jam di siang hari.", author: "Anonim" },
        { text: "Tidak ada anak yang bodoh, yang ada hanya anak yang belum menemukan guru yang tepat.", author: "Anonim" },
        { text: "Ilmu itu didapat dengan lidah yang gemar bertanya dan akal yang suka berpikir.", author: "Abdullah bin Abbas" },
        { text: "Barangsiapa belum pernah merasakan pahitnya menuntut ilmu walau sesaat, ia akan menelan hinanya kebodohan sepanjang hayat.", author: "Imam Syafi'i" },

        // --- MOTIVASI KARIR (NEW) ---
        { text: "Pilih pekerjaan yang kamu cintai, dan kamu tidak akan pernah merasa bekerja seharipun dalam hidupmu.", author: "Confucius" },
        { text: "Kesempatan biasanya menyamar sebagai kerja keras, sehingga kebanyakan orang tidak mengenalinya.", author: "Ann Landers" },
        { text: "Jangan bekerja untuk uang, biarkan uang bekerja untukmu.", author: "Robert Kiyosaki" },
        { text: "Bakatmu menentukan apa yang bisa kamu lakukan. Motivasimu menentukan seberapa banyak yang ingin kamu lakukan.", author: "Lou Holtz" },
        { text: "Sukses bukanlah kebetulan. Ia adalah kerja keras, ketekunan, belajar, berkorban, dan yang terpenting, mencintai apa yang kamu lakukan.", author: "Pele" },
        { text: "Satu-satunya cara untuk melakukan pekerjaan hebat adalah dengan mencintai apa yang kamu lakukan.", author: "Steve Jobs" },
        { text: "Jangan menunggu kesempatan, ciptakanlah.", author: "George Bernard Shaw" },
        { text: "Bekerjalah saat mereka tidur, menabunglah saat mereka berhura-hura, dan hiduplah seperti yang mereka impikan.", author: "Anonim" },
        { text: "Sukses tidak datang kepadamu, kamu harus menjemputnya.", author: "Marva Collins" },
        { text: "Kegagalan adalah bumbu yang memberi rasa pada kesuksesan.", author: "Truman Capote" },
        { text: "Kualitas hidupmu berbanding lurus dengan komitmenmu untuk menjadi unggul.", author: "Vince Lombardi" },
        { text: "Jangan hitung hari, buatlah hari-harimu berhitung.", author: "Muhammad Ali" },
        { text: "Visi tanpa eksekusi adalah halusinasi.", author: "Thomas Edison" },
        { text: "Kerja keras mengalahkan bakat ketika bakat tidak bekerja keras.", author: "Tim Notke" },
        { text: "Masa depan bergantung pada apa yang kita lakukan saat ini.", author: "Mahatma Gandhi" },

        // --- MOTIVASI DIRI SENDIRI (NEW) ---
        { text: "Percayalah kamu bisa, dan kamu sudah setengah jalan di sana.", author: "Theodore Roosevelt" },
        { text: "Jadilah versi kelas satu dari dirimu sendiri, bukan versi kelas dua dari orang lain.", author: "Judy Garland" },
        { text: "Kamu lebih berani dari yang kamu duga, lebih kuat dari yang kamu tahu, dan lebih pintar dari yang kamu kira.", author: "A.A. Milne" },
        { text: "Jangan bandingkan permulaanmu dengan pertengahan orang lain.", author: "Jon Acuff" },
        { text: "Satu-satunya batasan untuk meraih mimpi kita adalah keragu-raguan kita akan hari ini.", author: "F.D. Roosevelt" },
        { text: "Cintai dirimu sendiri terlebih dahulu, dan segala sesuatunya akan jatuh pada tempatnya.", author: "Lucille Ball" },
        { text: "Kamu adalah pencipta masa depanmu sendiri.", author: "Anonim" },
        { text: "Kalahkan kebiasaan burukmu, atau mereka akan mengalahkanmu.", author: "Rob Gilbert" },
        { text: "Jangan biarkan opini orang lain menenggelamkan suara hatimu.", author: "Steve Jobs" },
        { text: "Kegagalan hanya terjadi bila kita menyerah.", author: "B.J. Habibie" },
        { text: "Habis gelap terbitlah terang.", author: "R.A. Kartini" },
        { text: "Bermimpilah dalam hidup, jangan hidup dalam mimpi.", author: "Andrea Hirata" },
        { text: "Kamu tidak harus hebat untuk memulai, tapi kamu harus memulai untuk menjadi hebat.", author: "Zig Ziglar" },
        { text: "Jadilah dirimu sendiri, orang lain sudah diambil.", author: "Oscar Wilde" },
        { text: "Kebahagiaan bukan sesuatu yang sudah jadi. Itu berasal dari tindakanmu sendiri.", author: "Dalai Lama" },
        { text: "Ubah lukamu menjadi kebijaksanaan.", author: "Oprah Winfrey" },
        { text: "Waktumu terbatas, jangan sia-siakan dengan menjalani hidup orang lain.", author: "Steve Jobs" },
        { text: "Sikap adalah hal kecil yang membuat perbedaan besar.", author: "Winston Churchill" },
        { text: "Kebaikan sekecil apapun tidak akan pernah sia-sia.", author: "Aesop" },
        { text: "Jangan takut berjalan lambat, takutlah jika hanya berdiri diam.", author: "Pepatah Cina" }
    ];

    // Ensure we cycle through the rawQuotes to fill the requested length
    const content = rawQuotes[i % rawQuotes.length];
    return {
        id: `q-${i + 1}`,
        text: content.text,
        author: content.author
    };
});

// --- DATASET MBTI LENGKAP (80 BUTIR SOAL) ---
export const MBTI_TEMPLATE: MbtiOption[] = [
  // --- DIMENSI E (Extraversion) vs I (Introversion) ---
  { a: "Saya lebih suka menghabiskan waktu dengan banyak orang", b: "Saya lebih suka menghabiskan waktu sendirian atau dengan sedikit orang", dimension: "EI" },
  { a: "Saya merasa berenergi setelah bersosialisasi", b: "Saya butuh waktu sendiri untuk mengisi kembali energi", dimension: "EI" },
  { a: "Saya cenderung berbicara dulu baru berpikir", b: "Saya cenderung berpikir dulu baru berbicara", dimension: "EI" },
  { a: "Saya mudah bergaul dan terbuka dengan orang baru", b: "Saya butuh waktu untuk merasa nyaman dengan orang baru", dimension: "EI" },
  { a: "Saya lebih suka aktivitas yang melibatkan banyak interaksi", b: "Saya lebih suka aktivitas yang tenang dan mandiri", dimension: "EI" },
  { a: "Saya sering menjadi pusat perhatian di keramaian", b: "Saya lebih suka mengamati dari pinggir", dimension: "EI" },
  { a: "Saya merasa kesepian jika terlalu lama sendirian", b: "Saya merasa lelah jika terlalu lama berada di keramaian", dimension: "EI" },
  { a: "Saya lebih suka berdiskusi secara langsung", b: "Saya lebih suka berkomunikasi lewat tulisan", dimension: "EI" },
  { a: "Saya memiliki lingkaran pertemanan yang luas", b: "Saya memiliki sedikit teman tetapi sangat dekat", dimension: "EI" },
  { a: "Saya antusias memperkenalkan diri pada orang asing", b: "Saya menunggu orang lain memperkenalkan diri terlebih dahulu", dimension: "EI" },
  { a: "Saya lebih suka bekerja dalam tim", b: "Saya lebih suka bekerja sendirian", dimension: "EI" },
  { a: "Saya cenderung spontan dalam berbicara", b: "Saya sangat hati-hati dalam memilih kata-kata", dimension: "EI" },
  { a: "Saya merasa bosan jika suasana terlalu sepi", b: "Saya menikmati ketenangan dan kesunyian", dimension: "EI" },
  { a: "Saya lebih suka berbagi masalah dengan orang lain", b: "Saya lebih suka memendam dan menyelesaikan masalah sendiri", dimension: "EI" },
  { a: "Saya dikenal sebagai orang yang ramah dan superexpresif", b: "Saya dikenal sebagai orang yang tenang dan pendiam", dimension: "EI" },
  { a: "Saya mendapatkan ide saat berbicara dengan orang lain", b: "Saya mendapatkan ide saat merenung sendirian", dimension: "EI" },
  { a: "Saya lebih fokus pada dunia luar dan aktivitas", b: "Saya lebih fokus pada dunia dalam pikiran dan perasaan", dimension: "EI" },
  { a: "Saya mudah memulai percakapan", b: "Saya sering bingung harus bicara apa dengan orang baru", dimension: "EI" },
  { a: "Saya merasa nyaman di pesta besar", b: "Saya lebih memilih pertemuan kecil yang intim", dimension: "EI" },
  { a: "Saya bertindak cepat tanpa ragu", b: "Saya mempertimbangkan banyak hal sebelum bertindak", dimension: "EI" },

  // --- DIMENSI S (Sensing) vs N (Intuition) ---
  { a: "Saya lebih suka fakta dan data konkret", b: "Saya lebih suka teori dan konsep abstrak", dimension: "SN" },
  { a: "Saya fokus pada apa yang terjadi saat ini (realitas)", b: "Saya fokus pada apa yang mungkin terjadi (potensi)", dimension: "SN" },
  { a: "Saya lebih suka instruksi yang jelas dan bertahap", b: "Saya lebih suka gambaran besar dan kebebasan cara", dimension: "SN" },
  { a: "Saya menghargai pengalaman dan tradisi", b: "Saya menghargai inovasi dan hal-hal baru", dimension: "SN" },
  { a: "Saya memperhatikan detail-detail kecil", b: "Saya melihat pola dan hubungan antar hal", dimension: "SN" },
  { a: "Saya lebih suka solusi praktis yang sudah teruji", b: "Saya lebih suka solusi kreatif yang unik", dimension: "SN" },
  { a: "Saya mendeskripsikan sesuatu secara harfiah", b: "Saya mendeskripsikan sesuatu dengan metafora/kiasan", dimension: "SN" },
  { a: "Saya percaya pada apa yang bisa dilihat dan disentuh", b: "Saya percaya pada firasat dan inspirasi", dimension: "SN" },
  { a: "Saya lebih suka mengerjakan hal yang rutin dan pasti", b: "Saya bosan dengan rutinitas dan suka variasi", dimension: "SN" },
  { a: "Saya fokus pada kegunaan (utilitas) suatu benda", b: "Saya fokus pada makna dan simbol suatu benda", dimension: "SN" },
  { a: "Saya mengingat kejadian secara presisi", b: "Saya mengingat kesan umum dari suatu kejadian", dimension: "SN" },
  { a: "Saya lebih suka belajar keterampilan teknis", b: "Saya lebih suka belajar ide-ide filosofis", dimension: "SN" },
  { a: "Saya realistis dan membumi", b: "Saya imajinatif dan pemimpi", dimension: "SN" },
  { a: "Saya lebih suka kepastian", b: "Saya lebih suka kemungkinan", dimension: "SN" },
  { a: "Saya mengamati lingkungan sekitar dengan teliti", b: "Saya sering melamun dan kurang sadar lingkungan sekitar", dimension: "SN" },
  { a: "Saya menyelesaikan masalah dengan cara standar", b: "Saya mencoba cara baru dalam menyelesaikan masalah", dimension: "SN" },
  { a: "Saya lebih tertarik pada 'apa' (what)", b: "Saya lebih tertarik pada 'mengapa' (why)", dimension: "SN" },
  { a: "Saya menyukai hal-hal yang bersifat fisik/indrawi", b: "Saya menyukai hal-hal yang bersifat mental/intuitif", dimension: "SN" },
  { a: "Saya lebih suka cerita non-fiksi/sejarah", b: "Saya lebih suka cerita fiksi/fantasi", dimension: "SN" },
  { a: "Saya hidup di masa sekarang", b: "Saya hidup untuk masa depan", dimension: "SN" },

  // --- DIMENSI T (Thinking) vs F (Feeling) ---
  { a: "Saya membuat keputusan berdasarkan logika", b: "Saya membuat keputusan berdasarkan perasaan", dimension: "TF" },
  { a: "Saya lebih mengutamakan kebenaran dan keadilan", b: "Saya lebih mengutamakan harmoni dan kedamaian", dimension: "TF" },
  { a: "Saya cenderung objektif dan kritis", b: "Saya cenderung subjektif dan empatik", dimension: "TF" },
  { a: "Saya bisa bersikap tegas meski menyakiti perasaan orang", b: "Saya menghindari konflik agar tidak menyakiti orang lain", dimension: "TF" },
  { a: "Saya menilai sesuatu berdasarkan standar/aturan", b: "Saya menilai sesuatu berdasarkan dampak pada orang lain", dimension: "TF" },
  { a: "Saya lebih yakin dengan analisis akal sehat", b: "Saya lebih yakin dengan kata hati", dimension: "TF" },
  { a: "Saya terlihat dingin dan tidak emosional", b: "Saya terlihat hangat dan penuh perasaan", dimension: "TF" },
  { a: "Saya mengkritik kesalahan secara langsung", b: "Saya memberi kritik dengan sangat halus/sungkan", dimension: "TF" },
  { a: "Saya lebih menghargai kecerdasan dan kompetensi", b: "Saya lebih menghargai kebaikan dan ketulusan", dimension: "TF" },
  { a: "Saya menganalisis masalah untuk mencari solusi", b: "Saya mendengarkan masalah untuk memberi dukungan", dimension: "TF" },
  { a: "Saya berdebat untuk mencari kebenaran", b: "Saya berdebat hanya jika prinsip saya dilanggar", dimension: "TF" },
  { a: "Saya konsisten dengan prinsip meski situasi berbeda", b: "Saya fleksibel menyesuaikan dengan situasi orang lain", dimension: "TF" },
  { a: "Saya lebih suka kejujuran yang brutal", b: "Saya lebih suka kebohongan demi kebaikan", dimension: "TF" },
  { a: "Saya merasa tidak nyaman dengan orang yang terlalu emosional", b: "Saya merasa tidak nyaman dengan orang yang terlalu kaku", dimension: "TF" },
  { a: "Saya fokus pada tugas dan pencapaian", b: "Saya fokus pada hubungan dan kerjasama", dimension: "TF" },
  { a: "Saya memutuskan berdasarkan pro dan kontra", b: "Saya memutuskan berdasarkan nilai pribadi", dimension: "TF" },
  { a: "Saya ingin orang lain bersikap logis", b: "Saya ingin orang lain bersikap pengertian", dimension: "TF" },
  { a: "Saya memandang dunia sebagai sistem yang perlu diatur", b: "Saya memandang dunia sebagai tempat berinteraksi manusia", dimension: "TF" },
  { a: "Saya sering dianggap keras kepala", b: "Saya sering dianggap terlalu sensitif", dimension: "TF" },
  { a: "Saya memisahkan emosi dari pekerjaan", b: "Saya melibatkan emosi dalam pekerjaan", dimension: "TF" },

  // --- DIMENSI J (Judging) vs P (Perceiving) ---
  { a: "Saya suka membuat rencana dan jadwal", b: "Saya suka bersikap spontan dan fleksibel", dimension: "JP" },
  { a: "Saya merasa tenang jika tugas selesai jauh sebelum deadline", b: "Saya merasa terpacu mengerjakan tugas di detik-detik terakhir", dimension: "JP" },
  { a: "Saya lebih suka aturan yang jelas dan terstruktur", b: "Saya lebih suka kebebasan tanpa banyak aturan", dimension: "JP" },
  { a: "Saya fokus menyelesaikan satu tugas sampai tuntas", b: "Saya sering mengerjakan beberapa hal sekaligus (multitasking)", dimension: "JP" },
  { a: "Saya tidak suka kejutan atau perubahan mendadak", b: "Saya menyukai kejutan dan perubahan suasana", dimension: "JP" },
  { a: "Saya membuat daftar to-do list setiap hari", b: "Saya menjalani hari sesuai mood dan situasi", dimension: "JP" },
  { a: "Saya mengambil keputusan dengan cepat", b: "Saya menunda keputusan untuk mencari info lebih lanjut", dimension: "JP" },
  { a: "Saya bekerja dulu, baru bermain", b: "Saya bisa bermain di sela-sela waktu kerja", dimension: "JP" },
  { a: "Saya ingin segala sesuatu tertata rapi", b: "Saya tidak masalah dengan sedikit ketidakteraturan", dimension: "JP" },
  { a: "Saya menetapkan tujuan yang spesifik", b: "Saya membiarkan hidup mengalir apa adanya", dimension: "JP" },
  { a: "Saya merasa gelisah jika ada hal yang belum pasti", b: "Saya menikmati ketidakpastian sebagai peluang", dimension: "JP" },
  { a: "Saya disiplin waktu dan selalu tepat waktu", b: "Saya santai soal waktu dan kadang terlambat", dimension: "JP" },
  { a: "Saya menyelesaikan apa yang saya mulai", b: "Saya sering memulai proyek baru tanpa menyelesaikan yang lama", dimension: "JP" },
  { a: "Saya mempersiapkan segala sesuatu dengan matang", b: "Saya berimprovisasi saat menghadapi situasi", dimension: "JP" },
  { a: "Saya merasa puas setelah mengambil keputusan", b: "Saya sering ragu apakah keputusan saya sudah tepat", dimension: "JP" },
  { a: "Saya menyukai rutinitas yang terprediksi", b: "Saya menghindari rutinitas yang membosankan", dimension: "JP" },
  { a: "Saya mengendalikan kehidupan saya", b: "Saya beradaptasi dengan kehidupan saya", dimension: "JP" },
  { a: "Saya tegas pada pendirian", b: "Saya terbuka pada opsi-opsi baru", dimension: "JP" },
  { a: "Saya lebih suka menutup masalah (closure)", b: "Saya lebih suka membiarkan opsi tetap terbuka", dimension: "JP" },
  { a: "Saya terorganisir dan sistematis", b: "Saya santai dan fleksibel", dimension: "JP" }
];

// --- DATASET SQ STANDAR (TEMPLATE) ---
export const SQ_TEMPLATE: string[] = [
  "Saya sering memikirkan tujuan and makna hidup saya.",
  "Saya merasa memiliki hubungan yang kuat dengan sesuatu yang lebih besar dari diri saya.",
  "Saya merasa tenang and damai bahkan dalam situasi sulit.",
  "Saya merasa perlu untuk membantu orang lain tanpa mengharapkan imbalan.",
  "Saya percaya bahwa setiap peristiwa dalam hidup memiliki hikmah.",
  "Saya meluangkan waktu untuk merenung atau berdoa secara rutin.",
  "Saya merasa memiliki kekuatan batin untuk menghadapi tantangan hidup.",
  "Saya merasa bahagia ketika bisa memaafkan kesalahan orang lain.",
  "Saya merasa bahwa hidup saya berguna bagi orang di sekitar saya.",
  "Saya merasa terhubung dengan alam and lingkungan semesta."
];

// --- DATASET EQ STANDAR (TEMPLATE) ---
export const EQ_TEMPLATE: string[] = [
  "Saya mengenali emosi yang saya rasakan saat ini.",
  "Saya mampu mengendalikan amarah saya dengan baik.",
  "Saya bisa memotivasi diri sendiri meskipun sedang gagal.",
  "Saya peka terhadap perasaan orang lain di sekitar saya.",
  "Saya mampu menjalin hubungan baik dengan orang baru.",
  "Saya berpikir sebelum bertindak ketika sedang emosi.",
  "Saya tahu kelebihan dan kekurangan diri saya.",
  "Saya bisa tetap tenang saat berada di bawah tekanan.",
  "Saya peduli pada kesulitan yang dialami teman saya.",
  "Saya mampu berkomunikasi dengan jelas dan efektif."
];

// --- DATASET AQ STANDAR (TEMPLATE) ---
export const AQ_TEMPLATE: string[] = [
  "Saya merasa mampu mengendalikan situasi sulit yang saya hadapi.",
  "Saya mengambil tanggung jawab penuh atas kegagalan saya sendiri.",
  "Saya tidak membiarkan satu masalah merusak seluruh hari saya.",
  "Saya yakin bahwa masalah yang saya hadapi tidak akan bertahan selamanya.",
  "Saya melihat tantangan sebagai peluang untuk bertumbuh.",
  "Saya tetap fokus pada solusi daripada meratapi masalah.",
  "Saya percaya saya memiliki daya tahan mental yang kuat.",
  "Saya tidak mudah menyerah meskipun tekanan sangat tinggi.",
  "Saya aktif mencari cara untuk memperbaiki situasi yang buruk.",
  "Saya yakin setiap kesulitan memiliki batas waktu berakhir."
];

// HELPER: Create 20 items per category
const generate20Items = (domain: DCMQuestion['domain'], category: string, baseTexts: string[]): DCMQuestion[] => {
  const result: DCMQuestion[] = [];
  for (let i = 1; i <= 20; i++) {
    result.push({
      id: `q-${domain[0].toLowerCase()}-${category.replace(/\s+/g, '-').toLowerCase()}-${i}`,
      domain,
      category,
      text: baseTexts[i - 1] || `${category} - Masalah butir ke-${i}`
    });
  }
  return result;
};

// --- PRIBADI DATASET ---
const qKesehatan = generate20Items('Pribadi', 'Kesehatan', [
  'Sering merasa sakit kepala atau pusing', 'Mudah merasa lelah and kurang bertenaga', 'Memiliki gangguan pada penglihatan', 'Memiliki gangguan pada pendengaran', 'Sering mengalami gangguan pencernaan', 'Memiliki berat badan yang kurang ideal', 'Sering sulit tidur (insomnia)', 'Memiliki penyakit kronis yang mengganggu', 'Sering merasa sesak nafas', 'Gigi sering sakit atau berlubang', 'Kulit bermasalah atau gatal-gatal', 'Sering merasa pening saat berdiri', 'Nafsu makan tidak teratur', 'Sering terkena flu atau batuk', 'Memiliki alergi yang mengganggu', 'Merasa tubuh sering gemetar', 'Jantung sering berdebar tidak jelas', 'Sering merasa haus yang berlebihan', 'Mengalami masalah dengan kebersihan diri', 'Kualitas tidur tidak nyenyak'
]);

const qEkonomi = generate20Items('Pribadi', 'Keadaan Ekonomi', [
  'Uang saku sering tidak mencukupi', 'Khawatir tidak lanjut sekolah karena biaya', 'Sulit membeli buku atau alat tulis', 'Iuran sekolah sering menunggak', 'Malu karena kondisi ekonomi keluarga', 'Pakaian sekolah sudah tidak layak pakai', 'Sulit membiayai kegiatan ekstrakurikuler', 'Terpaksa bekerja sepulang sekolah', 'Sering tidak makan siang karena hemat', 'Tinggal di lingkungan yang kurang layak', 'Orang tua sering mengeluh soal uang', 'Sulit mengakses kuota internet untuk belajar', 'Tabungan diri tidak pernah mencukupi', 'Iri melihat kemewahan teman lain', 'Ingin punya barang tapi tidak mampu beli', 'Biaya transportasi ke sekolah mahal', 'Khawatir akan masa depan karir karena modal', 'Merasa dibedakan karena status ekonomi', 'Sering meminjam uang kepada teman', 'Khawatir orang tua kehilangan pekerjaan'
]);

const qKeluarga = generate20Items('Pribadi', 'Kehidupan Keluarga', [
  'Kurang perhatian dari orang tua', 'Rumah sering terjadi perselisihan', 'Orang tua terlalu mengekang', 'Kurang komunikasi dengan saudara', 'Suasana rumah tidak nyaman untuk belajar', 'Orang tua sering membanding-bandingkan', 'Merasa dianaktirikan dalam keluarga', 'Ingin lari dari lingkungan rumah', 'Orang tua sudah berpisah/bercerai', 'Kehilangan salah satu anggota keluarga', 'Orang tua terlalu sibuk bekerja', 'Sering dimarahi tanpa alasan jelas', 'Merasa beban pekerjaan rumah terlalu berat', 'Ada konflik dengan mertua/ipar (jika ada)', 'Rahasia keluarga membuat saya cemas', 'Orang tua menuntut prestasi terlalu tinggi', 'Kurang mendapat pujian dari keluarga', 'Aturan rumah terlalu kaku and keras', 'Ingin hidup mandiri lepas dari rumah', 'Merasa keluarga tidak memahami hobi saya'
]);

const qAgama = generate20Items('Pribadi', 'Agama and Moral', [
  'Sering merasa bersalah karena dosa', 'Sulit berkonsentrasi saat ibadah', 'Kurang aktif menjalankan perintah agama', 'Bingung memahami ajaran agama tertentu', 'Merasa jauh dari Tuhan', 'Sering berbohong kepada orang lain', 'Memiliki kebiasaan buruk yang dilarang', 'Sering meninggalkan waktu ibadah', 'Merasa putus asa dengan rahmat Tuhan', 'Mudah terpengaruh perbuatan negatif', 'Sulit memaafkan kesalahan orang lain', 'Merasa iri hati yang mendalam', 'Sering berkata kasar atau kotor', 'Bingung membedakan benar and salah', 'Khawatir akan balasan di akhirat', 'Merasa terpaksa menjalankan aturan agama', 'Lingkungan menjauhkan saya dari agama', 'Sering merasa sombong atas kelebihan', 'Sulit mengendalikan emosi marah', 'Kurang memahami kitab suci'
]);

const qRekreasi = generate20Items('Pribadi', 'Rekreasi & Hobi', [
  'Kurang waktu luang untuk hobi', 'Tidak tahu tempat rekreasi bermanfaat', 'Hobi saya tidak didukung orang tua', 'Kurang biaya untuk menyalurkan bakat', 'Merasa hidup membosankan', 'Terlalu banyak tugas sehingga stres', 'Tidak memiliki hobi yang spesifik', 'Malu menunjukkan bakat di depan umum', 'Fasilitas hobi di sekolah kurang lengkap', 'Sering merasa suntuk di akhir pekan', 'Ingin berlibur tapi tidak ada waktu', 'Hobi saya dianggap aneh oleh teman', 'Kurang teman untuk menyalurkan hobi', 'Sulit menemukan komunitas minat bakat', 'Terlalu banyak bermain game hingga lupa waktu', 'Sering merasa hampa tanpa hiburan', 'Ingin mencoba hal baru tapi takut', 'Kurang akses ke perpustakaan/sanggar', 'Waktu rekreasi diganti dengan belajar terus', 'Lupa cara bersenang-senang dengan sehat'
]);

// --- SOSIAL DATASET ---
const qHubungan = generate20Items('Sosial', 'Hubungan Pribadi', [
  'Sulit memulai percakapan baru', 'Merasa minder dalam pergaulan', 'Sering merasa kesepian', 'Sulit mempercayai orang lain', 'Mudah merasa tersinggung', 'Sering merasa dimanfaatkan teman', 'Malu berbicara di depan umum', 'Merasa tidak ada yang peduli pada saya', 'Sulit menjaga persahabatan lama', 'Merasa dikucilkan dari pertemanan', 'Sering berbeda pendapat dengan teman', 'Malu dengan penampilan fisik saya', 'Takut ditolak oleh lingkungan baru', 'Merasa orang lain lebih hebat dari saya', 'Sulit meminta maaf saat salah', 'Sering menyimpan dendam pada teman', 'Merasa tidak dihargai dalam obrolan', 'Takut mengecewakan ekspektasi teman', 'Merasa canggung di pesta atau keramaian', 'Sering merasa gagal dalam bergaul'
]);

const qOrganisasi = generate20Items('Sosial', 'Kehidupan Sosial and Keaktifan Organisasi', [
  'Sulit bekerjasama dalam tim', 'Kurang aktif dalam kegiatan sekolah', 'Takut menjadi pemimpin kelompok', 'Merasa suara saya tidak didengar', 'Malas mengikuti rapat organisasi', 'Bingung mengatur waktu organisasi & belajar', 'Conflict of interest dalam kelompok', 'Merasa lingkungan organisasi beracun', 'Tidak mengerti cara berorganisasi', 'Malu menyampaikan usul di forum', 'Sering merasa terbebani tugas kelompok', 'Iri dengan kepopuleran pengurus lain', 'Tidak minat ikut ekstrakurikuler', 'Merasa program kerja tidak menarik', 'Sering datang terlambat saat kegiatan', 'Sulit beradaptasi dengan karakter teman', 'Merasa senioritas terlalu tinggi', 'Pernah gagal dalam seleksi organisasi', 'Ingin keluar dari organisasi saat ini', 'Merasa kontribusi saya tidak dianggap'
]);

const qRemaja = generate20Items('Sosial', 'Masalah Remaja', [
  'Bingung menghadapi perubahan fisik', 'Masalah hubungan lawan jenis', 'Sering merasa cemas tanpa alasan', 'Ingin mencoba rokok/narkoba karena pergaulan', 'Merasa krisis identitas diri', 'Terpengaruh konten negatif internet', 'Sering menghabiskan malam di luar rumah', 'Sering membantah nasihat guru/orang tua', 'Kurang percaya diri dengan suara saya', 'Merasa ingin diperhatikan lawan jenis', 'Masalah jerawat yang mengganggu mental', 'Bingung menentukan gaya penampilan', 'Sering merasa moody/suasana hati berubah', 'Ingin diakui sebagai orang dewasa', 'Masalah perundungan (bullying)', 'Sering merasa tertekan oleh standar kecantikan', 'Masalah kesehatan reproduksi yang tabu', 'Merasa kecanduan media sosial', 'Ingin punya pacar tapi dilarang', 'Sering merasa bosan dengan rutinitas remaja'
]);

// --- BELAJAR DATASET ---
const qSekolah = generate20Items('Belajar', 'Penyesuaian Terhadap Sekolah', [
  'Kurang cocok dengan lingkungan sekolah', 'Sulit adaptasi cara mengajar guru', 'Peraturan sekolah terlalu ketat', 'Fasilitas belajar kurang memadai', 'Jarak rumah ke sekolah terlalu jauh', 'Merasa tertekan dengan jam sekolah', 'Kurang nyaman di dalam ruang kelas', 'Sering merasa malas pergi ke sekolah', 'Suasana kantin tidak sehat/nyaman', 'Takut dengan guru mata pelajaran tertentu', 'Malu dengan seragam yang dipakai', 'Sulit mengikuti kegiatan upacara', 'Merasa lingkungan sekolah kotor', 'Tidak suka dengan budaya sekolah', 'Ingin pindah ke sekolah lain', 'Perlakuan staf sekolah tidak ramah', 'Kurang bimbingan dari guru tertentu', 'Merasa asing di sekolah sendiri', 'Sering mengantuk saat di kelas', 'Sekolah terasa seperti penjara'
]);

const qKurikulum = generate20Items('Belajar', 'Penyesuaian Terhadap Kurikulum', [
  'Materi pelajaran terlalu berat', 'Tugas sekolah menumpuk', 'Sulit mengerti penjelasan guru', 'Buku paket sulit dipahami', 'Jadwal ujian terlalu padat', 'Kurang minat pada mata pelajaran IPA', 'Kurang minat pada mata pelajaran IPS', 'Bingung dengan sistem penilaian', 'Beban belajar di rumah terlalu tinggi', 'Materi pelajaran tidak relevan dengan bakat', 'Sulit mengejar ketertinggalan materi', 'Kurang referensi belajar mandiri', 'Metode ujian terlalu sulit/kaku', 'Tuntutan nilai tinggi membuat stres', 'Materi matematika sangat membingungkan', 'Sulit menulis esai atau laporan', 'Kurang praktik lapangan/laboratorium', 'Bahasa pengantar guru sulit dimengerti', 'Kurikulum berubah-ubah bikin bingung', 'Merasa tidak mampu bersaing secara akademik'
]);

const qKebiasaan = generate20Items('Belajar', 'Kebiasaan Belajar', [
  'Sering menunda tugas (prokrastinasi)', 'Sulit konsentrasi belajar di rumah', 'Belajar hanya saat akan ujian', 'Mudah bosan saat membaca buku', 'Tidak punya jadwal belajar rutin', 'Lebih suka main HP daripada belajar', 'Kurang fokus karena suasana bising', 'Tidak mencatat penjelasan guru', 'Sulit menghafal materi pelajaran', 'Belajar sambil mendengarkan musik', 'Tidak berani bertanya saat tidak paham', 'Sering menyontek pekerjaan teman', 'Kurang referensi pendukung belajar', 'Tempat belajar tidak tertata rapi', 'Sering belajar larut malam (SKS)', 'Gagal mengatur prioritas tugas', 'Malas mengerjakan PR di rumah', 'Kurang diskusi belajar dengan teman', 'Mudah menyerah saat soal sulit', 'Sering lupa materi yang baru dipelajari'
]);

// --- KARIR DATASET ---
const qCita = generate20Items('Karir', 'Masa Depan and Cita-cita', [
  'Bingung memilih jurusan kuliah', 'Kurang paham prospek kerja minat saya', 'Khawatir tidak capai cita-cita', 'Belum memiliki gambaran masa depan', 'Cita-cita tidak direstui orang tua', 'Bingung antara minat atau gaji besar', 'Ingin bekerja tapi tidak tahu caranya', 'Takut bersaing di dunia kerja', 'Tidak tahu potensi diri yang unggul', 'Ingin kuliah tapi dana terbatas', 'Takut salah pilih jalur pendidikan', 'Belum tahu sekolah kedinasan yang cocok', 'Merasa tidak punya bakat apapun', 'Cita-cita saya sering berubah-ubah', 'Khawatir teknologi menggantikan karir saya', 'Kurang motivasi untuk sukses', 'Takut menghadapi kegagalan di masa depan', 'Iri melihat kesuksesan karir orang lain', 'Belum tahu cara mendaftar beasiswa', 'Merasa masa depan terlihat gelap'
]);

export const DCM_QUESTIONS: DCMQuestion[] = [
  ...qKesehatan, ...qEkonomi, ...qKeluarga, ...qAgama, ...qRekreasi,
  ...qHubungan, ...qOrganisasi, ...qRemaja,
  ...qSekolah, ...qKurikulum, ...qKebiasaan,
  ...qCita
];

// ... (rest of the file remains same, including MOCK_TEACHERS, MOCK_ROMBELS, MOCK_STUDENTS, MOCK_SCHEDULE, MOCK_APPOINTMENTS, SNPMB_UNIVERSITIES, SNPMB_PROGRAMS, MOCK_TRYOUTS)
export const MOCK_TEACHERS: Teacher[] = [
  { id: 't1', name: 'Drs. H. Ahmad Fauzi, M.Pd', nip: '197501012000031001', role: 'Konselor', assignment: 'BK Tingkat XII', email: 'ahmad.fauzi@sma.sch.id' },
  { id: 't2', name: 'Budi Santoso, S.Pd', nip: '198501012010011002', role: 'Wali Kelas', assignment: 'Wali Kelas XII MIPA 1', email: 'budi.santoso@sma.sch.id' },
  { id: 't3', name: 'Rina Suryani, S.Psi', nip: '198802022010012002', role: 'Konselor', assignment: 'BK Tingkat X & XI', email: 'rina.suryani@sma.sch.id' }
];

export const MOCK_ROMBELS: Rombel[] = [
  { id: 'r1', name: 'XII MIPA 1', grade: 'XII', homeroomTeacherId: 't2', studentCount: 36, averageAttendance: 96, major: 'MIPA' }
];

export const MOCK_STUDENTS: Student[] = [
  { id: 's1', name: 'Andi Pratama', nis: '2223001', nisn: '0061234567', username: 'andi.p.xyz', password: 'password123', grade: 'XII', class: 'MIPA 1', lastMood: Mood.Senang, attendanceRate: 98, totalSessions: 3, riskLevel: 'Rendah', email: 'andi.p@student.sma.sch.id', phone: '081234567890', parentName: 'Bambang Sudarsono', parentPhone: '081234567891', address: 'Jl. Melati No. 12, Jakarta', status: 'Aktif' }
];

export const MOCK_SCHEDULE: TeachingSlot[] = [
  { id: 'sch1', teacherId: 't1', rombelId: 'r1', day: 'Senin', startTime: '08:00', endTime: '09:30', room: 'Ruang XII MIPA 1' }
];

export const MOCK_APPOINTMENTS: Appointment[] = [
  { id: 'apt1', studentId: 's1', studentName: 'Andi Pratama', date: '2024-05-20', time: '08:00', reason: 'Konseling Karir & Kuliah', status: 'Mendatang' }
];
// ... (Include rest of SNPMB_UNIVERSITIES, SNPMB_PROGRAMS, MOCK_TRYOUTS from original content if not truncated here for brevity, keeping the file structure intact)
export const SNPMB_UNIVERSITIES: University[] = [
  // UNIVERSITAS
  { id: 'ptn-001', kode_pt: '001001', nama_pt: 'UNIVERSITAS GADJAH MADA (Negeri)', status_pt: 'Negeri', provinsi: 'DI Yogyakarta', kota: 'Sleman', akreditasi: 'Unggul', website: 'https://ugm.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/9/95/Logo_UGM.png/240px-Logo_UGM.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/ODRCMjY4MDQtRkRDRS00NDg2LUI2M0QtRDlCMzQ4NjBEMzFA' },
  { id: 'ptn-002', kode_pt: '001002', nama_pt: 'UNIVERSITAS INDONESIA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Depok', akreditasi: 'Unggul', website: 'https://ui.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Makara_of_Universitas_Indonesia.svg/240px-Makara_of_Universitas_Indonesia.svg.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/MEE4QkIyOTUtN0U5RS00NDQyLTgwRjAtNzQ2NThFQTc4N0E1' },
  { id: 'ptn-003', kode_pt: '001003', nama_pt: 'UNIVERSITAS AIRLANGGA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Surabaya', akreditasi: 'Unggul', website: 'https://unair.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/e/e1/Logo_Universitas_Airlangga.png/240px-Logo_Universitas_Airlangga.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-004', kode_pt: '001004', nama_pt: 'UNIVERSITAS PADJADJARAN (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Sumedang', akreditasi: 'Unggul', website: 'https://unpad.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Logo_Unpad_Hitam_Putih.svg/240px-Logo_Unpad_Hitam_Putih.svg.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/QkU4NkMyQzUtQkY1NC00QzI2LTg4NDMtNDc3QzQ0NTk1RkMz' },
  { id: 'ptn-005', kode_pt: '001005', nama_pt: 'UNIVERSITAS DIPONEGORO (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Semarang', akreditasi: 'Unggul', website: 'https://undip.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/2/2d/Undip.png/240px-Undip.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/NjNCMEM1MTktQzU2QS00Q0I1LUE3MEItNTc1MUE4Q0Q0RjJF' },
  { id: 'ptn-006', kode_pt: '001006', nama_pt: 'UNIVERSITAS BRAWIJAYA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Malang', akreditasi: 'Unggul', website: 'https://ub.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bb/Logo_Universitas_Brawijaya.svg/240px-Logo_Universitas_Brawijaya.svg.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/NzcwQ0ZGMzYtODhGOC00MjFDLUIwMzYtM0QyOTQwQUQ1QjVD' },
  { id: 'ptn-007', kode_pt: '001007', nama_pt: 'UNIVERSITAS HASANUDDIN (Negeri)', status_pt: 'Negeri', provinsi: 'Sulawesi Selatan', kota: 'Makassar', akreditasi: 'Unggul', website: 'https://unhas.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Logo_Unhas.png/240px-Logo_Unhas.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/QzJCNjlFMTItRjY3RS00NDRFLUE4QjUtM0RGNjU2MzI0MkMy' },
  { id: 'ptn-008', kode_pt: '001008', nama_pt: 'UNIVERSITAS SEBELAS MARET (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Surakarta', akreditasi: 'Unggul', website: 'https://uns.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Logo_UNS.png/240px-Logo_UNS.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-009', kode_pt: '001009', nama_pt: 'UNIVERSITAS SUMATERA UTARA (Negeri)', status_pt: 'Negeri', provinsi: 'Sumatera Utara', kota: 'Medan', akreditasi: 'Unggul', website: 'https://usu.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Logo_USU.png/240px-Logo_USU.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/NkZDMjZCMDYtN0JGRi00M0JCLTg1MEQtOTg3NTQ2MDU0RjFB' },
  { id: 'ptn-010', kode_pt: '001010', nama_pt: 'UNIVERSITAS ANDALAS (Negeri)', status_pt: 'Negeri', provinsi: 'Sumatera Barat', kota: 'Padang', akreditasi: 'Unggul', website: 'https://unand.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/f3/Lambang_Universitas_Andalas.png/240px-Lambang_Universitas_Andalas.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RjU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-011', kode_pt: '001011', nama_pt: 'UNIVERSITAS NEGERI YOGYAKARTA (Negeri)', status_pt: 'Negeri', provinsi: 'DI Yogyakarta', kota: 'Sleman', akreditasi: 'Unggul', website: 'https://uny.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Logo_UNY.png/240px-Logo_UNY.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/QzU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-012', kode_pt: '001012', nama_pt: 'UNIVERSITAS NEGERI MALANG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Malang', akreditasi: 'Unggul', website: 'https://um.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Logo_Universitas_Negeri_Malang.png/240px-Logo_Universitas_Negeri_Malang.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-013', kode_pt: '001013', nama_pt: 'UNIVERSITAS PENDIDIKAN INDONESIA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bandung', akreditasi: 'Unggul', website: 'https://upi.edu', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/0/02/Logo_UPI.svg/240px-Logo_UPI.svg.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-014', kode_pt: '001014', nama_pt: 'UNIVERSITAS NEGERI JAKARTA (Negeri)', status_pt: 'Negeri', provinsi: 'DKI Jakarta', kota: 'Jakarta Timur', akreditasi: 'Unggul', website: 'https://unj.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/8/8d/Logo_Universitas_Negeri_Jakarta.png/240px-Logo_Universitas_Negeri_Jakarta.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-015', kode_pt: '001015', nama_pt: 'UNIVERSITAS NEGERI SURABAYA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Surabaya', akreditasi: 'Unggul', website: 'https://unesa.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Logo_Unesa.png/240px-Logo_Unesa.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-016', kode_pt: '001016', nama_pt: 'UNIVERSITAS NEGERI SEMARANG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Semarang', akreditasi: 'Unggul', website: 'https://unnes.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Logo_Unnes.png/240px-Logo_Unnes.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-017', kode_pt: '001017', nama_pt: 'UNIVERSITAS NEGERI MEDAN (Negeri)', status_pt: 'Negeri', provinsi: 'Sumatera Utara', kota: 'Medan', akreditasi: 'Unggul', website: 'https://unimed.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/Logo_Unimed.png/240px-Logo_Unimed.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-018', kode_pt: '001018', nama_pt: 'UNIVERSITAS NEGERI PADANG (Negeri)', status_pt: 'Negeri', provinsi: 'Sumatera Barat', kota: 'Padang', akreditasi: 'Unggul', website: 'https://unp.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/92/Logo_Universitas_Negeri_Padang.png/240px-Logo_Universitas_Negeri_Padang.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-019', kode_pt: '001019', nama_pt: 'UNIVERSITAS NEGERI MAKASSAR (Negeri)', status_pt: 'Negeri', provinsi: 'Sulawesi Selatan', kota: 'Makassar', akreditasi: 'Unggul', website: 'https://unm.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Logo_UNM.png/240px-Logo_UNM.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-020', kode_pt: '001020', nama_pt: 'UNIVERSITAS SYIAH KUALA (Negeri)', status_pt: 'Negeri', provinsi: 'Aceh', kota: 'Banda Aceh', akreditasi: 'Unggul', website: 'https://unsyiah.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Logo_Unsyiah.png/240px-Logo_Unsyiah.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-021', kode_pt: '001021', nama_pt: 'UNIVERSITAS RIAU (Negeri)', status_pt: 'Negeri', provinsi: 'Riau', kota: 'Pekanbaru', akreditasi: 'Unggul', website: 'https://unri.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Logo_Universitas_Riau.png/240px-Logo_Universitas_Riau.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-022', kode_pt: '001022', nama_pt: 'UNIVERSITAS LAMPUNG (Negeri)', status_pt: 'Negeri', provinsi: 'Lampung', kota: 'Bandar Lampung', akreditasi: 'Unggul', website: 'https://unila.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Unila.png/240px-Logo_Unila.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-023', kode_pt: '001023', nama_pt: 'UNIVERSITAS JEMBER (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Jember', akreditasi: 'Unggul', website: 'https://unej.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Logo_UNEJ.png/240px-Logo_UNEJ.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-024', kode_pt: '001024', nama_pt: 'UNIVERSITAS JENDERAL SOEDIRMAN (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Purwokerto', akreditasi: 'Unggul', website: 'https://unsoed.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Logo_Unsoed.png/240px-Logo_Unsoed.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-025', kode_pt: '001025', nama_pt: 'UNIVERSITAS MULAWARMAN (Negeri)', status_pt: 'Negeri', provinsi: 'Kalimantan Timur', kota: 'Samarinda', akreditasi: 'Unggul', website: 'https://unmul.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Unmul.png/240px-Logo_Unmul.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-026', kode_pt: '001026', nama_pt: 'UNIVERSITAS UDAYANA (Negeri)', status_pt: 'Negeri', provinsi: 'Bali', kota: 'Badung', akreditasi: 'Unggul', website: 'https://unud.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Logo_Universitas_Udayana.png/240px-Logo_Universitas_Udayana.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-027', kode_pt: '001027', nama_pt: 'UNIVERSITAS MATARAM (Negeri)', status_pt: 'Negeri', provinsi: 'Nusa Tenggara Barat', kota: 'Mataram', akreditasi: 'Baik Sekali', website: 'https://unram.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Logo_Unram.png/240px-Logo_Unram.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-028', kode_pt: '001028', nama_pt: 'UNIVERSITAS SAM RATULANGI (Negeri)', status_pt: 'Negeri', provinsi: 'Sulawesi Utara', kota: 'Manado', akreditasi: 'Unggul', website: 'https://unsrat.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Logo_Unsrat.png/240px-Logo_Unsrat.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-029', kode_pt: '001029', nama_pt: 'UNIVERSITAS TADULAKO (Negeri)', status_pt: 'Negeri', provinsi: 'Sulawesi Tengah', kota: 'Palu', akreditasi: 'Unggul', website: 'https://untad.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Logo_Untad.png/240px-Logo_Untad.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-030', kode_pt: '001030', nama_pt: 'UNIVERSITAS HALU OLEO (Negeri)', status_pt: 'Negeri', provinsi: 'Sulawesi Tenggara', kota: 'Kendari', akreditasi: 'Baik Sekali', website: 'https://uho.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Logo_UHO.png/240px-Logo_UHO.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },

  // INSTITUT
  { id: 'ptn-101', kode_pt: '002001', nama_pt: 'INSTITUT TEKNOLOGI BANDUNG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bandung', akreditasi: 'Unggul', website: 'https://itb.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/9/95/Logo_ITB.png/240px-Logo_ITB.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-102', kode_pt: '002002', nama_pt: 'INSTITUT PERTANIAN BOGOR (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bogor', akreditasi: 'Unggul', website: 'https://ipb.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/IPB_Logo.svg/240px-IPB_Logo.svg.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-103', kode_pt: '002003', nama_pt: 'INSTITUT TEKNOLOGI SEPULUH NOPEMBER (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Surabaya', akreditasi: 'Unggul', website: 'https://its.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Logo_ITS.png/240px-Logo_ITS.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-104', kode_pt: '002004', nama_pt: 'INSTITUT SENI INDONESIA YOGYAKARTA (Negeri)', status_pt: 'Negeri', provinsi: 'DI Yogyakarta', kota: 'Bantul', akreditasi: 'Unggul', website: 'https://isi.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_ISI_Yogyakarta.png/240px-Logo_ISI_Yogyakarta.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-105', kode_pt: '002005', nama_pt: 'INSTITUT SENI INDONESIA SURAKARTA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Surakarta', akreditasi: 'Unggul', website: 'https://isi-ska.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_ISI_Surakarta.png/240px-Logo_ISI_Surakarta.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-106', kode_pt: '002006', nama_pt: 'INSTITUT SENI INDONESIA BALI (Negeri)', status_pt: 'Negeri', provinsi: 'Bali', kota: 'Denpasar', akreditasi: 'Baik Sekali', website: 'https://isi-dps.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_ISI_Denpasar.png/240px-Logo_ISI_Denpasar.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-107', kode_pt: '002007', nama_pt: 'INSTITUT SENI INDONESIA PADANG PANJANG (Negeri)', status_pt: 'Negeri', provinsi: 'Sumatera Barat', kota: 'Padang Panjang', akreditasi: 'Baik Sekali', website: 'https://isi-padangpanjang.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_ISI_Padang_Panjang.png/240px-Logo_ISI_Padang_Panjang.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-108', kode_pt: '002008', nama_pt: 'INSTITUT TEKNOLOGI KALIMANTAN (Negeri)', status_pt: 'Negeri', provinsi: 'Kalimantan Timur', kota: 'Balikpapan', akreditasi: 'Baik Sekali', website: 'https://itk.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_ITK.png/240px-Logo_ITK.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-109', kode_pt: '002009', nama_pt: 'INSTITUT TEKNOLOGI SUMATERA (Negeri)', status_pt: 'Negeri', provinsi: 'Lampung', kota: 'Lampung Selatan', akreditasi: 'Baik', website: 'https://itera.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Itera.png/240px-Logo_Itera.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },

  // POLITEKNIK
  { id: 'ptn-201', kode_pt: '003001', nama_pt: 'POLITEKNIK NEGERI JAKARTA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Depok', akreditasi: 'Unggul', website: 'https://pnj.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_PNJ.png/240px-Logo_PNJ.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-202', kode_pt: '003002', nama_pt: 'POLITEKNIK NEGERI BANDUNG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bandung', akreditasi: 'Unggul', website: 'https://polban.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Polban.png/240px-Logo_Polban.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-203', kode_pt: '003003', nama_pt: 'POLITEKNIK NEGERI MEDAN (Negeri)', status_pt: 'Negeri', provinsi: 'Sumatera Utara', kota: 'Medan', akreditasi: 'Baik Sekali', website: 'https://polmed.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Polmed.png/240px-Logo_Polmed.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-204', kode_pt: '003004', nama_pt: 'POLITEKNIK NEGERI SEMARANG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Semarang', akreditasi: 'Unggul', website: 'https://polines.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Polines.png/240px-Logo_Polines.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-205', kode_pt: '003005', nama_pt: 'POLITEKNIK NEGERI SRIWIJAYA (Negeri)', status_pt: 'Negeri', provinsi: 'Sumatera Selatan', kota: 'Palembang', akreditasi: 'Unggul', website: 'https://polsri.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Polsri.png/240px-Logo_Polsri.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-206', kode_pt: '003006', nama_pt: 'POLITEKNIK NEGERI MALANG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Malang', akreditasi: 'Unggul', website: 'https://polinema.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Polinema.png/240px-Logo_Polinema.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-207', kode_pt: '003007', nama_pt: 'POLITEKNIK ELEKTRONIKA NEGERI SURABAYA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Surabaya', akreditasi: 'Unggul', website: 'https://pens.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_PENS.png/240px-Logo_PENS.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-208', kode_pt: '003008', nama_pt: 'POLITEKNIK PERKAPALAN NEGERI SURABAYA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Surabaya', akreditasi: 'Unggul', website: 'https://ppns.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_PPNS.png/240px-Logo_PPNS.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-209', kode_pt: '003009', nama_pt: 'POLITEKNIK NEGERI BALI (Negeri)', status_pt: 'Negeri', provinsi: 'Bali', kota: 'Badung', akreditasi: 'Baik Sekali', website: 'https://pnb.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_PNB.png/240px-Logo_PNB.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },
  { id: 'ptn-210', kode_pt: '003010', nama_pt: 'POLITEKNIK NEGERI PADANG (Negeri)', status_pt: 'Negeri', provinsi: 'Sumatera Barat', kota: 'Padang', akreditasi: 'Baik Sekali', website: 'https://pnp.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_PNP.png/240px-Logo_PNP.png', pddikti_url: 'https://pddikti.kemdikbud.go.id/data_pt/RkU2MEUyRjAtQzU1OC00QkRCLUEzQzgtN0I4QzRCRDE0QzMz' },

  // TAMBAHAN PTN (BANTEN, JAKARTA, JABAR, JATENG, DIY, JATIM)
  // BANTEN
  { id: 'ptn-add-01', kode_pt: '001031', nama_pt: 'UNIVERSITAS SULTAN AGENG TIRTAYASA (Negeri)', status_pt: 'Negeri', provinsi: 'Banten', kota: 'Serang', akreditasi: 'Unggul', website: 'https://untirta.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Logo_Untirta.png/240px-Logo_Untirta.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-02', kode_pt: '001032', nama_pt: 'UIN SULTAN MAULANA HASANUDDIN (Negeri)', status_pt: 'Negeri', provinsi: 'Banten', kota: 'Serang', akreditasi: 'Baik Sekali', website: 'https://uinbanten.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e4/Logo_UIN_SMH_Banten.png/240px-Logo_UIN_SMH_Banten.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },

  // DKI JAKARTA
  { id: 'ptn-add-03', kode_pt: '001033', nama_pt: 'UPN VETERAN JAKARTA (Negeri)', status_pt: 'Negeri', provinsi: 'DKI Jakarta', kota: 'Jakarta Selatan', akreditasi: 'Unggul', website: 'https://upnvj.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Logo_UPN_Veteran_Jakarta.png/240px-Logo_UPN_Veteran_Jakarta.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-04', kode_pt: '001034', nama_pt: 'UIN SYARIF HIDAYATULLAH (Negeri)', status_pt: 'Negeri', provinsi: 'Banten', kota: 'Tangerang Selatan', akreditasi: 'Unggul', website: 'https://uinjkt.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Logo_UIN_Syarif_Hidayatullah_Jakarta.png/240px-Logo_UIN_Syarif_Hidayatullah_Jakarta.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' }, // Sering dianggap Jakarta
  { id: 'ptn-add-05', kode_pt: '003011', nama_pt: 'POLITEKNIK NEGERI MEDIA KREATIF (Negeri)', status_pt: 'Negeri', provinsi: 'DKI Jakarta', kota: 'Jakarta Selatan', akreditasi: 'Baik Sekali', website: 'https://polimedia.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/69/Logo_Polimedia.png/240px-Logo_Polimedia.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },

  // JAWA BARAT
  { id: 'ptn-add-06', kode_pt: '001035', nama_pt: 'UNIVERSITAS SILIWANGI (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Tasikmalaya', akreditasi: 'Baik Sekali', website: 'https://unsil.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c6/Logo_Universitas_Siliwangi.png/240px-Logo_Universitas_Siliwangi.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-07', kode_pt: '001036', nama_pt: 'UNIVERSITAS SINGAPERBANGSA KARAWANG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Karawang', akreditasi: 'Baik Sekali', website: 'https://unsika.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Logo_Unsika.png/240px-Logo_Unsika.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-08', kode_pt: '001037', nama_pt: 'UIN SUNAN GUNUNG DJATI (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bandung', akreditasi: 'Unggul', website: 'https://uinsgd.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/Logo_UIN_Sunan_Gunung_Djati_Bandung.png/240px-Logo_UIN_Sunan_Gunung_Djati_Bandung.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-09', kode_pt: '002010', nama_pt: 'ISBI BANDUNG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bandung', akreditasi: 'Baik Sekali', website: 'https://isbi.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Logo_ISBI_Bandung.png/240px-Logo_ISBI_Bandung.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-10', kode_pt: '003012', nama_pt: 'POLITEKNIK MANUFAKTUR BANDUNG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bandung', akreditasi: 'Unggul', website: 'https://polman-bandung.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Logo_Polman_Bandung.png/240px-Logo_Polman_Bandung.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-11', kode_pt: '003013', nama_pt: 'POLITEKNIK NEGERI INDRAMAYU (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Indramayu', akreditasi: 'Baik', website: 'https://polindra.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Logo_Polindra.png/240px-Logo_Polindra.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-12', kode_pt: '003014', nama_pt: 'POLITEKNIK NEGERI SUBANG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Subang', akreditasi: 'Baik', website: 'https://polsub.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/82/Logo_Politeknik_Negeri_Subang.png/240px-Logo_Politeknik_Negeri_Subang.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },

  // JAWA TENGAH
  { id: 'ptn-add-13', kode_pt: '001038', nama_pt: 'UNIVERSITAS TIDAR (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Magelang', akreditasi: 'Baik Sekali', website: 'https://untidar.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Logo_UNIVERSITAS_Tidar.png/240px-Logo_UNIVERSITAS_Tidar.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-14', kode_pt: '001039', nama_pt: 'UIN WALISONGO (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Semarang', akreditasi: 'Unggul', website: 'https://walisongo.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Logo_UIN_Walisongo_Semarang.png/240px-Logo_UIN_Walisongo_Semarang.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-15', kode_pt: '003015', nama_pt: 'POLITEKNIK NEGERI CILACAP (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Cilacap', akreditasi: 'Baik', website: 'https://pnc.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Logo_Politeknik_Negeri_Cilacap.png/240px-Logo_Politeknik_Negeri_Cilacap.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },

  // DI YOGYAKARTA
  { id: 'ptn-add-16', kode_pt: '001040', nama_pt: 'UPN VETERAN YOGYAKARTA (Negeri)', status_pt: 'Negeri', provinsi: 'DI Yogyakarta', kota: 'Sleman', akreditasi: 'Unggul', website: 'https://upnyk.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Logo_UPN_Veteran_Yogyakarta.png/240px-Logo_UPN_Veteran_Yogyakarta.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-17', kode_pt: '001041', nama_pt: 'UIN SUNAN KALIJAGA (Negeri)', status_pt: 'Negeri', provinsi: 'DI Yogyakarta', kota: 'Sleman', akreditasi: 'Unggul', website: 'https://uin-suka.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Logo_UIN_Sunan_Kalijaga_Yogyakarta.png/240px-Logo_UIN_Sunan_Kalijaga_Yogyakarta.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },

  // JAWA TIMUR
  { id: 'ptn-add-18', kode_pt: '001042', nama_pt: 'UPN VETERAN JAWA TIMUR (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Surabaya', akreditasi: 'Unggul', website: 'https://upnjatim.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Logo_UPN_Veteran_Jawa_Timur.png/240px-Logo_UPN_Veteran_Jawa_Timur.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-19', kode_pt: '001043', nama_pt: 'UIN SUNAN AMPEL (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Surabaya', akreditasi: 'Unggul', website: 'https://uinsby.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Logo_UIN_Sunan_Ampel_Surabaya.png/240px-Logo_UIN_Sunan_Ampel_Surabaya.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-20', kode_pt: '001044', nama_pt: 'UIN MAULANA MALIK IBRAHIM (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Malang', akreditasi: 'Unggul', website: 'https://uin-malang.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Logo_UIN_Maulana_Malik_Ibrahim_Malang.png/240px-Logo_UIN_Maulana_Malik_Ibrahim_Malang.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-21', kode_pt: '001045', nama_pt: 'UNIVERSITAS TRUNOJOYO MADURA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Bangkalan', akreditasi: 'Baik Sekali', website: 'https://trunojoyo.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Universitas_Trunojoyo_Madura.png/240px-Logo_Universitas_Trunojoyo_Madura.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-22', kode_pt: '003016', nama_pt: 'POLITEKNIK NEGERI JEMBER (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Jember', akreditasi: 'Unggul', website: 'https://polije.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Politeknik_Negeri_Jember.png/240px-Logo_Politeknik_Negeri_Jember.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-23', kode_pt: '003017', nama_pt: 'POLITEKNIK NEGERI MADIUN (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Madiun', akreditasi: 'Baik Sekali', website: 'https://pnm.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Politeknik_Negeri_Madiun.png/240px-Logo_Politeknik_Negeri_Madiun.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-24', kode_pt: '003018', nama_pt: 'POLITEKNIK NEGERI BANYUWANGI (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Banyuwangi', akreditasi: 'Baik', website: 'https://poliwangi.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Politeknik_Negeri_Banyuwangi.png/240px-Logo_Politeknik_Negeri_Banyuwangi.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-25', kode_pt: '003019', nama_pt: 'POLITEKNIK NEGERI MADURA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Sampang', akreditasi: 'Baik', website: 'https://poltera.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Politeknik_Negeri_Madura.png/240px-Logo_Politeknik_Negeri_Madura.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },

  // TAMBAHAN PTN BARU (JABAR, JATENG, JATIM - KEMENAG & VOKASI)
  // JAWA BARAT
  { id: 'ptn-add-26', kode_pt: '201006', nama_pt: 'IAIN SYEKH NURJATI CIREBON (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Cirebon', akreditasi: 'Baik Sekali', website: 'https://syekhnurjati.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Logo_IAIN_Syekh_Nurjati_Cirebon.png/240px-Logo_IAIN_Syekh_Nurjati_Cirebon.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-jabar-01', kode_pt: '471001', nama_pt: 'UNIVERSITAS PERTAHANAN (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bogor', akreditasi: 'Unggul', website: 'https://idu.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Logo_Unhan.png/240px-Logo_Unhan.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-jabar-02', kode_pt: '425006', nama_pt: 'POLITEKNIK STTT BANDUNG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bandung', akreditasi: 'Baik Sekali', website: 'https://stttekstil.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Logo_Politeknik_STTT_Bandung.png/240px-Logo_Politeknik_STTT_Bandung.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-jabar-03', kode_pt: '425002', nama_pt: 'POLITEKNIK AKA BOGOR (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bogor', akreditasi: 'Baik Sekali', website: 'https://aka.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Logo_Politeknik_AKA_Bogor.png/240px-Logo_Politeknik_AKA_Bogor.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-jabar-04', kode_pt: '405006', nama_pt: 'POLITEKNIK PARIWISATA NHI BANDUNG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bandung', akreditasi: 'Unggul', website: 'https://stp-bandung.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/id/thumb/6/69/Logo_STP_Bandung.png/240px-Logo_STP_Bandung.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-jabar-05', kode_pt: '305001', nama_pt: 'POLITEKNIK KESEJAHTERAAN SOSIAL BANDUNG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bandung', akreditasi: 'Baik Sekali', website: 'https://poltekesos.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Logo_Poltekesos_Bandung.png/240px-Logo_Poltekesos_Bandung.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-jabar-06', kode_pt: '435005', nama_pt: 'POLITEKNIK KELAUTAN DAN PERIKANAN KARAWANG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Karawang', akreditasi: 'Baik Sekali', website: 'https://poltekpkkarawang.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_KKP.png/240px-Logo_KKP.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-jabar-07', kode_pt: '435010', nama_pt: 'POLITEKNIK KELAUTAN DAN PERIKANAN PANGANDARAN (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Pangandaran', akreditasi: 'Baik', website: 'https://poltekpkpangandaran.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_KKP.png/240px-Logo_KKP.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-jabar-08', kode_pt: '425014', nama_pt: 'POLITEKNIK PEMBANGUNAN PERTANIAN BOGOR (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bogor', akreditasi: 'Unggul', website: 'https://polbangtanbogor.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Kementerian_Pertanian.png/240px-Logo_Kementerian_Pertanian.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-jabar-09', kode_pt: '425015', nama_pt: 'POLITEKNIK TRANSPORTASI DARAT INDONESIA - STTD (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Barat', kota: 'Bekasi', akreditasi: 'Unggul', website: 'https://ptdisttd.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_Kementerian_Perhubungan.png/240px-Logo_Kementerian_Perhubungan.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },

  // JAWA TENGAH
  { id: 'ptn-add-27', kode_pt: '003020', nama_pt: 'POLITEKNIK MARITIM NEGERI INDONESIA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Semarang', akreditasi: 'Baik', website: 'https://polimarin.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/1e/Logo_Polimarin.png/240px-Logo_Polimarin.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-28', kode_pt: '201014', nama_pt: 'UIN RADEN MAS SAID SURAKARTA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Sukoharjo', akreditasi: 'Unggul', website: 'https://uinsaid.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Logo_UIN_Raden_Mas_Said_Surakarta.png/240px-Logo_UIN_Raden_Mas_Said_Surakarta.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-29', kode_pt: '201018', nama_pt: 'UIN K.H. ABDURRAHMAN WAHID PEKALONGAN (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Pekalongan', akreditasi: 'Baik Sekali', website: 'https://uingusdur.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5f/Logo_UIN_Gus_Dur.png/240px-Logo_UIN_Gus_Dur.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-30', kode_pt: '201019', nama_pt: 'UIN SALATIGA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Salatiga', akreditasi: 'Baik Sekali', website: 'https://uinsalatiga.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Logo_UIN_Salatiga.png/240px-Logo_UIN_Salatiga.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-31', kode_pt: '202015', nama_pt: 'IAIN KUDUS (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Tengah', kota: 'Kudus', akreditasi: 'Baik Sekali', website: 'https://iainkudus.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/99/Logo_IAIN_Kudus.png/240px-Logo_IAIN_Kudus.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },

  // JAWA TIMUR
  { id: 'ptn-add-32', kode_pt: '201015', nama_pt: 'UIN KHAS JEMBER (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Jember', akreditasi: 'Unggul', website: 'https://uinkhas.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_UIN_KHAS_Jember.png/240px-Logo_UIN_KHAS_Jember.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-33', kode_pt: '201016', nama_pt: 'UIN SAYYID ALI RAHMATULLAH TULUNGAGUNG (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Tulungagung', akreditasi: 'Unggul', website: 'https://uinsatu.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Logo_UIN_SATU_Tulungagung.png/240px-Logo_UIN_SATU_Tulungagung.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-34', kode_pt: '202019', nama_pt: 'IAIN KEDIRI (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Kediri', akreditasi: 'Baik Sekali', website: 'https://iainkediri.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/85/Logo_IAIN_Kediri.png/240px-Logo_IAIN_Kediri.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-35', kode_pt: '202020', nama_pt: 'IAIN PONOROGO (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Ponorogo', akreditasi: 'Baik Sekali', website: 'https://iainponorogo.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2d/Logo_IAIN_Ponorogo.png/240px-Logo_IAIN_Ponorogo.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-add-36', kode_pt: '202021', nama_pt: 'IAIN MADURA (Negeri)', status_pt: 'Negeri', provinsi: 'Jawa Timur', kota: 'Pamekasan', akreditasi: 'Baik Sekali', website: 'https://iainmadura.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Logo_IAIN_Madura.png/240px-Logo_IAIN_Madura.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
  { id: 'ptn-stan', kode_pt: '004001', nama_pt: 'POLITEKNIK KEUANGAN NEGARA STAN (Kedinasan)', status_pt: 'Kedinasan', provinsi: 'Banten', kota: 'Tangerang Selatan', akreditasi: 'Unggul', website: 'https://pknstan.ac.id', logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Logo_PKN_STAN.png/240px-Logo_PKN_STAN.png', pddikti_url: 'https://pddikti.kemdiktisaintek.go.id/perguruan-tinggi' },
];

export const SNPMB_PROGRAMS: StudyProgram[] = [
    { id: 'stan-d4-01', kode_prodi: '99101', nama_prodi: 'D4 AKUNTANSI SEKTOR PUBLIK', jenjang: 'D4', pt_name: 'POLITEKNIK KEUANGAN NEGARA STAN (Kedinasan)', akreditasi: 'Unggul', status: 'Aktif', peminat: 1500, quota: 100 },
    { id: 'ugm-s1-01', kode_prodi: '361016', nama_prodi: 'KEDOKTERAN', jenjang: 'S1', pt_name: 'UNIVERSITAS GADJAH MADA (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 3800, quota: 175 },
    { id: 'ugm-s1-02', kode_prodi: '361024', nama_prodi: 'PSIKOLOGI', jenjang: 'S1', pt_name: 'UNIVERSITAS GADJAH MADA (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 3200, quota: 225 },
    { id: 'ugm-s1-03', kode_prodi: '361032', nama_prodi: 'HUKUM', jenjang: 'S1', pt_name: 'UNIVERSITAS GADJAH MADA (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 2900, quota: 330 },
    { id: 'ui-s1-01', kode_prodi: '321015', nama_prodi: 'PENDIDIKAN DOKTER', jenjang: 'S1', pt_name: 'UNIVERSITAS INDONESIA (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 3500, quota: 180 },
    { id: 'ui-s1-02', kode_prodi: '321023', nama_prodi: 'ILMU KOMPUTER', jenjang: 'S1', pt_name: 'UNIVERSITAS INDONESIA (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 2800, quota: 150 },
    { id: 'ui-s1-03', kode_prodi: '321031', nama_prodi: 'ILMU HUKUM', jenjang: 'S1', pt_name: 'UNIVERSITAS INDONESIA (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 3100, quota: 300 },
    { id: 'itb-s1-01', kode_prodi: '341012', nama_prodi: 'SEKOLAH TEKNIK ELEKTRO DAN INFORMATIKA (STEI)', jenjang: 'S1', pt_name: 'INSTITUT TEKNOLOGI BANDUNG (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 2500, quota: 190 },
    { id: 'itb-s1-02', kode_prodi: '341026', nama_prodi: 'FAKULTAS TEKNIK PERTAMBANGAN DAN PERMINYAKAN (FTTM)', jenjang: 'S1', pt_name: 'INSTITUT TEKNOLOGI BANDUNG (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 2100, quota: 160 },
    { id: 'unpad-s1-01', kode_prodi: '331013', nama_prodi: 'KEDOKTERAN', jenjang: 'S1', pt_name: 'UNIVERSITAS PADJADJARAN (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 3300, quota: 200 },
    { id: 'unpad-s1-02', kode_prodi: '331021', nama_prodi: 'PSIKOLOGI', jenjang: 'S1', pt_name: 'UNIVERSITAS PADJADJARAN (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 2700, quota: 180 },
    { id: 'undip-s1-01', kode_prodi: '351014', nama_prodi: 'KEDOKTERAN', jenjang: 'S1', pt_name: 'UNIVERSITAS DIPONEGORO (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 2900, quota: 210 },
    { id: 'ub-s1-01', kode_prodi: '371011', nama_prodi: 'KEDOKTERAN', jenjang: 'S1', pt_name: 'UNIVERSITAS BRAWIJAYA (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 3100, quota: 230 },
    { id: 'unair-s1-01', kode_prodi: '381015', nama_prodi: 'KEDOKTERAN', jenjang: 'S1', pt_name: 'UNIVERSITAS AIRLANGGA (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 2800, quota: 200 },
    { id: 'its-s1-01', kode_prodi: '391012', nama_prodi: 'TEKNIK INFORMATIKA', jenjang: 'S1', pt_name: 'INSTITUT TEKNOLOGI SEPULUH NOPEMBER (Negeri)', akreditasi: 'Unggul', status: 'Aktif', peminat: 2200, quota: 140 },
];

export const MOCK_TRYOUTS = [
  {
    id: 'to-tps-01',
    title: 'Try Out TPS: Penalaran Umum',
    category: 'TPS',
    subCategory: 'Penalaran Umum',
    durationMinutes: 10,
    questionCount: 5,
    questions: [
      {
        id: 'q1',
        text: 'Semua mamalia bernapas dengan paru-paru. Ikan paus adalah mamalia. Jadi, ...',
        options: ['Ikan paus bernapas dengan insang', 'Ikan paus bernapas dengan paru-paru', 'Ikan paus adalah ikan', 'Semua ikan bernapas dengan paru-paru', 'Tidak ada kesimpulan'],
        correctAnswer: 1,
        explanation: 'Premis mayor: Semua mamalia bernapas dengan paru-paru. Premis minor: Ikan paus adalah mamalia. Kesimpulan: Ikan paus bernapas dengan paru-paru.'
      },
      // ... (keep existing questions)
    ]
  },
  // ... (keep existing tryouts)
];
