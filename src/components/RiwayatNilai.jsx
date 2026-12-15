import React, { useEffect, useState } from 'react'
import { auth, db, collection, query, where, getDocs } from '../firebase.js'
import './Quiz.css'

function toDateObj(raw) {
  if (!raw) return null
  if (typeof raw === 'object' && typeof raw.toDate === 'function') {
    return raw.toDate()
  }
  if (typeof raw === 'object' && typeof raw.seconds === 'number') {
    return new Date(raw.seconds * 1000)
  }
  const d = new Date(raw)
  return isNaN(d.getTime()) ? null : d
}

function toMillis(raw) {
  const d = toDateObj(raw)
  return d ? d.getTime() : 0
}

function formatTanggal(raw) {
  if (!raw) return '-'
  try {
    const date = toDateObj(raw)
    if (!date) return String(raw)

    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date)
  } catch {
    return String(raw)
  }
}

export default function RiwayatNilai({ user, onClose, onStartQuiz }) {
  const [submissions, setSubmissions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    async function fetchSubmissions() {
      setLoading(true)
      setError('')
      try {
        const isGuest = user?.isGuest || user?.role === 'guest'
        const currentUid = auth.currentUser?.uid || user?.uid || user?.id

        if (isGuest || !currentUid) {
          if (isMounted) {
            setSubmissions([])
            setLoading(false)
          }
          return
        }

        // Data diambil dari Firestore collection 'quiz_submissions', filter 'userId == uid'
        // Tanpa orderBy agar tidak memerlukan Composite Index; pengurutan dilakukan di client.
        const q = query(
          collection(db, 'quiz_submissions'),
          where('userId', '==', auth.currentUser?.uid || currentUid)
        )

        const snapshot = await getDocs(q)
        const list = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))

        // Pastikan terurut dari yang paling baru
        list.sort((a, b) => {
          const timeA = toMillis(a.serverReceivedAt || a.submittedAt || a.clientFinishedAt)
          const timeB = toMillis(b.serverReceivedAt || b.submittedAt || b.clientFinishedAt)
          return timeB - timeA
        })

        if (isMounted) {
          setSubmissions(list)
          setLoading(false)
        }
      } catch (err) {
        console.error('Gagal mengambil data riwayat kuis:', err)
        if (isMounted) {
          setError('Gagal memuat riwayat kuis dari server.')
          setLoading(false)
        }
      }
    }

    fetchSubmissions()

    return () => {
      isMounted = false
    }
  }, [user])

  return (
    <div className="quiz-page" role="dialog" aria-modal="true" aria-labelledby="riwayat-title">
      <header className="quiz-page-header">
        {onClose && (
          <button type="button" className="quiz-close-button" onClick={onClose}>
            ← Kembali ke beranda
          </button>
        )}
        <span>Riwayat Pembelajaran • Evaluasi Mandiri</span>
      </header>

      <main className="quiz-page-content">
        <section className="quiz" aria-labelledby="riwayat-title">
          <div className="quiz-heading">
            <span className="apparatus-status-pill weak">Progres Belajar</span>
            <h1 id="riwayat-title">Riwayat Nilai Kuis</h1>
            <p>Daftar seluruh riwayat pengerjaan kuis yang telah kamu selesaikan.</p>
          </div>

          {loading && (
            <div className="quiz-question-card" style={{ textAlign: 'center', padding: '3rem 1.5rem' }}>
              <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', margin: 0 }}>
                Memuat riwayat kuis...
              </p>
            </div>
          )}

          {!loading && error && (
            <div className="quiz-question-card" style={{ textAlign: 'center', padding: '2rem 1.5rem' }}>
              <p className="quiz-save-error" role="alert" style={{ marginBottom: '1rem' }}>
                {error}
              </p>
              {onClose && (
                <button type="button" className="btn-secondary" onClick={onClose}>
                  Kembali ke Beranda
                </button>
              )}
            </div>
          )}

          {!loading && !error && submissions.length === 0 && (
            <div className="quiz-question-card" style={{ textAlign: 'center', padding: '3.5rem 1.5rem' }}>
              <div style={{ fontSize: '2.5rem', marginBottom: '0.8rem' }} aria-hidden="true">
                📝
              </div>
              <h2 style={{ fontSize: '1.25rem', color: 'var(--color-navy)', marginBottom: '0.4rem', fontWeight: 800 }}>
                Belum ada riwayat kuis
              </h2>
              <p style={{ color: 'var(--color-text-muted)', maxWidth: '420px', margin: '0 auto 1.5rem', fontSize: '0.92rem', lineHeight: 1.6 }}>
                Kamu belum pernah mengerjakan kuis evaluasi. Yuk, pelajari materi dan uji pemahamanmu dengan kuis interaktif!
              </p>
              <div className="quiz-actions" style={{ justifyContent: 'center' }}>
                {onStartQuiz && (
                  <button type="button" className="btn-primary" onClick={() => onStartQuiz()}>
                    Mulai Kerjakan Kuis Sekarang
                  </button>
                )}
              </div>
            </div>
          )}

          {!loading && !error && submissions.length > 0 && (
            <>
              {/* Ringkasan Skor Terkini */}
              <div className="riwayat-summary-grid">
                <div
                  className="quiz-question-card riwayat-summary-card"
                  style={{ borderLeft: '4px solid var(--color-teal)' }}
                >
                  <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', fontWeight: 700 }}>
                    Total Percobaan Kuis
                  </span>
                  <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-navy)', marginTop: '0.2rem' }}>
                    {submissions.length} kali
                  </div>
                </div>

                <div
                  className="quiz-question-card riwayat-summary-card"
                  style={{ borderLeft: '4px solid var(--color-orange, #F4A340)' }}
                >
                  <span style={{ fontSize: '0.82rem', color: 'var(--color-text-muted)', fontWeight: 700 }}>
                    Pengerjaan Terbaru
                  </span>
                  <div
                    style={{
                      fontSize: '1.1rem',
                      fontWeight: 800,
                      color: 'var(--color-navy)',
                      marginTop: '0.4rem',
                      overflowWrap: 'anywhere',
                    }}
                  >
                    {submissions[0]?.moduleTitle || submissions[0]?.moduleId || 'Kuis'}
                  </div>
                </div>
              </div>

              {/* Tabel Riwayat Nilai (Desktop > 640px) */}
              <div className="quiz-question-card riwayat-desktop-card" style={{ padding: '0', overflow: 'hidden' }}>
                <div style={{ overflowX: 'auto' }}>
                  <table
                    style={{
                      width: '100%',
                      borderCollapse: 'collapse',
                      textAlign: 'left',
                      fontSize: '0.92rem',
                    }}
                  >
                    <thead>
                      <tr
                        style={{
                          background: 'var(--color-blue-panel, #F0F5FA)',
                          borderBottom: '2px solid rgba(32, 56, 100, 0.1)',
                        }}
                      >
                        <th style={{ padding: '0.95rem 1.25rem', color: 'var(--color-navy)', fontWeight: 800 }}>
                          No
                        </th>
                        <th style={{ padding: '0.95rem 1.25rem', color: 'var(--color-navy)', fontWeight: 800 }}>
                          Nama Kuis
                        </th>
                        <th style={{ padding: '0.95rem 1.25rem', color: 'var(--color-navy)', fontWeight: 800, textAlign: 'center' }}>
                          Skor
                        </th>
                        <th style={{ padding: '0.95rem 1.25rem', color: 'var(--color-navy)', fontWeight: 800, textAlign: 'center' }}>
                          Total Soal
                        </th>
                        <th style={{ padding: '0.95rem 1.25rem', color: 'var(--color-navy)', fontWeight: 800 }}>
                          Tanggal Mengerjakan
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {submissions.map((sub, idx) => {
                        const totalSoal = sub.totalQuestions || sub.total || 10
                        const skor = sub.score ?? 0
                        const isHigh = skor >= totalSoal * 0.75

                        return (
                          <tr
                            key={sub.id || idx}
                            style={{
                              borderBottom: '1px solid rgba(32, 56, 100, 0.08)',
                              transition: 'background 0.15s ease',
                            }}
                          >
                            <td style={{ padding: '1rem 1.25rem', color: 'var(--color-text-muted)', fontWeight: 700 }}>
                              {idx + 1}
                            </td>
                            <td style={{ padding: '1rem 1.25rem' }}>
                              <strong style={{ color: 'var(--color-navy)', fontSize: '0.95rem' }}>
                                {sub.moduleTitle || sub.moduleId || 'Kuis Kimia'}
                              </strong>
                              {sub.questionVersion && (
                                <span
                                  style={{
                                    display: 'inline-block',
                                    marginLeft: '0.5rem',
                                    fontSize: '0.74rem',
                                    color: 'var(--color-text-muted)',
                                    background: 'rgba(32, 56, 100, 0.06)',
                                    padding: '1px 6px',
                                    borderRadius: '4px',
                                  }}
                                >
                                  {sub.questionVersion}
                                </span>
                              )}
                            </td>
                            <td style={{ padding: '1rem 1.25rem', textAlign: 'center' }}>
                              <span
                                className={`riwayat-score-pill ${isHigh ? 'is-high' : 'is-low'}`}
                              >
                                {skor}
                              </span>
                            </td>
                            <td style={{ padding: '1rem 1.25rem', textAlign: 'center', color: 'var(--color-text-main)', fontWeight: 600 }}>
                              {totalSoal}
                            </td>
                            <td style={{ padding: '1rem 1.25rem', color: 'var(--color-text-muted)', fontSize: '0.88rem' }}>
                              {formatTanggal(sub.serverReceivedAt || sub.clientFinishedAt || sub.submittedAt)}
                            </td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Card List Riwayat Nilai (Mobile <= 640px) */}
              <div className="riwayat-mobile-list" aria-label="Daftar riwayat nilai kuis">
                {submissions.map((sub, idx) => {
                  const totalSoal = sub.totalQuestions || sub.total || 10
                  const skor = sub.score ?? 0
                  const isHigh = skor >= totalSoal * 0.75

                  return (
                    <article key={sub.id || idx} className="quiz-question-card riwayat-mobile-card">
                      <div className="riwayat-mobile-card-top">
                        <div className="riwayat-mobile-title-wrap">
                          <span className="riwayat-mobile-index">#{idx + 1}</span>
                          <h3 className="riwayat-mobile-title">
                            {sub.moduleTitle || sub.moduleId || 'Kuis Kimia'}
                          </h3>
                          {sub.questionVersion && (
                            <span className="riwayat-mobile-version">{sub.questionVersion}</span>
                          )}
                        </div>
                        <span className={`riwayat-score-pill ${isHigh ? 'is-high' : 'is-low'}`}>
                          {skor}/{totalSoal}
                        </span>
                      </div>

                      <div className="riwayat-mobile-meta">
                        <span>Total Soal: <strong>{totalSoal}</strong></span>
                        <span>{formatTanggal(sub.serverReceivedAt || sub.clientFinishedAt || sub.submittedAt)}</span>
                      </div>
                    </article>
                  )
                })}
              </div>

              <div className="quiz-actions" style={{ justifyContent: 'center', marginTop: '2rem' }}>
                {onStartQuiz && (
                  <button type="button" className="btn-primary" onClick={() => onStartQuiz()}>
                    Kerjakan Kuis Lainnya
                  </button>
                )}
                {onClose && (
                  <button type="button" className="btn-secondary" onClick={onClose}>
                    Kembali ke Beranda
                  </button>
                )}
              </div>
            </>
          )}
        </section>
      </main>
    </div>
  )
}
