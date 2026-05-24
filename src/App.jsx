import React, { useState, useEffect } from 'react';
import { supabase } from './supabaseClient';
import {
  BookOpen,
  Send,
  Clock,
  Paperclip,
  User,
  BarChart2,
  Plus,
  Inbox,
  Archive,
  LogOut,
  CheckCircle2,
  AlertCircle,
  Timer,
  Trash2,
  Save,
  GraduationCap,
  ChevronRight,
  Star,
  FileText,
  Upload,
  Award
} from 'lucide-react';

/* ─── CSS ─────────────────────────────────────────────────────────── */
const GLOBAL_STYLES = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;0,600;1,400&display=swap');

  *, *::before, *::after { box-sizing: border-box; }

  body {
    margin: 0;
    background: #030712;
    color: #f1f5f9;
    font-family: 'DM Sans', system-ui, sans-serif;
    min-height: 100vh;
  }

  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(16px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to   { opacity: 1; }
  }

  .anim-up  { animation: fadeInUp 0.4s cubic-bezier(0.22,1,0.36,1) both; }
  .anim-in  { animation: fadeIn  0.35s ease both; }

  /* glass header */
  .glass-header {
    position: sticky;
    top: 0;
    z-index: 100;
    background: rgba(3,7,18,0.75);
    backdrop-filter: blur(18px) saturate(160%);
    -webkit-backdrop-filter: blur(18px) saturate(160%);
    border-bottom: 1px solid rgba(99,102,241,0.18);
    box-shadow: 0 2px 24px rgba(0,0,0,0.5);
  }

  /* logo */
  .logo-text {
    font-family: 'Syne', sans-serif;
    font-weight: 800;
    font-size: 21px;
    background: linear-gradient(135deg, #818cf8 0%, #a78bfa 50%, #34d399 100%);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
    cursor: pointer;
    letter-spacing: -0.4px;
  }

  /* cards */
  .card {
    background: #111827;
    border: 1px solid #1f2937;
    border-radius: 16px;
    transition: transform 0.2s ease, box-shadow 0.2s ease, border-color 0.2s ease;
  }
  .card:hover {
    transform: translateY(-2px);
    box-shadow: 0 14px 40px rgba(0,0,0,0.4);
    border-color: #2d3748;
  }

  /* assignment card */
  .asgn-card {
    background: #111827;
    border-radius: 14px;
    border: 1px solid #1f2937;
    border-left-width: 4px;
    transition: transform 0.2s ease, box-shadow 0.2s ease;
  }
  .asgn-card:hover {
    transform: translateY(-3px) scale(1.004);
    box-shadow: 0 16px 44px rgba(0,0,0,0.45);
  }

  /* buttons */
  .btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    border: none;
    border-radius: 10px;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    font-size: 13px;
    transition: transform 0.18s ease, filter 0.18s ease, box-shadow 0.18s ease;
  }
  .btn:hover { transform: translateY(-1px) scale(1.03); filter: brightness(1.12); }
  .btn:active { transform: scale(0.97); }

  .btn-indigo {
    padding: 9px 18px;
    background: linear-gradient(135deg, #6366f1, #7c3aed);
    color: #fff;
    box-shadow: 0 4px 18px rgba(99,102,241,0.35);
  }
  .btn-indigo:hover { box-shadow: 0 8px 28px rgba(99,102,241,0.5); }

  .btn-emerald {
    padding: 9px 18px;
    background: linear-gradient(135deg, #059669, #10b981);
    color: #fff;
    box-shadow: 0 4px 16px rgba(16,185,129,0.3);
  }
  .btn-emerald:hover { box-shadow: 0 8px 22px rgba(16,185,129,0.45); }

  .btn-ghost {
    padding: 7px 14px;
    background: #1f2937;
    color: #94a3b8;
    border: 1px solid #2d3748;
  }
  .btn-ghost:hover { background: #2d3748; color: #f1f5f9; }

  .btn-danger {
    padding: 5px 12px;
    background: rgba(244,63,94,0.1);
    color: #f43f5e;
    border: 1px solid rgba(244,63,94,0.25);
    font-size: 12px;
  }
  .btn-danger:hover { background: rgba(244,63,94,0.2); }

  /* tabs */
  .tab {
    display: inline-flex;
    align-items: center;
    gap: 7px;
    padding: 11px 13px;
    background: none;
    border: none;
    border-bottom: 2px solid transparent;
    cursor: pointer;
    font-family: 'DM Sans', sans-serif;
    font-weight: 600;
    font-size: 13px;
    color: #64748b;
    white-space: nowrap;
    transition: color 0.2s, border-color 0.2s;
  }
  .tab:hover { color: #94a3b8; }
  .tab.active { color: #818cf8; border-bottom-color: #6366f1; }

  /* inputs */
  .inp {
    width: 100%;
    padding: 10px 13px;
    border-radius: 10px;
    border: 1px solid #2d3748;
    background: #0d1117;
    color: #f1f5f9;
    font-family: 'DM Sans', sans-serif;
    font-size: 14px;
    outline: none;
    transition: border-color 0.2s, box-shadow 0.2s;
  }
  .inp:focus { border-color: #6366f1; box-shadow: 0 0 0 3px rgba(99,102,241,0.15); }

  /* badge */
  .badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 3px 9px;
    border-radius: 20px;
    font-size: 11px;
    font-weight: 700;
  }

  /* stat card */
  .stat-card {
    background: #111827;
    border: 1px solid #1f2937;
    border-radius: 14px;
    padding: 20px 22px;
    overflow: hidden;
    position: relative;
    transition: transform 0.2s, box-shadow 0.2s;
  }
  .stat-card::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(135deg, rgba(99,102,241,0.07), transparent 60%);
    pointer-events: none;
  }
  .stat-card:hover { transform: translateY(-2px); box-shadow: 0 10px 30px rgba(0,0,0,0.35); }

  /* period filters */
  .pf-btn {
    padding: 5px 14px;
    border-radius: 8px;
    border: 1px solid #2d3748;
    background: #1f2937;
    color: #94a3b8;
    cursor: pointer;
    font-size: 12px;
    font-weight: 600;
    font-family: 'DM Sans', sans-serif;
    transition: all 0.18s;
  }
  .pf-btn.active, .pf-btn:hover { background: #6366f1; color: #fff; border-color: #6366f1; }

  /* sub card */
  .sub-card {
    background: #1f2937;
    border: 1px solid #2d3748;
    border-radius: 12px;
    padding: 15px;
    transition: box-shadow 0.2s;
  }
  .sub-card:hover { box-shadow: 0 6px 22px rgba(0,0,0,0.35); }

  /* member row */
  .member-row {
    display: flex;
    align-items: center;
    gap: 9px;
    font-size: 13px;
    background: #1f2937;
    padding: 8px 11px;
    border-radius: 8px;
    border: 1px solid #1f2937;
    transition: border-color 0.2s;
  }
  .member-row:hover { border-color: #2d3748; }

  /* file drop zone */
  .file-zone {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 11px 13px;
    border-radius: 10px;
    border: 1px dashed #2d3748;
    background: #0d1117;
    transition: border-color 0.2s;
  }
  .file-zone:hover { border-color: #6366f1; }

  /* avatar ring */
  .av { border-radius: 50%; border: 2px solid #6366f1; object-fit: cover; background: #1f2937; }

  /* scrollbar */
  ::-webkit-scrollbar { width: 5px; }
  ::-webkit-scrollbar-track { background: #0d1117; }
  ::-webkit-scrollbar-thumb { background: #2d3748; border-radius: 3px; }
`;

/* ─── CONSTANTS ───────────────────────────────────────────────────── */
const AVATAR_PRESETS = [
  'https://api.dicebear.com/7.x/bottts/svg?seed=1',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Aneka',
  'https://api.dicebear.com/7.x/identicon/svg?seed=Jack',
  'https://api.dicebear.com/7.x/fun-emoji/svg?seed=Smile'
];

/* ─── APP ─────────────────────────────────────────────────────────── */
function App() {

  /* ── STATE (original, untouched) ── */
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('student');
  const [isRegister, setIsRegister] = useState(false);
  const [showAuthForm, setShowAuthForm] = useState(false);

  const [fullName, setFullName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState('');

  const [assignments, setAssignments] = useState([]);
  const [students, setStudents] = useState([]);
  const [submissions, setSubmissions] = useState([]);
  const [mySubmissions, setMySubmissions] = useState([]);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [deadline, setDeadline] = useState('');
  const [answers, setAnswers] = useState({});
  const [attachedFiles, setAttachedFiles] = useState({});

  const [grades, setGrades] = useState({});
  const [feedbacks, setFeedbacks] = useState({});
  const [selectedPeriod, setSelectedPeriod] = useState('all');

  const [activeTab, setActiveTab] = useState('tasks');
  const [now, setNow] = useState(new Date());

  /* ── EFFECTS (original, untouched) ── */
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const isTeacher = profile?.role === 'teacher' || user?.email?.includes('teacher') || user?.email?.includes('prep');

  useEffect(() => {
    if (user) {
      setActiveTab(isTeacher ? 'create' : 'tasks');
    }
  }, [profile, user]);

  /* ── FUNCTIONS (original, untouched) ── */
  const fetchProfile = async (userId, currentEmail) => {
    const { data } = await supabase.from('profiles').select('*').eq('id', userId).maybeSingle();
    let userRole = 'student';

    if (data) {
      userRole = data.role;
      setProfile(data);
      setFullName(data.full_name || '');
      setSelectedAvatar(data.avatar_url || AVATAR_PRESETS[0]);
    } else {
      userRole = (currentEmail?.includes('teacher') || currentEmail?.includes('prep')) ? 'teacher' : 'student';
      const fallbackProfile = { role: userRole, full_name: '', avatar_url: AVATAR_PRESETS[0] };
      setProfile(fallbackProfile);
      setSelectedAvatar(AVATAR_PRESETS[0]);
    }

    fetchAssignments(userRole, userId);

    if (userRole === 'teacher' || currentEmail?.includes('teacher') || currentEmail?.includes('prep')) {
      fetchStudents();
      fetchTeacherSubmissions();
    } else {
      fetchStudentSubmissions(userId);
    }
  };

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleCustomAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const base64Str = await convertFileToBase64(file);
      setSelectedAvatar(base64Str);
    } catch (err) {
      alert('Ошибка при обработке изображения');
    }
  };

  const handleAssignmentFileUpload = async (assignmentId, e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const base64Str = await convertFileToBase64(file);
      setAttachedFiles({ ...attachedFiles, [assignmentId]: { base64: base64Str, name: file.name } });
    } catch (err) {
      alert('Не удалось обработать файл');
    }
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    const { error } = await supabase
      .from('profiles')
      .upsert({ id: user.id, role: profile.role, full_name: fullName, avatar_url: selectedAvatar });
    if (error) alert('Ошибка обновления профиля: ' + error.message);
    else {
      alert('Профиль успешно сохранен!');
      fetchProfile(user.id, user.email);
    }
  };

  const fetchStudents = async () => {
    const { data } = await supabase.from('profiles').select('*').eq('role', 'student');
    if (data) setStudents(data);
  };

  const fetchAssignments = async (userRole, userId) => {
    let query = supabase.from('assignments').select('*').order('created_at', { ascending: false });
    if (userRole === 'teacher' || user?.email?.includes('teacher') || user?.email?.includes('prep')) {
      query = query.eq('teacher_id', userId);
    }
    const { data } = await query;
    if (data) setAssignments(data);
  };

  const fetchTeacherSubmissions = async () => {
    const { data } = await supabase.from('submissions').select('*').order('created_at', { ascending: false });
    if (data) setSubmissions(data);
  };

  const fetchStudentSubmissions = async (userId) => {
    const { data } = await supabase.from('submissions').select('*').eq('student_id', userId);
    if (data) setMySubmissions(data);
  };

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setUser(session.user);
        fetchProfile(session.user.id, session.user.email);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        setUser(session.user);
        fetchProfile(session.user.id, session.user.email);
      } else {
        setUser(null);
        setProfile(null);
        setAssignments([]);
        setStudents([]);
        setSubmissions([]);
        setMySubmissions([]);
      }
    });

    return () => subscription.unsubscribe();
  }, []);

  const getFilteredAssignments = () => {
    if (selectedPeriod === 'all') return assignments;
    return assignments.filter(item => {
      const itemDate = new Date(item.created_at);
      const diffTime = Math.abs(now - itemDate);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (selectedPeriod === 'week') return diffDays <= 7;
      if (selectedPeriod === 'month') return diffDays <= 30;
      return true;
    });
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { role: role } }
    });
    if (error) alert(error.message);
    else {
      alert(`Успешно зарегистрирован! Роль: ${role === 'teacher' ? 'Учитель' : 'Студент'}. Войдите.`);
      setIsRegister(false);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) alert(error.message);
  };

  const handleCreateAssignment = async (e) => {
    e.preventDefault();
    if (!title || !description) return;
    const { error } = await supabase.from('assignments').insert([
      { title, description, teacher_id: user.id, deadline: deadline ? new Date(deadline).toISOString() : null }
    ]);
    if (error) alert('Ошибка выдачи задания: ' + error.message);
    else {
      setTitle('');
      setDescription('');
      setDeadline('');
      alert('Задание успешно добавлено!');
      fetchAssignments(isTeacher ? 'teacher' : 'student', user.id);
      setActiveTab('history');
    }
  };

  const handleDeleteAssignment = async (id) => {
    if (!window.confirm('Удалить тему?')) return;
    await supabase.from('assignments').delete().eq('id', id);
    fetchAssignments(isTeacher ? 'teacher' : 'student', user.id);
  };

  const handleSendAnswer = async (assignmentId) => {
    const studentAnswer = answers[assignmentId] || '';
    const fileAttachment = attachedFiles[assignmentId];
    if (!studentAnswer.trim() && !fileAttachment) {
      return alert('Введите текст решения или прикрепите файл!');
    }
    const { error } = await supabase.from('submissions').insert([{
      assignment_id: assignmentId,
      student_id: user.id,
      student_email: user.email,
      answer: studentAnswer,
      file_data: fileAttachment ? fileAttachment.base64 : null,
      file_name: fileAttachment ? fileAttachment.name : null
    }]);
    if (error) alert(error.message);
    else {
      alert('Решение с файлом отправлено!');
      setAnswers({ ...answers, [assignmentId]: '' });
      setAttachedFiles({ ...attachedFiles, [assignmentId]: null });
      fetchStudentSubmissions(user.id);
    }
  };

  const handleGradeSubmission = async (submissionId) => {
    const grade = grades[submissionId];
    const feedback = feedbacks[submissionId] || '';
    if (!grade) return alert('Выберите оценку!');
    await supabase.from('submissions').update({ grade, feedback }).eq('id', submissionId);
    alert('Оценка выставлена!');
    fetchTeacherSubmissions();
  };

  const getDeadlineStatus = (deadlineStr) => {
    if (!deadlineStr) return { text: 'Без лимита времени', isOver: false, color: '#64748b', bg: 'rgba(100,116,139,0.1)', level: 'none' };
    const dl = new Date(deadlineStr);
    const diff = dl - now;
    if (diff <= 0) return { text: 'Срок сдачи истек', isOver: true, color: '#f43f5e', bg: 'rgba(244,63,94,0.12)', level: 'over' };
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    if (days >= 3) return { text: `Осталось: ${days}д. ${hours}ч.`, isOver: false, color: '#10b981', bg: 'rgba(16,185,129,0.1)', level: 'ok' };
    if (days >= 1) return { text: `Осталось: ${days}д. ${hours}ч.`, isOver: false, color: '#f59e0b', bg: 'rgba(245,158,11,0.1)', level: 'warn' };
    return { text: `Осталось: ${hours}ч.`, isOver: false, color: '#f97316', bg: 'rgba(249,115,22,0.12)', level: 'urgent' };
  };

  const getStats = () => {
    if (isTeacher) {
      return {
        label1: 'Всего сдано решений', val1: submissions.length,
        label2: 'Проверено решений', val2: submissions.filter(s => s.grade).length,
        icon1: <Inbox size={18} />, icon2: <CheckCircle2 size={18} />
      };
    } else {
      const graded = mySubmissions.filter(s => s.grade);
      let sum = 0;
      graded.forEach(s => { const match = s.grade.match(/\d/); if (match) sum += parseInt(match[0]); });
      return {
        label1: 'Выполнено задач', val1: `${mySubmissions.length} из ${assignments.length}`,
        label2: 'Средний балл', val2: graded.length ? (sum / graded.length).toFixed(1) : '0.0',
        icon1: <BookOpen size={18} />, icon2: <Award size={18} />
      };
    }
  };

  /* ── RENDER ── */
  const stats = getStats();

  return (
    <div style={{ backgroundColor: '#030712', color: '#f1f5f9', minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <style>{GLOBAL_STYLES}</style>

      {/* ══════════════ HEADER ══════════════ */}
      <header className="glass-header">
        <div style={{ maxWidth: 1220, margin: '0 auto', padding: '0 22px', height: 62, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

          {/* Logo */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }} onClick={() => setShowAuthForm(false)}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#6366f1,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <GraduationCap size={17} color="#fff" />
            </div>
            <span className="logo-text">EduPlatform</span>
          </div>

          {/* Right side */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 9, background: 'rgba(31,41,55,0.7)', padding: '5px 14px 5px 7px', borderRadius: 40, border: '1px solid rgba(99,102,241,0.2)' }}>
                <img
                  src={profile?.avatar_url || AVATAR_PRESETS[0]}
                  alt="avatar"
                  className="av"
                  style={{ width: 30, height: 30 }}
                />
                <div style={{ lineHeight: 1.25 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{profile?.full_name || user.email.split('@')[0]}</div>
                  <div style={{ fontSize: 11, fontWeight: 700, color: isTeacher ? '#34d399' : '#818cf8' }}>
                    {isTeacher ? '⚡ Преподаватель' : '📚 Студент'}
                  </div>
                </div>
              </div>
              <button className="btn btn-ghost" onClick={() => supabase.auth.signOut()}>
                <LogOut size={13} /> Выйти
              </button>
            </div>
          ) : (
            !showAuthForm && (
              <button className="btn btn-indigo" onClick={() => setShowAuthForm(true)}>
                <User size={13} /> Войти
              </button>
            )
          )}
        </div>
      </header>

      {/* ══════════════ MAIN ══════════════ */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>

        {!user ? (

          /* ── NOT LOGGED IN ── */
          !showAuthForm ? (

            /* HERO */
            <div className="anim-in" style={{ maxWidth: 820, margin: '0 auto', padding: '90px 22px 60px', textAlign: 'center' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '5px 15px', borderRadius: 40, background: 'rgba(99,102,241,0.1)', border: '1px solid rgba(99,102,241,0.22)', marginBottom: 26 }}>
                <Star size={12} color="#818cf8" />
                <span style={{ fontSize: 12, color: '#818cf8', fontWeight: 600 }}>Система управления домашними заданиями</span>
              </div>

              <h1 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 'clamp(30px,6vw,54px)', lineHeight: 1.1, letterSpacing: '-1.5px', marginBottom: 20 }}>
                Контроль домашних заданий{' '}
                <span style={{ background: 'linear-gradient(135deg,#818cf8,#a78bfa,#34d399)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  в один клик
                </span>
              </h1>
              <p style={{ color: '#94a3b8', fontSize: 17, maxWidth: 520, margin: '0 auto 38px', lineHeight: 1.7 }}>
                Мгновенная публикация тем, загрузка файлов решений и удобный табель успеваемости.
              </p>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 14 }}>
                <button
                  className="btn btn-emerald"
                  style={{ padding: '12px 26px', fontSize: 15 }}
                  onClick={() => { setShowAuthForm(true); setIsRegister(true); }}
                >
                  <Plus size={15} /> Создать аккаунт
                </button>
                <button
                  className="btn btn-ghost"
                  style={{ padding: '12px 26px', fontSize: 15 }}
                  onClick={() => { setShowAuthForm(true); setIsRegister(false); }}
                >
                  Войти <ChevronRight size={15} />
                </button>
              </div>

              {/* Feature pills */}
              <div style={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 10, marginTop: 56 }}>
                {[
                  { icon: <BookOpen size={13} />, label: 'Задания с дедлайнами' },
                  { icon: <Paperclip size={13} />, label: 'Прикрепление файлов' },
                  { icon: <BarChart2 size={13} />, label: 'Статистика' },
                  { icon: <CheckCircle2 size={13} />, label: 'Мгновенные оценки' },
                ].map((f, i) => (
                  <div
                    key={i}
                    style={{ display: 'flex', alignItems: 'center', gap: 7, padding: '7px 15px', borderRadius: 40, background: '#111827', border: '1px solid #2d3748', color: '#94a3b8', fontSize: 13 }}
                  >
                    <span style={{ color: '#818cf8' }}>{f.icon}</span>
                    {f.label}
                  </div>
                ))}
              </div>
            </div>

          ) : (

            /* AUTH FORM */
            <div className="anim-up" style={{ maxWidth: 390, width: '100%', margin: 'auto', padding: '40px 20px' }}>
              <div style={{ background: '#111827', border: '1px solid #2d3748', borderRadius: 20, padding: '34px 30px', boxShadow: '0 24px 60px rgba(0,0,0,0.55)' }}>
                <div style={{ textAlign: 'center', marginBottom: 26 }}>
                  <div style={{ width: 46, height: 46, borderRadius: 13, background: 'linear-gradient(135deg,#6366f1,#7c3aed)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px' }}>
                    <GraduationCap size={20} color="#fff" />
                  </div>
                  <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 800, fontSize: 20, margin: 0 }}>
                    {isRegister ? 'Регистрация' : 'Вход в систему'}
                  </h3>
                  <p style={{ color: '#64748b', fontSize: 13, marginTop: 6 }}>
                    {isRegister ? 'Создайте аккаунт' : 'С возвращением!'}
                  </p>
                </div>

                <form
                  onSubmit={isRegister ? handleRegister : handleLogin}
                  style={{ display: 'flex', flexDirection: 'column', gap: 13 }}
                >
                  <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="inp"
                  />
                  <input
                    type="password"
                    placeholder="Пароль"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    className="inp"
                  />
                  {isRegister && (
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="inp"
                    >
                      <option value="student">👨‍🎓 Студент</option>
                      <option value="teacher">👩‍🏫 Преподаватель</option>
                    </select>
                  )}
                  <button
                    type="submit"
                    className="btn btn-indigo"
                    style={{ width: '100%', justifyContent: 'center', padding: '12px', fontSize: 14, marginTop: 4 }}
                  >
                    {isRegister ? <><Plus size={14} /> Зарегистрироваться</> : <><ChevronRight size={14} /> Войти</>}
                  </button>
                </form>

                <p
                  onClick={() => setIsRegister(!isRegister)}
                  style={{ textAlign: 'center', color: '#818cf8', cursor: 'pointer', marginTop: 18, fontSize: 13, fontWeight: 600 }}
                >
                  {isRegister ? 'Уже есть профиль? Войти' : 'Нет профиля? Создать'}
                </p>
              </div>
            </div>

          )

        ) : (

          /* ══════════════ DASHBOARD ══════════════ */
          <div style={{ maxWidth: 1220, width: '100%', margin: '24px auto', padding: '0 22px', display: 'flex', flexDirection: 'column', gap: 20 }}>

            {/* STATS */}
            <div className="anim-up" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 16 }}>

              <div className="stat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 7 }}>
                      {stats.label1}
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Syne, sans-serif' }}>
                      {stats.val1}
                    </div>
                  </div>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(99,102,241,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8' }}>
                    {stats.icon1}
                  </div>
                </div>
              </div>

              <div className="stat-card">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div>
                    <div style={{ fontSize: 11, color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: 7 }}>
                      {stats.label2}
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 800, fontFamily: 'Syne, sans-serif', color: '#818cf8' }}>
                      {stats.val2}
                    </div>
                  </div>
                  <div style={{ width: 38, height: 38, borderRadius: 10, background: 'rgba(99,102,241,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#818cf8' }}>
                    {stats.icon2}
                  </div>
                </div>
              </div>

            </div>

            {/* TABS */}
            <div style={{ display: 'flex', borderBottom: '1px solid #1f2937', gap: 2, overflowX: 'auto' }}>
              {isTeacher ? (
                <>
                  <button className={activeTab === 'create' ? 'tab active' : 'tab'} onClick={() => setActiveTab('create')}>
                    <Plus size={13} /> Выдать задание
                  </button>
                  <button className={activeTab === 'submissions' ? 'tab active' : 'tab'} onClick={() => setActiveTab('submissions')}>
                    <Inbox size={13} /> Ответы учеников
                  </button>
                  <button className={activeTab === 'history' ? 'tab active' : 'tab'} onClick={() => setActiveTab('history')}>
                    <Archive size={13} /> База тем
                  </button>
                </>
              ) : (
                <>
                  <button className={activeTab === 'tasks' ? 'tab active' : 'tab'} onClick={() => setActiveTab('tasks')}>
                    <BookOpen size={13} /> Актуальные задачи
                  </button>
                  <button className={activeTab === 'my_answers' ? 'tab active' : 'tab'} onClick={() => setActiveTab('my_answers')}>
                    <FileText size={13} /> Мой архив оценок
                  </button>
                </>
              )}
              <button
                className={activeTab === 'profile_settings' ? 'tab active' : 'tab'}
                onClick={() => setActiveTab('profile_settings')}
                style={{ marginLeft: 'auto' }}
              >
                <User size={13} /> Мой Профиль
              </button>
            </div>

            {/* TAB CONTENT */}
            <div style={{ display: 'grid', gridTemplateColumns: isTeacher && activeTab === 'create' ? '1fr 290px' : '1fr', gap: 22 }}>

              {/* ─── LEFT COLUMN ─── */}
              <div className="anim-up">

                {/* ── PROFILE SETTINGS ── */}
                {activeTab === 'profile_settings' && (
                  <div className="card" style={{ padding: '26px 28px' }}>
                    <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 17, marginBottom: 20, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <User size={15} color="#818cf8" /> Редактирование профиля
                    </h3>
                    <form onSubmit={handleUpdateProfile} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                        <label style={{ fontSize: 13, color: '#64748b', fontWeight: 600 }}>Ваше имя / фамилия:</label>
                        <input
                          type="text"
                          placeholder="Имя Фамилия"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="inp"
                          style={{ maxWidth: 400 }}
                        />
                      </div>

                      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                        <label style={{ fontSize: 13, color: '#64748b', fontWeight: 600 }}>Аватарка профиля:</label>

                        <div style={{ display: 'flex', alignItems: 'center', gap: 18, background: '#1f2937', padding: 15, borderRadius: 12, maxWidth: 480, border: '1px solid #2d3748' }}>
                          <img
                            src={selectedAvatar || AVATAR_PRESETS[0]}
                            alt="Preview"
                            className="av"
                            style={{ width: 66, height: 66 }}
                          />
                          <div>
                            <span style={{ display: 'block', fontSize: 13, color: '#64748b', marginBottom: 8 }}>Загрузите своё фото или выберите шаблон:</span>
                            <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 13px', background: '#111827', border: '1px solid #2d3748', borderRadius: 8, cursor: 'pointer', fontSize: 13, color: '#94a3b8' }}>
                              <Upload size={13} /> Выбрать файл
                              <input type="file" accept="image/*" onChange={handleCustomAvatarUpload} style={{ display: 'none' }} />
                            </label>
                          </div>
                        </div>

                        <div style={{ display: 'flex', gap: 11, flexWrap: 'wrap' }}>
                          {AVATAR_PRESETS.map((url, idx) => (
                            <img
                              key={idx}
                              src={url}
                              alt="preset"
                              onClick={() => setSelectedAvatar(url)}
                              style={{
                                width: 48, height: 48, borderRadius: '50%', cursor: 'pointer', objectFit: 'cover', backgroundColor: '#1f2937',
                                border: selectedAvatar === url ? '3px solid #6366f1' : '2px solid #2d3748',
                                transform: selectedAvatar === url ? 'scale(1.1)' : 'scale(1)',
                                transition: 'border-color 0.2s, transform 0.2s'
                              }}
                            />
                          ))}
                        </div>
                      </div>

                      <button type="submit" className="btn btn-emerald" style={{ alignSelf: 'flex-start' }}>
                        <Save size={13} /> Сохранить профиль
                      </button>
                    </form>
                  </div>
                )}

                {/* ── CREATE ASSIGNMENT (TEACHER) ── */}
                {isTeacher && activeTab === 'create' && (
                  <div className="card" style={{ padding: '26px 28px' }}>
                    <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 17, marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Plus size={15} color="#818cf8" /> Новое текстовое задание
                    </h3>
                    <form onSubmit={handleCreateAssignment} style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                      <input
                        type="text"
                        placeholder="Название предмета / темы"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        required
                        className="inp"
                      />
                      <textarea
                        placeholder="Текст домашнего задания..."
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        required
                        className="inp"
                        style={{ minHeight: 100, resize: 'vertical', fontFamily: 'inherit' }}
                      />
                      <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                        <label style={{ fontSize: 13, color: '#64748b', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Clock size={12} /> Срок завершения (Дедлайн):
                        </label>
                        <input
                          type="datetime-local"
                          value={deadline}
                          onChange={(e) => setDeadline(e.target.value)}
                          className="inp"
                          style={{ maxWidth: 260 }}
                        />
                      </div>
                      <button type="submit" className="btn btn-emerald" style={{ alignSelf: 'flex-start' }}>
                        <Send size={13} /> Опубликовать задание
                      </button>
                    </form>
                  </div>
                )}

                {/* ── SUBMISSIONS (TEACHER) ── */}
                {isTeacher && activeTab === 'submissions' && (
                  <div className="card" style={{ padding: '26px 28px' }}>
                    <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 17, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Inbox size={15} color="#818cf8" /> Ответы учащихся
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                      {submissions.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '40px 0', color: '#64748b' }}>
                          <Inbox size={34} style={{ opacity: 0.3, marginBottom: 10 }} />
                          <p style={{ margin: 0, fontStyle: 'italic' }}>Ответов пока нет.</p>
                        </div>
                      ) : submissions.map((sub) => {
                        const linked = assignments.find(a => a.id === sub.assignment_id);
                        return (
                          <div key={sub.id} className="sub-card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                              <div>
                                <div style={{ fontSize: 13, color: '#818cf8', fontWeight: 700, marginBottom: 2 }}>От: {sub.student_email}</div>
                                <div style={{ fontSize: 14, fontWeight: 600 }}><b>Тема:</b> {linked ? linked.title : 'Удаленное задание'}</div>
                              </div>
                              {sub.grade && (
                                <span className="badge" style={{ background: 'rgba(16,185,129,0.14)', color: '#34d399' }}>
                                  <CheckCircle2 size={11} /> {sub.grade}
                                </span>
                              )}
                            </div>

                            <div style={{ background: '#111827', padding: '10px 12px', borderRadius: 8, fontSize: 14, color: '#cbd5e1', border: '1px solid #1f2937', whiteSpace: 'pre-wrap', marginBottom: 10 }}>
                              {sub.answer || <span style={{ color: '#64748b', fontStyle: 'italic' }}>Текстовый ответ отсутствует</span>}
                            </div>

                            {sub.file_data && (
                              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(56,189,248,0.07)', border: '1px solid rgba(56,189,248,0.2)', borderRadius: 8, padding: '8px 12px', marginBottom: 10 }}>
                                <span style={{ fontSize: 13, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 7 }}>
                                  <Paperclip size={13} /> {sub.file_name || 'Прикрепленный файл'}
                                </span>
                                <a
                                  href={sub.file_data}
                                  download={sub.file_name || 'download'}
                                  className="btn btn-indigo"
                                  style={{ textDecoration: 'none', padding: '5px 12px', fontSize: 12 }}
                                >
                                  Открыть / Скачать
                                </a>
                              </div>
                            )}

                            <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 9, alignItems: 'center' }}>
                              {sub.grade ? (
                                <div style={{ fontSize: 14, color: '#10b981' }}>
                                  <b>Оценка: {sub.grade}</b>
                                  {sub.feedback && (
                                    <p style={{ margin: '3px 0 0', color: '#94a3b8', fontSize: 13 }}>
                                      <b>Замечание:</b> {sub.feedback}
                                    </p>
                                  )}
                                </div>
                              ) : (
                                <>
                                  <select
                                    value={grades[sub.id] || ''}
                                    onChange={(e) => setGrades({ ...grades, [sub.id]: e.target.value })}
                                    className="inp"
                                    style={{ width: 'auto', flex: '0 0 auto', fontSize: 13 }}
                                  >
                                    <option value="">Поставить оценку...</option>
                                    <option value="Отлично (5)">Отлично (5)</option>
                                    <option value="Хорошо (4)">Хорошо (4)</option>
                                    <option value="Удовлетворительно (3)">Удовлетворительно (3)</option>
                                    <option value="Неудовлетворительно (2)">Неудовлетворительно (2)</option>
                                  </select>
                                  <input
                                    type="text"
                                    placeholder="Отзыв преподавателя..."
                                    value={feedbacks[sub.id] || ''}
                                    onChange={(e) => setFeedbacks({ ...feedbacks, [sub.id]: e.target.value })}
                                    className="inp"
                                    style={{ flex: 1, minWidth: 130, fontSize: 13 }}
                                  />
                                  <button onClick={() => handleGradeSubmission(sub.id)} className="btn btn-indigo" style={{ padding: '7px 15px' }}>
                                    <Star size={13} /> Оценить
                                  </button>
                                </>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* ── ASSIGNMENTS LIST (teacher history + student tasks) ── */}
                {((isTeacher && activeTab === 'history') || (!isTeacher && activeTab === 'tasks')) && (
                  <>
                    {!isTeacher && (
                      <div style={{ background: '#111827', padding: '11px 16px', borderRadius: 12, marginBottom: 14, border: '1px solid #1f2937', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: 13, color: '#64748b', fontWeight: 600 }}>Фильтрация:</span>
                        <div style={{ display: 'flex', gap: 7 }}>
                          {['all', 'week', 'month'].map((p) => (
                            <button
                              key={p}
                              onClick={() => setSelectedPeriod(p)}
                              className={selectedPeriod === p ? 'pf-btn active' : 'pf-btn'}
                            >
                              {p === 'all' ? 'Все время' : p === 'week' ? 'Неделя' : 'Месяц'}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 13 }}>
                      {getFilteredAssignments().length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '44px 0', background: '#111827', borderRadius: 14, border: '1px solid #1f2937', color: '#64748b' }}>
                          <BookOpen size={34} style={{ opacity: 0.3, marginBottom: 10 }} />
                          <p style={{ margin: 0, fontStyle: 'italic' }}>Заданий пока нет.</p>
                        </div>
                      ) : (
                        getFilteredAssignments().map((item, i) => {
                          const existingSub = mySubmissions.find(sub => sub.assignment_id === item.id);
                          const dlStatus = getDeadlineStatus(item.deadline);

                          let cardLeftColor = '#4b5563';
                          let badgeText = 'Ожидает решения';
                          let badgeBg = 'rgba(75,85,99,0.2)';
                          let badgeColor = '#94a3b8';

                          if (!isTeacher) {
                            if (existingSub) {
                              if (existingSub.grade) {
                                cardLeftColor = '#10b981';
                                badgeText = `Оценка: ${existingSub.grade}`;
                                badgeBg = 'rgba(16,185,129,0.12)';
                                badgeColor = '#34d399';
                              } else {
                                cardLeftColor = '#3b82f6';
                                badgeText = 'Проверяется';
                                badgeBg = 'rgba(59,130,246,0.12)';
                                badgeColor = '#60a5fa';
                              }
                            } else if (dlStatus.isOver) {
                              cardLeftColor = '#f43f5e';
                              badgeText = 'Пропущено';
                              badgeBg = 'rgba(244,63,94,0.12)';
                              badgeColor = '#f43f5e';
                            }
                          } else {
                            cardLeftColor = '#6366f1';
                          }

                          return (
                            <div
                              key={item.id}
                              className="asgn-card anim-up"
                              style={{ borderLeftColor: cardLeftColor, padding: '19px 22px', animationDelay: `${i * 0.05}s`, position: 'relative' }}
                            >
                              {isTeacher && (
                                <button
                                  onClick={() => handleDeleteAssignment(item.id)}
                                  className="btn btn-danger"
                                  style={{ position: 'absolute', top: 14, right: 14 }}
                                >
                                  <Trash2 size={12} /> Удалить
                                </button>
                              )}

                              <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
                                {!isTeacher && (
                                  <span className="badge" style={{ background: badgeBg, color: badgeColor }}>
                                    {badgeText}
                                  </span>
                                )}
                                {item.deadline && (
                                  <span
                                    className="badge"
                                    style={{ background: dlStatus.bg, color: dlStatus.color, border: `1px solid ${dlStatus.color}40` }}
                                  >
                                    {dlStatus.level === 'over'
                                      ? <AlertCircle size={10} />
                                      : dlStatus.level === 'ok'
                                      ? <CheckCircle2 size={10} />
                                      : <Timer size={10} />}
                                    {dlStatus.text}
                                  </span>
                                )}
                              </div>

                              <h4 style={{ margin: '0 0 7px', fontSize: 16, fontFamily: 'Syne, sans-serif', fontWeight: 700, paddingRight: isTeacher ? 100 : 0 }}>
                                {item.title}
                              </h4>
                              <p style={{ margin: 0, color: '#94a3b8', fontSize: 14, whiteSpace: 'pre-wrap', lineHeight: 1.6 }}>
                                {item.description}
                              </p>

                              {!isTeacher && (
                                <div style={{ marginTop: 14, paddingTop: 12, borderTop: '1px solid #1f2937' }}>
                                  {existingSub ? (
                                    <div style={{ background: '#1f2937', padding: '11px 13px', borderRadius: 9, border: '1px solid #2d3748' }}>
                                      <p style={{ margin: 0, fontSize: 13 }}>
                                        <b>Ваш ответ:</b> {existingSub.answer || '(Без текста)'}
                                      </p>
                                      {existingSub.file_name && (
                                        <p style={{ margin: '4px 0 0', fontSize: 12, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 5 }}>
                                          <Paperclip size={11} /> Прикреплен файл: {existingSub.file_name}
                                        </p>
                                      )}
                                      {existingSub.feedback && (
                                        <p style={{ margin: '5px 0 0', fontSize: 12, color: '#818cf8' }}>
                                          <b>Замечание преподавателя:</b> {existingSub.feedback}
                                        </p>
                                      )}
                                    </div>
                                  ) : dlStatus.isOver ? (
                                    <p style={{ margin: 0, color: '#f43f5e', fontSize: 13, fontStyle: 'italic', display: 'flex', alignItems: 'center', gap: 6 }}>
                                      <AlertCircle size={14} /> Время сдачи вышло.
                                    </p>
                                  ) : (
                                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                                      <textarea
                                        placeholder="Напишите ответ или пояснения к работе..."
                                        value={answers[item.id] || ''}
                                        onChange={(e) => setAnswers({ ...answers, [item.id]: e.target.value })}
                                        className="inp"
                                        style={{ minHeight: 54, resize: 'vertical', fontFamily: 'inherit' }}
                                      />

                                      <div className="file-zone">
                                        <Paperclip size={14} color="#64748b" />
                                        <span style={{ fontSize: 13, color: '#64748b' }}>Прикрепить скриншот / файл:</span>
                                        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '5px 11px', background: '#1f2937', border: '1px solid #2d3748', borderRadius: 7, cursor: 'pointer', fontSize: 12, color: '#94a3b8' }}>
                                          <Upload size={12} /> Выбрать
                                          <input type="file" onChange={(e) => handleAssignmentFileUpload(item.id, e)} style={{ display: 'none' }} />
                                        </label>
                                        {attachedFiles[item.id] && (
                                          <span style={{ fontSize: 12, color: '#10b981', display: 'flex', alignItems: 'center', gap: 4 }}>
                                            <CheckCircle2 size={11} /> {attachedFiles[item.id].name} готов
                                          </span>
                                        )}
                                      </div>

                                      <button onClick={() => handleSendAnswer(item.id)} className="btn btn-indigo" style={{ alignSelf: 'flex-start' }}>
                                        <Send size={13} /> Сдать решение
                                      </button>
                                    </div>
                                  )}
                                </div>
                              )}

                              <div style={{ marginTop: 12, display: 'flex', justifyContent: 'space-between', color: '#4b5563', fontSize: 11 }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                                  <Clock size={11} /> Выдано: {new Date(item.created_at).toLocaleDateString()}
                                </span>
                                {item.deadline && (
                                  <span style={{ color: dlStatus.color, display: 'flex', alignItems: 'center', gap: 5 }}>
                                    <Timer size={11} /> Срок: {new Date(item.deadline).toLocaleString()}
                                  </span>
                                )}
                              </div>
                            </div>
                          );
                        })
                      )}
                    </div>
                  </>
                )}

                {/* ── MY ANSWERS (STUDENT) ── */}
                {!isTeacher && activeTab === 'my_answers' && (
                  <div className="card" style={{ padding: '26px 28px' }}>
                    <h3 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 17, marginBottom: 16, display: 'flex', alignItems: 'center', gap: 8 }}>
                      <FileText size={15} color="#818cf8" /> Ваши отправленные работы
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
                      {mySubmissions.length === 0 ? (
                        <div style={{ textAlign: 'center', padding: '38px 0', color: '#64748b' }}>
                          <FileText size={34} style={{ opacity: 0.3, marginBottom: 10 }} />
                          <p style={{ margin: 0, fontStyle: 'italic' }}>Вы еще не отправляли ответов.</p>
                        </div>
                      ) : (
                        mySubmissions.map((sub, i) => {
                          const linked = assignments.find(a => a.id === sub.assignment_id);
                          return (
                            <div key={sub.id} className="sub-card" style={{ animationDelay: `${i * 0.04}s` }}>
                              <div style={{ fontSize: 15, fontWeight: 700, fontFamily: 'Syne, sans-serif', marginBottom: 5 }}>
                                {linked ? linked.title : 'Удаленное задание'}
                              </div>
                              <p style={{ margin: '0 0 6px', fontSize: 13, color: '#94a3b8' }}>
                                <b>Текст ответа:</b> {sub.answer || '(Пусто)'}
                              </p>
                              {sub.file_name && (
                                <p style={{ margin: '0 0 8px', fontSize: 13, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 5 }}>
                                  <Paperclip size={12} /> Прикрепленный файл: {sub.file_name}
                                </p>
                              )}
                              {sub.grade ? (
                                <div style={{ background: 'rgba(16,185,129,0.1)', border: '1px solid rgba(16,185,129,0.2)', padding: '9px 13px', borderRadius: 8, color: '#34d399', fontSize: 13 }}>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 700 }}>
                                    <Award size={14} /> Проверено! Оценка: {sub.grade}
                                  </div>
                                  {sub.feedback && (
                                    <p style={{ margin: '4px 0 0', color: '#cbd5e1', fontSize: 12 }}>
                                      <b>Отзыв:</b> {sub.feedback}
                                    </p>
                                  )}
                                </div>
                              ) : (
                                <span className="badge" style={{ background: 'rgba(59,130,246,0.12)', color: '#60a5fa' }}>
                                  <Timer size={11} /> Ожидает проверки
                                </span>
                              )}
                            </div>
                          );
                        })
                      )}
                    </div>
                  </div>
                )}

              </div>
              {/* ─── END LEFT COLUMN ─── */}

              {/* ─── RIGHT SIDEBAR (teacher create tab) ─── */}
              {isTeacher && activeTab === 'create' && (
                <div className="card anim-in" style={{ padding: '20px', height: 'fit-content' }}>
                  <h4 style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700, fontSize: 14, marginBottom: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 7, borderBottom: '1px solid #1f2937', paddingBottom: 10 }}>
                    <GraduationCap size={14} color="#818cf8" /> Аудитория ({students.length})
                  </h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
                    {students.length === 0 ? (
                      <p style={{ fontSize: 12, color: '#64748b', fontStyle: 'italic' }}>Студентов пока нет.</p>
                    ) : (
                      students.map((st, idx) => (
                        <div key={idx} className="member-row">
                          <img
                            src={st.avatar_url || AVATAR_PRESETS[0]}
                            alt="avatar"
                            style={{ width: 24, height: 24, borderRadius: '50%', objectFit: 'cover', border: '1.5px solid #2d3748' }}
                          />
                          <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: '#94a3b8' }}>
                            {st.full_name || st.email}
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
              {/* ─── END SIDEBAR ─── */}

            </div>
            {/* end tab content grid */}

          </div>
          /* end dashboard */

        )}
        {/* end user ternary */}

      </div>
      {/* end main */}

    </div>
    /* end root */
  );
}

export default App;