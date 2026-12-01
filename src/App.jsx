import { useEffect, useState } from 'react'
import './App.css'

const EMAIL = 'muhamadarief0713@gmail.com' // muhamadarief0713@g,aol.com
const GITHUB_REPOSITORY_URL = 'https://github.com/rifffff63-arch?tab=repositories' // TODO: https://github.com/repos?q=owner%3A%40me
const PHONE_NUMBER = '083179389290' // TODO: 983179389290

const projects = [
  {
    id: 1,
    name: 'AquaCraft',
    category: 'E-Commerce Platform',
    description:
      'Platform e-commerce untuk layanan dan desain akuarium. Proyek ini dikembangkan untuk menghadirkan solusi digital bagi kebutuhan pecinta akuarium.',
    technologies: ['Web Development', 'E-Commerce'],
    status: 'In Development',
    images: ['/projects/aquacraft-1.png', '/projects/aquacraft-2.png'],
  },
  {
    id: 2,
    name: 'Laundry Kinclong',
    category: 'Management System',
    description:
      'Sistem informasi manajemen laundry yang dikembangkan untuk membantu proses pengelolaan operasional dan layanan laundry.',
    technologies: ['PHP', 'Laravel'],
    status: 'Academic Project',
    images: ['/projects/laundry-1.png', '/projects/laundry-2.png'],
  },
  {
    id: 3,
    name: 'Food Ordering System',
    category: 'Web Application',
    description:
      'Aplikasi pemesanan makanan berbasis web sebagai bagian dari proyek pembelajaran pengembangan aplikasi.',
    technologies: ['PHP', 'Laravel'],
    status: 'Academic Project',
    images: ['/projects/pemesanan-1.png', '/projects/pemesanan-2.png'],
  },
  {
    id: 4,
    name: 'CampusGrow',
    category: 'Campus Management System',
    description:
      'Sistem informasi manajemen CampusGrow yang dikembangkan untuk membantu pengelolaan program, pendaftaran peserta, serta aktivitas organisasi kampus.',
    technologies: ['React', 'Vite', 'Laravel', 'PHP', 'MySQL'],
    status: 'In Development',
    images: ['/projects/campusgrow-1.png', '/projects/campusgrow-2.png'],
  },
]

const skills = [
  { name: 'HTML & CSS', category: 'Frontend' },
  { name: 'JavaScript', category: 'Programming' },
  { name: 'React', category: 'Frontend' },
  { name: 'Tailwind CSS', category: 'UI Development' },
  { name: 'PHP & Laravel', category: 'Backend' },
  { name: 'Kotlin', category: 'Application' },
  { name: 'MySQL & MariaDB', category: 'Database' },
  { name: 'Git & GitHub', category: 'Version Control' },
]

const certificates = [
  {
    id: 1,
    name: 'Huawei AI Everyone',
    issuer: 'Huawei & Komdigi',
    year: '2026',
    image: '/certificates/sertifikat-1.png',
  },
  {
    id: 2,
    name: 'AWS Academy',
    issuer: 'AWS',
    year: '2026',
    image: '/certificates/sertifikat-2.png',
  },
]

const navLinks = [
  ['Home', 'home'],
  ['About', 'about'],
  ['Skills', 'skills'],
  ['Projects', 'projects'],
  ['Certificates', 'certificates'],
  ['Contact', 'contact'],
]

const aboutInfo = [
  ['Education', 'Politeknik Negeri Padang'],
  ['Field of interest', 'Web & Application Development'],
  ['Current focus', 'Software Development'],
  ['Mindset', 'Continuous Learning'],
]

const pad = (n) => String(n).padStart(2, '0')

// Gambar yang otomatis diganti placeholder jika file tidak ditemukan.
function SafeImage({ src, alt, fallback, ...rest }) {
  const [failed, setFailed] = useState(false)
  if (failed) return fallback
  return <img src={src} alt={alt} onError={() => setFailed(true)} {...rest} />
}

