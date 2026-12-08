import { useEffect, useState } from 'react'
import './birthday.css'

const photoModules = import.meta.glob('../images/roshni/birthday/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
})

const photos = Object.entries(photoModules)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, source]) => source as string)

const pastPhotoModules = import.meta.glob('../images/roshni/*.{jpg,jpeg,png,webp}', {
  eager: true,
  import: 'default',
  query: '?url',
})

const pastPhotos = Object.entries(pastPhotoModules)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([, source]) => source as string)

const allPhotos = [...photos, ...pastPhotos]

const memories = [
  'The smile that brightens every room',
  'The adventures that became our favourite stories',
  'The little moments that mean everything',
]

function BirthdayPage() {
  const [activePhoto, setActivePhoto] = useState<number | null>(null)

  useEffect(() => {
    if (activePhoto === null) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActivePhoto(null)
      if (event.key === 'ArrowRight') setActivePhoto((activePhoto + 1) % allPhotos.length)
      if (event.key === 'ArrowLeft') setActivePhoto((activePhoto - 1 + allPhotos.length) % allPhotos.length)
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activePhoto])

  const showPrevious = () => {
    if (activePhoto !== null) setActivePhoto((activePhoto - 1 + allPhotos.length) % allPhotos.length)
  }

  const showNext = () => {
    if (activePhoto !== null) setActivePhoto((activePhoto + 1) % allPhotos.length)
  }

  return (
    <main className="birthday-page">
      <div className="birthday-grain" aria-hidden="true" />
      <div className="birthday-confetti" aria-hidden="true">
        {Array.from({ length: 18 }, (_, index) => <i key={index} />)}
      </div>

      <section className="birthday-hero">
        <div className="birthday-copy">
          <p className="birthday-kicker">Celebrating twenty-five beautiful years</p>
          <h1>Happy 25th,<br /><em>Roshu</em></h1>
          <p className="birthday-intro">May your day be as warm, bright, and beautiful as the joy you bring into every life around you.</p>
          <a href="#memories" className="birthday-cta">Open your memories <span aria-hidden="true">↓</span></a>
        </div>

        <div className="birthday-portrait-stack" aria-label="Birthday memories">
          {photos.slice(0, 3).map((photo, index) => (
            <button key={photo} className={`birthday-portrait birthday-portrait-${index + 1}`} onClick={() => setActivePhoto(index)} aria-label={`View birthday photo ${index + 1}`}>
              <img src={photo} alt={`Roshni birthday memory ${index + 1}`} />
            </button>
          ))}
          <div className="birthday-seal"><span>Cheers to</span><strong>25</strong><span>years</span></div>
        </div>
      </section>

      <section className="birthday-note" aria-label="Birthday wish">
        <span className="birthday-note-mark" aria-hidden="true">“</span>
        <p>Here’s to another year of laughter that fills the room, dreams that keep getting bigger, and moments worth remembering forever.</p>
        <div className="birthday-note-line"><span /> Happy 25th birthday <span /></div>
      </section>

      <section className="birthday-moments">
        {memories.map((memory, index) => (
          <article key={memory}>
            <span>0{index + 1}</span>
            <p>{memory}</p>
          </article>
        ))}
      </section>

      <section id="memories" className="birthday-gallery-section">
        <header>
          <p>Captured with love</p>
          <h2>Beautiful moments,<br />wonderful memories.</h2>
          <span>{photos.length} photographs · one unforgettable celebration</span>
        </header>
        <div className="birthday-gallery">
          {photos.map((photo, index) => (
            <button key={photo} className={`birthday-gallery-item birthday-gallery-item-${index % 7}`} onClick={() => setActivePhoto(index)} aria-label={`Open birthday photo ${index + 1}`}>
              <img src={photo} alt={`Birthday memory ${index + 1}`} loading={index > 5 ? 'lazy' : 'eager'} />
              <span>View memory</span>
            </button>
          ))}
        </div>
      </section>

      <section className="birthday-past-section">
        <header>
          <div>
            <p>From the chapters before</p>
            <h2>Our past<br /><em>memories.</em></h2>
          </div>
          <p className="birthday-past-intro">Every old photograph holds a little piece of the journey: familiar smiles, shared adventures, and days we still talk about.</p>
        </header>
        <div className="birthday-past-grid">
          {pastPhotos.map((photo, index) => (
            <button key={photo} className="birthday-past-photo" onClick={() => setActivePhoto(photos.length + index)} aria-label={`Open past memory ${index + 1}`}>
              <img src={photo} alt={`Past memory with Roshu ${index + 1}`} loading="lazy" />
              <span>{String(index + 1).padStart(2, '0')}</span>
            </button>
          ))}
        </div>
        <p className="birthday-past-caption">Nineteen memories, countless reasons to smile.</p>
      </section>

      <footer className="birthday-footer">
        <span>25 years of Roshu · December 2026</span>
        <h2>Keep shining,<br /><em>always.</em></h2>
        <p>Wishing you all the happiness your heart can hold.</p>
        <a href="#top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Back to the beginning ↑</a>
      </footer>

      {activePhoto !== null && (
        <div className="birthday-lightbox" role="dialog" aria-modal="true" aria-label={`Photo ${activePhoto + 1} of ${allPhotos.length}`} onClick={() => setActivePhoto(null)}>
          <button className="birthday-lightbox-close" onClick={() => setActivePhoto(null)} aria-label="Close gallery">×</button>
          <button className="birthday-lightbox-arrow birthday-lightbox-prev" onClick={(event) => { event.stopPropagation(); showPrevious() }} aria-label="Previous photo">‹</button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={allPhotos[activePhoto]} alt={`Memory ${activePhoto + 1}`} />
            <figcaption>{String(activePhoto + 1).padStart(2, '0')} / {String(allPhotos.length).padStart(2, '0')}</figcaption>
          </figure>
          <button className="birthday-lightbox-arrow birthday-lightbox-next" onClick={(event) => { event.stopPropagation(); showNext() }} aria-label="Next photo">›</button>
        </div>
      )}
    </main>
  )
}

export default BirthdayPage
