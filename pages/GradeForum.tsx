import React, { useState, useMemo } from 'react';
import { UserRole, ForumPost, ForumComment } from '../types';

interface GradeForumProps {
  userRole: UserRole;
  userGrade?: string; // For students
  userName: string;
  userId: string;
  posts: ForumPost[];
  setPosts: (posts: ForumPost[]) => void;
}

const GradeForum: React.FC<GradeForumProps> = ({ userRole, userGrade, userName, userId, posts = [], setPosts }) => {
  const [selectedGrade, setSelectedGrade] = useState<string>(userGrade || 'XII');
  const [newPostContent, setNewPostContent] = useState('');
  const [commentInputs, setCommentInputs] = useState<Record<string, string>>({});

  const isPrivileged = userRole !== 'student';

  // Jika siswa, paksa selectedGrade ke kelas mereka
  // Jika pengguna berhak istimewa, izinkan mengubah selectedGrade
  const activeGrade = userRole === 'student' ? (userGrade || 'XII') : selectedGrade;

  const filteredPosts = useMemo(() => {
    return (posts || []).filter(p => p.grade === activeGrade).sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }, [posts, activeGrade]);

  const getDisplayName = (originalName: string, role: UserRole) => {
    // Jika penulis bukan siswa (Staff/Guru), selalu tampilkan nama
    if (role !== 'student') {
      let roleLabel = role as string;
      if (role === 'super_admin') roleLabel = 'Super Konselor';
      if (role === 'counselor') roleLabel = 'Konselor';
      if (role === 'principal') roleLabel = 'Kepala Sekolah';
      if (role === 'homeroom') roleLabel = 'Wali Kelas';
      if (role === 'teacher') roleLabel = 'Guru';
      if (role === 'supervisor') roleLabel = 'Pengawas';
      return `${originalName} (${roleLabel})`;
    }

    // Jika penulis adalah siswa:
    // Jika penonton berhak istimewa (Staff), tampilkan nama
    if (isPrivileged) return `${originalName} (Siswa)`;

    // Sebaliknya (siswa melihat siswa), itu anonim
    return 'Anonim';
  };

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost: ForumPost = {
      id: `p-${Date.now()}`,
      grade: activeGrade,
      userId: userId,
      userName: userName,
      userRole: userRole,
      content: newPostContent,
      timestamp: new Date().toISOString(),
      likes: 0,
      comments: []
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  const handleCommentSubmit = (postId: string) => {
    const content = commentInputs[postId];
    if (!content?.trim()) return;

    const newComment: ForumComment = {
      id: `c-${Date.now()}`,
      postId,
      userId: userId,
      userName: userName,
      userRole: userRole,
      content: content,
      timestamp: new Date().toISOString()
    };

    setPosts(posts.map(p => {
      if (p.id === postId) {
        return { ...p, comments: [...p.comments, newComment] };
      }
      return p;
    }));

    setCommentInputs({ ...commentInputs, [postId]: '' });
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(p => {
      if (p.id === postId) {
        return { ...p, likes: p.likes + 1 };
      }
      return p;
    }));
  };

  const handleDeleteComment = (postId: string, commentId: string) => {
    if (confirm('Yakin ingin menghapus komentar ini?')) {
      setPosts(posts.map(p => {
        if (p.id === postId) {
          return { ...p, comments: p.comments.filter(c => c.id !== commentId) };
        }
        return p;
      }));
    }
  };

  const handleDeletePost = (postId: string) => {
    if (confirm('Yakin ingin menghapus postingan ini?')) {
      setPosts(posts.filter(p => p.id !== postId));
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500 pb-20">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">Forum Angkatan</h2>
          <p className="text-slate-500 text-sm">Ruang diskusi siswa per angkatan. Identitas disamarkan.</p>
        </div>

        {isPrivileged && (
          <div className="flex gap-2 p-1 bg-slate-100 rounded-2xl w-fit">
            {['X', 'XI', 'XII'].map(grade => (
              <button
                key={grade}
                onClick={() => setSelectedGrade(grade)}
                className={`px-5 py-2.5 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeGrade === grade ? 'bg-white text-teal-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                Kelas {grade}
              </button>
            ))}
          </div>
        )}
        {!isPrivileged && (
          <div className="px-5 py-2.5 bg-teal-50 text-teal-600 rounded-xl text-xs font-black uppercase tracking-widest">
            Angkatan {activeGrade}
          </div>
        )}
      </header>

      {/* New Post Input */}
      <div className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm">
        <form onSubmit={handlePostSubmit}>
          <textarea
            value={newPostContent}
            onChange={(e) => setNewPostContent(e.target.value)}
            placeholder={`Tulis sesuatu untuk angkatan ${activeGrade}... (Identitasmu akan disamarkan)`}
            className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-500/20 transition-all resize-none h-24"
          />
          <div className="flex justify-end mt-3">
            <button
              type="submit"
              disabled={!newPostContent.trim()}
              className="px-6 py-2.5 bg-teal-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-teal-700 transition-all shadow-lg shadow-teal-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Kirim
            </button>
          </div>
        </form>
      </div>

      {/* Posts List */}
      <div className="space-y-6">
        {filteredPosts.map(post => (
          <div key={post.id} className="bg-white p-6 md:p-8 rounded-[2.5rem] border border-slate-100 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm ${post.userRole === 'counselor' ? 'bg-emerald-500' : 'bg-teal-500'}`}>
                  {getDisplayName(post.userName, post.userRole).charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-black text-slate-800">
                    {getDisplayName(post.userName, post.userRole)}
                  </h4>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">
                    {new Date(post.timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {isPrivileged && (
                  <span className="px-2 py-1 bg-slate-100 text-slate-500 text-[9px] font-bold rounded uppercase">
                    {post.userRole}
                  </span>
                )}
                {userRole === 'super_admin' && (
                  <button
                    onClick={() => handleDeletePost(post.id)}
                    className="p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-all"
                    title="Hapus Postingan"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                  </button>
                )}
              </div>
            </div>

            <p className="text-slate-700 leading-relaxed mb-6 whitespace-pre-wrap">{post.content}</p>

            <div className="flex items-center gap-4 mb-6 border-b border-slate-50 pb-4">
              <button onClick={() => handleLike(post.id)} className="flex items-center gap-2 text-slate-400 hover:text-rose-500 transition-colors group">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:fill-rose-500"><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>
                <span className="text-xs font-bold">{post.likes}</span>
              </button>
              <div className="flex items-center gap-2 text-slate-400">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                <span className="text-xs font-bold">{post.comments.length} Komentar</span>
              </div>
            </div>

            {/* Comments Section */}
            <div className="space-y-4 pl-4 md:pl-6 border-l-2 border-slate-100">
              {post.comments.map(comment => (
                <div key={comment.id} className="bg-slate-50 p-4 rounded-2xl relative group">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-xs font-black text-slate-700 pr-6">
                      {getDisplayName(comment.userName, comment.userRole)}
                    </span>
                    <span className="text-[9px] text-slate-400 font-bold shrink-0">
                      {new Date(comment.timestamp).toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 pr-6">{comment.content}</p>

                  {userRole === 'super_admin' && (
                    <button
                      onClick={() => handleDeleteComment(post.id, comment.id)}
                      className="absolute top-3 right-3 p-1.5 text-slate-300 hover:text-rose-500 hover:bg-rose-50 rounded-lg opacity-0 group-hover:opacity-100 transition-all"
                      title="Hapus Komentar"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18" /><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" /><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" /></svg>
                    </button>
                  )}
                </div>
              ))}

              <div className="flex gap-2 mt-4">
                <input
                  type="text"
                  value={commentInputs[post.id] || ''}
                  onChange={(e) => setCommentInputs({ ...commentInputs, [post.id]: e.target.value })}
                  placeholder="Tulis komentar..."
                  className="flex-1 px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-teal-500/20"
                  onKeyDown={(e) => e.key === 'Enter' && handleCommentSubmit(post.id)}
                />
                <button
                  onClick={() => handleCommentSubmit(post.id)}
                  className="p-2 bg-teal-600 text-white rounded-xl hover:bg-teal-700 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="22" x2="11" y1="2" y2="13" /><polygon points="22 2 15 22 11 13 2 9 22 2" /></svg>
                </button>
              </div>
            </div>
          </div>
        ))}

        {filteredPosts.length === 0 && (
          <div className="py-20 text-center">
            <p className="text-slate-400 font-bold italic">Belum ada diskusi di angkatan ini. Mulai percakapan!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default GradeForum;