function Placeholder({ label, title, hint }) {
  return (
    <div className="ph">
      <span>{label}</span>
      <strong>{title}</strong>
      {hint && <small>{hint}</small>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [selectedProject, setSelectedProject] = useState(null)
  const [activeImage, setActiveImage] = useState(0)
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  const openGallery = (project, index = 0) => {
    setSelectedProject(project)
    setActiveImage(index)
  }

  const closeAll = () => {
    setSelectedProject(null)
    setSelectedCertificate(null)
    setActiveImage(0)
  }

  const changeImage = (direction) => {
    if (!selectedProject) return
    const total = selectedProject.images.length
    setActiveImage((current) => (current + direction + total) % total)
  }

  // Navbar: bayangan saat scroll + penanda section aktif.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach(([, id]) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })

    return () => {
      window.removeEventListener('scroll', onScroll)
      observer.disconnect()
    }
  }, [])

  // Modal: Escape, panah kiri/kanan, dan kunci scroll halaman.
  useEffect(() => {
    if (!selectedProject && !selectedCertificate) return

    const total = selectedProject ? selectedProject.images.length : 0

    const onKey = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
        setSelectedCertificate(null)
        setActiveImage(0)
      }
      if (!total) return
      if (event.key === 'ArrowRight') setActiveImage((c) => (c + 1) % total)
      if (event.key === 'ArrowLeft') setActiveImage((c) => (c - 1 + total) % total)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [selectedProject, selectedCertificate])

  const currentProject = projects[0]

  return (
    <div className="portfolio">
      {/* NAVBAR */}
      <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <nav className="nav-container">
          <a href="#home" className="logo">
            arief<span>.</span>
          </a>

          <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            {navLinks.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>

          <a href="#contact" className="nav-contact">
            Let's talk <span>↗</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </nav>
      </header>

      <main>
        {/* HERO */}
        <section id="home" className="hero section-container">
          <div className="hero-content">
          
      <h1>
              Halo, saya <br />
              Muhammad Arief<span className="dot">.</span>
            </h1>

            <p className="hero-role">Web developer & mahasiswa Teknologi Informasi</p>

            <p className="hero-description">
              Saya mahasiswa Teknologi Informasi di Politeknik Negeri Padang
              yang memiliki ketertarikan dalam pengembangan web, aplikasi,
              dan teknologi digital. Saya senang belajar, mengeksplorasi
              teknologi baru, serta membangun solusi melalui proyek nyata.
            </p>

            <div className="hero-actions">
              <a href="#projects" className="button-primary">
                Lihat proyek <span>↗</span>
              </a>
              <a href="#contact" className="button-secondary">
                Hubungi saya
              </a>
            </div>

            <dl className="hero-stats">
              <div>
                <dt>{pad(projects.length)}</dt>
                <dd>Projects</dd>
              </div>
              <div>
                <dt>{pad(skills.length)}</dt>
                <dd>Technologies</dd>
              </div>
              <div>
                <dt>{pad(certificates.length)}</dt>
                <dd>Certificates</dd>
              </div>
            </dl>
          </div>

          <div className="hero-visual">
            <div className="profile-frame">
              <div className="profile-image">
                <SafeImage
                  src="/profile.jpg"
                  alt="Foto Muhammad Arief"
                  fallback={<div className="profile-fallback">MA</div>}
                />
              </div>

              <div className="profile-caption">
                <div>
                  <h3>Muhammad Arief</h3>
                  <p>Information Technology</p>
                </div>
                <span className="caption-icon">↗</span>
              </div>
            </div>


            </div>
          
        </section>

        {/* ABOUT */}
        <section id="about" className="section section-muted">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">Get to know me</p>
              <h2>About me</h2>
            </div>

            <div className="about-grid">
              <div className="about-description">
                <p>
                  Saya adalah mahasiswa Teknologi Informasi di Politeknik
                  Negeri Padang. Saya memiliki ketertarikan pada dunia
                  pengembangan perangkat lunak, khususnya aplikasi web dan
                  mobile.
                </p>
                <p>
                  Melalui proyek akademik dan proyek individu, saya terus
                  mengembangkan kemampuan dalam pemrograman, pengelolaan
                  database, serta pemecahan masalah. Saya juga terbuka untuk
                  belajar dan mendapatkan pengalaman profesional melalui
                  kesempatan magang.
                </p>
              </div>

              <div className="about-information">
                {aboutInfo.map(([label, value]) => (
                  <div className="info-card" key={label}>
                    <span>{label}</span>
                    <h3>{value}</h3>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="section">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">My expertise</p>
              <h2>Skills & technologies</h2>
              <p className="section-subtitle">
                Teknologi yang pernah saya gunakan dan pelajari dalam proses
                pengembangan proyek.
              </p>
            </div>

            <div className="skills-grid">
              {skills.map((skill) => (
                <div className="skill-card" key={skill.name}>
                  <h3>{skill.name}</h3>
                  <p>{skill.category}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="section section-muted">
          <div className="section-container">
            <div className="projects-heading">
              <div className="section-heading">
                <p className="eyebrow">Selected works</p>
                <h2>Featured projects</h2>
                <p className="section-subtitle">
                  Beberapa karya dan aplikasi yang pernah saya kerjakan selama
                  proses belajar dan pengembangan.
                </p>
              </div>

              <div className="project-counter">
                <strong>{pad(projects.length)}</strong>
                <span>proyek terpilih</span>
              </div>
            </div>

            <div className="projects-grid">
              {projects.map((project) => (
                <article className="project-card" key={project.id}>
                  <button
                    type="button"
                    className="project-image"
                    onClick={() => openGallery(project)}
                    aria-label={`Buka galeri ${project.name}`}
                  >
                    <SafeImage
                      src={project.images[0]}
                      alt={`Screenshot ${project.name}`}
                      loading="lazy"
                      fallback={
                        <Placeholder
                          label={`Project ${pad(project.id)}`}
                          title={project.name}
                          hint="Tambahkan screenshot di public/projects"
                        />
                      }
                    />
                    <span className="project-category">{project.category}</span>
                    <span className="image-view-button">Lihat galeri ↗</span>
                  </button>

                  <div className="project-content">
                    <div className="project-meta">
                      <span className="project-status">{project.status}</span>
                      <span className="project-count">
                        {project.images.length} screenshot
                      </span>
                    </div>

                    <h3>{project.name}</h3>
                    <p className="project-description">{project.description}</p>

                    <div className="technology-list">
                      {project.technologies.map((tech) => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>

                    <button
                      className="project-link"
                      type="button"
                      onClick={() => openGallery(project)}
                    >
                      Explore project <span>↗</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section id="certificates" className="section">
          <div className="section-container">
            <div className="section-heading">
              <p className="eyebrow">My achievements</p>
              <h2>Certificates & achievements</h2>
              <p className="section-subtitle">
                Sertifikat pelatihan, pembelajaran, dan pencapaian yang
                mendukung pengembangan kemampuan saya.
              </p>
            </div>

            <div className="certificates-grid">
              {certificates.map((certificate) => (
                <article className="certificate-card" key={certificate.id}>
                  <button
                    type="button"
                    className="certificate-thumb"
                    onClick={() => setSelectedCertificate(certificate)}
                    aria-label={`Lihat ${certificate.name}`}
                  >
                    <SafeImage
                      src={certificate.image}
                      alt={certificate.name}
                      loading="lazy"
                      fallback={
                        <Placeholder
                          label="Certificate"
                          title={pad(certificate.id)}
                          hint="Tambahkan gambar di public/certificates"
                        />
                      }
                    />
                    <span className="image-view-button">Preview ↗</span>
                  </button>

                  <div className="certificate-content">
                    <span className="certificate-year">{certificate.year}</span>
                    <h3>{certificate.name}</h3>
                    <p>{certificate.issuer}</p>
                    <button
                      type="button"
                      className="certificate-link"
                      onClick={() => setSelectedCertificate(certificate)}
                    >
                      View certificate <span>↗</span>
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="section">
          <div className="section-container">
            <div className="contact-box">
              <p className="eyebrow">Get in touch</p>
              <h2>Mari bangun sesuatu yang bermanfaat bersama.</h2>
              <p>
                Saya terbuka untuk kesempatan magang, kolaborasi, dan
                pengalaman baru di dunia teknologi. Silakan hubungi saya
                melalui salah satu kontak berikut.
              </p>

              <div className="contact-actions">
                <a
                  href={GITHUB_REPOSITORY_URL}
                  className="contact-item"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Buka repository GitHub"
                >
                  <span className="contact-item-icon" aria-hidden="true">GH</span>
                  <span className="contact-item-label">GITHUB REPOSITORY</span>
                  <strong>Buka repository</strong>
                  <span className="contact-item-value">Lihat source code ↗</span>
                </a>

                <a
                  href={`mailto:${EMAIL}`}
                  className="contact-item"
                  aria-label={`Kirim email ke ${EMAIL}`}
                >
                  <span className="contact-item-icon" aria-hidden="true">@</span>
                  <span className="contact-item-label">EMAIL</span>
                  <strong>Kirim email</strong>
                  <span className="contact-item-value">{EMAIL}</span>
                </a>

                <a
                  href={`tel:${PHONE_NUMBER.replace(/[^\d+]/g, '')}`}
                  className="contact-item"
                  aria-label={`Telepon ${PHONE_NUMBER}`}
                >
                  <span className="contact-item-icon" aria-hidden="true">☎</span>
                  <span className="contact-item-label">PHONE</span>
                  <strong>Hubungi saya</strong>
                  <span className="contact-item-value">{PHONE_NUMBER}</span>
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="section-container footer-content">
          <a href="#home" className="logo">
            arief<span>.</span>
          </a>
          <p>© {new Date().getFullYear()} Muhammad Arief. Built with passion.</p>
          <a href="#home" className="back-top">
            Back to top ↑
          </a>
        </div>
      </footer>

      {/* CERTIFICATE MODAL */}
      {selectedCertificate && (
        <div className="overlay" onClick={closeAll}>
          <div
            className="modal modal-wide"
            role="dialog"
            aria-modal="true"
            aria-label={selectedCertificate.name}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p>Certificate preview</p>
                <h3>{selectedCertificate.name}</h3>
              </div>
              <button
                className="modal-close"
                onClick={closeAll}
                aria-label="Close certificate preview"
                type="button"
              >
                ×
              </button>
            </div>

            <div className="certificate-preview">
              <SafeImage
                key={selectedCertificate.image}
                src={selectedCertificate.image}
                alt={selectedCertificate.name}
                fallback={
                  <Placeholder
                    label="Certificate"
                    title="Gambar belum tersedia"
                    hint={`Pastikan file ada di public${selectedCertificate.image}`}
                  />
                }
              />
            </div>

            <div className="modal-footer">
              <span>
                {selectedCertificate.issuer} · {selectedCertificate.year}
              </span>
              <a
                href={selectedCertificate.image}
                target="_blank"
                rel="noreferrer"
                className="button-primary"
              >
                Buka file asli <span>↗</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* PROJECT GALLERY MODAL */}
      {selectedProject && (
        <div className="overlay" onClick={closeAll}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-label={`Galeri ${selectedProject.name}`}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <p>Project gallery</p>
                <h3>{selectedProject.name}</h3>
              </div>
              <button
                className="modal-close"
                onClick={closeAll}
                aria-label="Close gallery"
                type="button"
              >
                ×
              </button>
            </div>

            <div className="gallery-main">
              <button
                className="gallery-arrow"
                onClick={() => changeImage(-1)}
                aria-label="Previous image"
                type="button"
              >
                ‹
              </button>

              <SafeImage
                key={selectedProject.images[activeImage]}
                src={selectedProject.images[activeImage]}
                alt={`${selectedProject.name} screenshot ${activeImage + 1}`}
                fallback={
                  <Placeholder
                    label={selectedProject.name}
                    title="Screenshot belum tersedia"
                    hint="Tambahkan gambar di public/projects"
                  />
                }
              />

              <button
                className="gallery-arrow"
                onClick={() => changeImage(1)}
                aria-label="Next image"
                type="button"
              >
                ›
              </button>
            </div>

            <div className="modal-footer">
              <span>
                Screenshot {activeImage + 1} / {selectedProject.images.length}
              </span>

              <div className="gallery-thumbnails">
                {selectedProject.images.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    className={activeImage === index ? 'thumbnail active' : 'thumbnail'}
                    onClick={() => setActiveImage(index)}
                    aria-label={`Lihat screenshot ${index + 1}`}
                  >
                    <SafeImage src={image} alt="" fallback={<span>{index + 1}</span>} />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
