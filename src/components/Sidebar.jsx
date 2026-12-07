import React from 'react'
import './Sidebar.css'

export default function Sidebar({
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
  activeNav = 'beranda',
  onNavigate,
  onStartLearning,
  onOpenLab,
  onStartQuiz,
  onOpenLearningFeatures,
  onOpenTeacherDashboard,
  user,
}) {
  const isTeacher = user?.role === 'teacher'

  const handleMenuClick = (targetId, e) => {
    e.preventDefault()
    if (onCloseMobile) onCloseMobile()
    if (!onNavigate) return

    switch (targetId) {
      case 'beranda':
      case 'materi':
      case 'riwayat-nilai':
      case 'lkpd':
      case 'simulasi':
      case 'grafik':
      case 'video':
        onNavigate(targetId)
        break
      case 'laboratorium':
        if (onOpenLab) onOpenLab()
        else onNavigate('laboratorium')
        break
      case 'kuis':
        if (onStartQuiz) onStartQuiz()
        else onNavigate('kuis')
        break
      case 'learning-tools':
        if (onOpenLearningFeatures) onOpenLearningFeatures()
        else onNavigate('learning-tools')
        break
      case 'guru':
        if (onOpenTeacherDashboard) {
          onOpenTeacherDashboard()
        } else {
          onNavigate('guru')
        }
        break
      default:
        onNavigate(targetId)
    }
  }

  const handleGuideClick = () => {
    if (onCloseMobile) onCloseMobile()
    if (onNavigate) {
      onNavigate('panduan')
    } else {
      const btnPanduan = document.getElementById('btn-panduan')
      if (btnPanduan) btnPanduan.click()
    }
  }

  const handleStartLearningClick = () => {
    if (onCloseMobile) onCloseMobile()
    if (onStartLearning) onStartLearning()
  }

  const navMenuItems = [
    {
      id: 'beranda',
      label: 'Beranda',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
          <polyline points="9 22 9 12 15 12 15 22" />
        </svg>
      ),
    },
    {
      id: 'materi',
      label: 'Materi Pembelajaran',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
          <path d="M6 6h10" />
          <path d="M6 10h10" />
        </svg>
      ),
    },
    {
      id: 'laboratorium',
      label: 'Laboratorium Mini',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14.5 2v17.5c0 1.4-1.1 2.5-2.5 2.5s-2.5-1.1-2.5-2.5V2" />
          <path d="M8.5 2h7" />
          <path d="M14.5 16h-5" />
        </svg>
      ),
    },
    {
      id: 'kuis',
      label: 'Kuis Evaluasi',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <line x1="12" y1="17" x2="12.01" y2="17" />
        </svg>
      ),
    },
    {
      id: 'riwayat-nilai',
      label: 'Riwayat Nilai',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
    },
    {
      id: 'learning-tools',
      label: 'Fitur Belajar',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 2v4" />
          <path d="m4.93 4.93 2.83 2.83" />
          <path d="M2 12h4" />
          <path d="m4.93 19.07 2.83-2.83" />
          <path d="M12 22v-4" />
          <path d="m19.07 19.07-2.83-2.83" />
          <path d="M22 12h-4" />
          <path d="m19.07 4.93-2.83 2.83" />
        </svg>
      ),
    },
    {
      id: 'lkpd',
      label: 'LKPD Digital',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect width="8" height="4" x="8" y="2" rx="1" ry="1" />
          <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
          <path d="M12 11h4" />
          <path d="M12 16h4" />
          <path d="M8 11h.01" />
          <path d="M8 16h.01" />
        </svg>
      ),
    },
    {
      id: 'simulasi',
      label: 'Simulasi Ion',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
        </svg>
      ),
    },
    {
      id: 'grafik',
      label: 'Grafik Konduktivitas',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
    },
    {
      id: 'video',
      label: 'Video Pembelajaran',
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <polygon points="10 8 16 12 10 16 10 8" />
        </svg>
      ),
    },
    {
      id: 'guru',
      label: 'Panel Guru',
      badge: isTeacher ? 'Aktif' : null,
      icon: (
        <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      ),
    },
  ].filter((item) => item.id !== String.fromCharCode(103,117,114,117) || isTeacher)

  return (
    <>
      {/* Backdrop Overlay for Mobile Drawer */}
      <div
        className={`sidebar-mobile-backdrop ${mobileOpen ? 'open' : ''}`}
        onClick={onCloseMobile}
        aria-hidden="true"
      />

      <aside
        className={`app-sidebar ${collapsed ? 'collapsed' : ''} ${mobileOpen ? 'mobile-open' : ''}`}
        aria-label="Navigasi Utama Sidebar"
      >
        {/* 1. Header: Brand, Collapse Button (desktop) & Close Button (mobile) */}
        <div className="sidebar-header">
          <button
            type="button"
            className="sidebar-brand"
            onClick={(e) => handleMenuClick('beranda', e)}
            title="Ke Beranda Chemistry Lab"
          >
            <div className="sidebar-logo-wrap" aria-hidden="true">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M10 2v5.5L4.4 17.5A2.1 2.1 0 0 0 6.2 21h11.6a2.1 2.1 0 0 0 1.8-3.5L14 7.5V2" />
                <path d="M8.5 2h7" />
                <path d="M7 16h10" />
                <path d="M12 9l-1 3.5h2l-1 3.5" stroke="#F4A340" strokeWidth="2.2" strokeLinejoin="bevel" />
              </svg>
            </div>

            <div className="sidebar-brand-text">
              <span className="sidebar-title">
                <span className="brand-electro">CHEMISTRY</span>
                <span className="brand-fun">LAB</span>
              </span>
              <span className="sidebar-tagline">SMA Kelas X • Fase E</span>
            </div>
          </button>

          <div className="sidebar-header-actions">
            {onToggleCollapse && (
              <button
                type="button"
                className="sidebar-collapse-btn"
                onClick={onToggleCollapse}
                title={collapsed ? 'Perluas Sidebar' : 'Ciutkan Sidebar'}
                aria-label={collapsed ? 'Perluas Sidebar' : 'Ciutkan Sidebar'}
              >
                {collapsed ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6" />
                  </svg>
                )}
              </button>
            )}

            {onCloseMobile && (
              <button
                type="button"
                className="sidebar-mobile-close-btn"
                onClick={onCloseMobile}
                title="Tutup Menu Navigasi"
                aria-label="Tutup Menu Navigasi"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            )}
          </div>
        </div>

        {/* 2. Scrollable Navigation Menu */}
        <nav className="sidebar-nav-container">
          <div className="sidebar-section-divider">Menu Pembelajaran</div>

          {navMenuItems.map((item) => {
            const isActive = activeNav === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`sidebar-menu-btn ${isActive ? 'active' : ''}`}
                onClick={(e) => handleMenuClick(item.id, e)}
                title={collapsed ? item.label : undefined}
              >
                <span className="sidebar-menu-icon" aria-hidden="true">
                  {item.icon}
                </span>
                <span className="sidebar-menu-label">{item.label}</span>
                {item.badge && <span className="sidebar-badge">{item.badge}</span>}
              </button>
            )
          })}
        </nav>

        {/* 3. Footer Actions: Panduan, Mulai Belajar */}
        <div className="sidebar-footer">
          <button
            type="button"
            className="sidebar-action-btn secondary"
            onClick={handleGuideClick}
            title="Buka Panduan Penggunaan"
          >
            <span className="sidebar-action-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </span>
            <span>Panduan</span>
          </button>

          <button
            type="button"
            className="sidebar-action-btn primary"
            onClick={handleStartLearningClick}
            title="Mulai Belajar Materi Modul 1"
          >
            <span className="sidebar-action-icon" aria-hidden="true">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M5 12h14" />
                <path d="m12 5 7 7-7 7" />
              </svg>
            </span>
            <span>Mulai Belajar</span>
          </button>
        </div>
      </aside>
    </>
  )
}
