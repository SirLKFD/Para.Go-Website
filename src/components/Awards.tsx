import { Trophy, ChevronRight, GraduationCap, Building2, CheckCircle } from 'lucide-react'
import FadeUp from './FadeUp'

const summitPhotos = [
  {
    src: '/mobility-summit.jpg',
    alt: 'The Para.Go team on stage with the Last-Mile Disconnects award at the 2nd Philippine Mobility Summit',
  },
  {
    src: '/summit-capitol.jpg',
    alt: 'Mobility Summit participants holding certificates outside the Cebu Provincial Capitol',
  },
]

export default function Awards() {
  const secondaryAwards = [
    {
      icon: <Building2 size={24} />,
      title: 'Presented to City Hall',
      body: 'Para.Go was demonstrated to Mayor Nestor D. Archival Sr. for Cebu City transit modernization consideration.'
    },
    {
      icon: <GraduationCap size={24} />,
      title: 'CIT-U Computer Engineering Thesis',
      body: 'Validated through a structured academic thesis at Cebu Institute of Technology - University, 2025–2026.'
    },
    {
      icon: <CheckCircle size={24} />,
      title: 'El Pardo Transport Cooperative',
      body: 'Official cooperative partner for the pilot deployment on Cebu routes.'
    }
  ]

  return (
    <section id="awards" className="py-24  transition-colors duration-1000">
      <div className="max-w-[1200px] mx-auto px-4 lg:px-6 relative z-10">
        
        <FadeUp>
          <div className="flex flex-col items-center text-center mb-10">
            <Trophy size={48} className="text-[var(--color-gold)] mb-6" />
            <p className="font-mono text-xs uppercase tracking-wider text-[var(--color-gold)] mb-4 text-balance">
              <time dateTime="2026-12-07">December 7, 2026</time> · Cebu Provincial Capitol
            </p>
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-[var(--color-text)] mb-4 text-balance">
              2nd Philippine Mobility Summit
              <span className="block mt-2 text-xl sm:text-3xl md:text-4xl lg:text-5xl lg:mt-0">Last-Mile Disconnects Champion</span>
            </h2>
            <p className="text-[var(--color-muted)] text-[1.0625rem] leading-relaxed max-w-2xl text-pretty">
              Our winning proposal, “Last-Mile Transit and Data-Driven Policy-Making for LGU Transit Programs,”
              shows how local governments can use transit data to improve the last leg of a commute.
            </p>
          </div>
        </FadeUp>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-24">
          {summitPhotos.map((photo, index) => (
            <FadeUp key={photo.src} delay={(index + 1) * 150}>
              <div className="rounded-xl overflow-hidden shadow-lg border border-[var(--color-border)]">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={1280}
                  height={855}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-auto transition-transform duration-500 hover:scale-105"
                />
              </div>
            </FadeUp>
          ))}
        </div>

        <FadeUp>
          <div className="flex flex-col items-center text-center mb-16">
            <Trophy size={48} className="text-[var(--color-gold)] mb-6" />
            <h2 className="font-display font-bold text-3xl sm:text-4xl md:text-5xl leading-tight text-[var(--color-text)] mb-4">
              Cebu SolutionsFest 2026<br />
              Open Track Champion
            </h2>
            <p className="text-[var(--color-muted)] text-[1.0625rem] max-w-2xl">
              Hosted by the Cebu Chamber of Commerce and Industry (CCCI) at Waterfront Cebu City Hotel. 
              Para.Go was selected as the winner from over 70+ participating teams.
            </p>
          </div>
        </FadeUp>

        {/* Event Photos */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <FadeUp delay={150}>
            <div className="rounded-xl overflow-hidden shadow-lg border border-[var(--color-border)] h-64 md:h-80">
              <img loading="lazy" decoding="async" src="/cs1.jpg" alt="Para.Go team demonstrating the jeepney module at Cebu SolutionsFest 2026" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
          </FadeUp>
          <FadeUp delay={300}>
            <div className="rounded-xl overflow-hidden shadow-lg border border-[var(--color-border)] h-64 md:h-80">
              <img loading="lazy" decoding="async" src="/cs2.jpg" alt="Para.Go team with the Cebu SolutionsFest 2026 Open Track award" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
          </FadeUp>
          <FadeUp delay={450}>
            <div className="rounded-xl overflow-hidden shadow-lg border border-[var(--color-border)] h-64 md:h-80">
              <img loading="lazy" decoding="async" src="/cs3.jpg" alt="Para.Go team with the passenger app, card reader and LED passenger counter" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
          </FadeUp>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <FadeUp delay={150}>
            <div className="bg-[var(--color-surface)] border border-[var(--color-gold)]/20 p-8 rounded-xl shadow-[0_0_30px_rgba(252,209,22,0.05)]">
              <h3 className="text-[var(--color-gold)] font-mono text-sm uppercase tracking-wider mb-2 font-bold">The Prize</h3>
              <p className="text-3xl font-display font-bold text-[var(--color-text)] mb-2">₱50,000</p>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">Seed funding to accelerate the pilot deployment in Metro Cebu.</p>
            </div>
          </FadeUp>

          <FadeUp delay={300}>
            <div className="bg-[var(--color-surface)] border border-[var(--color-border)] p-8 rounded-xl">
              <h3 className="text-[var(--color-text)] font-mono text-sm uppercase tracking-wider mb-2 font-bold">CCCI Adoption Program</h3>
              <p className="text-2xl font-display font-bold text-[var(--color-text)] mb-2">90-Day Pipeline</p>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">CCCI selected Para.Go for its program to help teams bring their projects into service.</p>
            </div>
          </FadeUp>

          <FadeUp delay={450}>
            <a 
              href="https://cit.edu/2026/06/18/cebu-solutionsfest-2026-drives-urban-solutions-innovation/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="bg-[var(--color-surface)] border border-[var(--color-border)] p-8 rounded-xl flex flex-col justify-center items-center text-center group cursor-pointer hover:border-[var(--color-gold)]/50 transition-colors block"
            >
              <span className="text-[var(--color-text)] font-medium mb-3">Read the full story</span>
              <div className="w-12 h-12 rounded-full bg-[var(--color-bg)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-gold)] group-hover:bg-[var(--color-gold)] group-hover:text-[#0c0714] transition-colors">
                <ChevronRight size={20} />
              </div>
            </a>
          </FadeUp>
        </div>

        {/* Secondary Recognitions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {secondaryAwards.map((item, idx) => (
            <div key={idx} className="bg-[#130a22] border border-[var(--color-border)] rounded-xl p-6">
              <div className="text-[var(--color-text)] mb-4">{item.icon}</div>
              <h4 className="font-display font-medium text-lg text-[var(--color-text)] mb-2">{item.title}</h4>
              <p className="text-[var(--color-muted)] text-sm leading-relaxed">{item.body}</p>
            </div>
          ))}
        </div>



      </div>
    </section>
  )
}
