import React from "react";
import Link from "next/link";
import type { Metadata } from "next";

import { Globe, ShieldCheck, Heart, Truck } from "lucide-react";
import "./story.css";

export const metadata: Metadata = {
  title: "Our Story | CLEOPATRA Luxury Egyptian Silver",
  description:
    "Discover the story behind CLEOPATRA — bringing the glory of ancient Egyptian silvercraft to Australia.",
};

export default function StoryPage() {
  return (
    <div className="story-page fade-in">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LuxuryStore",
            name: "CLEOPATRA Luxury Egyptian Silver",
            description:
              "Luxury Egyptian silver handcrafted by master artisans.",
          }),
        }}
      />
      {/* Hero */}
      <section className="story-hero composed">
        <div className="hero-composed-container">
          <img 
            src="/assets/story_hero_composed.jpg" 
            alt="The Story of Cleopatra: From the banks of the Nile to the shores of Australia" 
            className="story-hero-composed-img" 
          />
          {/* Water Ripples over the image's lotus */}
          <div className="hero-ripple-wrapper">
            <div className="water-ripples"></div>
            <div className="water-ripples delay-1"></div>
            <div className="water-ripples delay-2"></div>
          </div>
        </div>
        {/* SEO Header */}
        <h1 className="visually-hidden">THE STORY OF CLEOPATRA</h1>
      </section>

      {/* Chapter 1 */}
      <section className="story-chapter main-container">
        <div className="story-chapter-inner">
          <div className="story-text-block slide-up">
            <span className="chapter-label">Chapter I</span>
            <h2>ALEXANDRIA LEGACY</h2>
            <p>
              In the time of Cleopatra VII, Alexandria stood as one of the greatest cities of the ancient world, serving as a vibrant center of trade, knowledge, and cultural exchange. Founded by Alexander the Great, the city flourished under the Ptolemaic dynasty and became a key link between the Mediterranean and the East. Its strategic coastal location enabled the movement of goods such as spices, gold, ivory, and precious stones, making it one of the wealthiest ports of its time.
            </p>
            <p>
              Alexandria was also renowned for its intellectual life, particularly through the famous Library and the Mouseion, where scholars from different cultures gathered to study science, philosophy, and literature. This diversity shaped the city’s identity, blending Egyptian traditions with Greek and Hellenistic influences in art, architecture, and daily life.
            </p>
            <p>
              One of the most remarkable aspects of Alexandrian culture during this period was its jewelry craftsmanship. Artisans produced exquisite pieces using gold and semi-precious stones such as turquoise, carnelian, and lapis lazuli. These designs combined traditional Egyptian symbols—like the scarab and protective amulets—with intricate Greek techniques such as filigree and detailed metalwork.
            </p>
            <p>
              Jewelry in Alexandria was not merely decorative; it held social, religious, and symbolic significance. It represented wealth, status, and divine protection, reflecting both personal identity and cultural fusion. In Cleopatra’s Alexandria, beauty, power, and artistry were deeply interconnected, leaving behind a legacy that continues to inspire admiration today.
            </p>
            
            {/* Anchor ensures it sits right under text but spans out absolutely */}
            <div className="story-boat-anchor">
              <div className="story-boat-strip">
                <img src="/assets/boat_animation.png" alt="Ancient Boat" className="ancient-boat-img" />
                <img src="/assets/boat_animation.png" alt="Ancient Boat" className="ancient-boat-img" />
                <img src="/assets/boat_animation.png" alt="Ancient Boat" className="ancient-boat-img" />
                <img src="/assets/boat_animation.png" alt="Ancient Boat" className="ancient-boat-img" />
                <img src="/assets/boat_animation.png" alt="Ancient Boat" className="ancient-boat-img" />
              </div>
            </div>
          </div>
          <div className="story-image-block" style={{ zIndex: 2, position: 'relative', transform: 'translateY(-75px)' }}>
            <img
              src="/assets/pharos_user_extract_clean.png"
              alt="Pharos Lighthouse of Alexandria"
              className="story-chapter-img pharos-img"
            />
            {/* The flickering lamp light */}
            <div className="pharos-flame" />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="story-divider main-container">
        <div className="divider-line" />
        <img src="/deco-lotus.png" alt="" className="divider-lotus" />
        <div className="divider-line" />
      </div>

      {/* Chapter 2 */}
      <section className="story-chapter main-container">
        <div className="story-chapter-panorama">
          <div className="story-text-block slide-up panorama-text">
            <span className="chapter-label">Chapter II</span>
            <h2>FROM EGYPT TO AUSTRALIA</h2>
            <p>
              CLEOPATRA was founded with a singular mission: to bridge two
              worlds. We work directly with master silversmiths in Cairo and
              Luxor, artisans who have inherited their craft through generations
              of family tradition.
            </p>
            <p>
              Every piece is hand-crafted, hall-marked, and accompanied by a
              certificate of authenticity. Our pieces travel from the workshops
              of Egypt to the homes of Australians who believe that beauty
              deserves to be timeless.
            </p>
          </div>
          <div className="panorama-image-wrapper slide-up" style={{ animationDelay: '0.2s' }}>
            <img
              src="/assets/alexandria_sydney.jpg"
              alt="Two Cities, One Legacy"
              className="panorama-img"
            />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="story-divider main-container">
        <div className="divider-line" />
        <img src="/deco-lotus.png" alt="" className="divider-lotus" />
        <div className="divider-line" />
      </div>

      {/* Chapter 3 */}
      <section className="story-artisans main-container">
        <div className="story-chapter-inner">
          <div className="story-text-block slide-up">
            <span className="chapter-label">Chapter III</span>
            <h2>THE ARTISANS</h2>
            <p>
              Behind every CLEOPATRA creation stands a master artisan from Cairo or Luxor. 
              These are men and women whose families have been working with precious metals 
              since the time of the Mamluks, passing down secrets of chasing, engraving, 
              and polishing through the centuries.
            </p>
            <p>
              In our workshops, the air is filled with the rhythmic sound of small hammers 
              on silver, as hieroglyphs and sacred geometry are brought to life by hand. 
              We do not use mass-production machines; we use the soul and skill of the 
              Egyptian people.
            </p>
          </div>
          <div className="story-image-block" style={{ zIndex: 2 }}>
            <img
              src="/assets/artisan_workshop_premium.png"
              alt="Egyptian Master Artisan at Work"
              className="story-chapter-img cleopatra-img"
            />
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="story-divider main-container">
        <div className="divider-line" />
        <img src="/deco-lotus.png" alt="" className="divider-lotus" />
        <div className="divider-line" />
      </div>

      {/* Chapter 4 */}
      <section className="story-chapter main-container">
        <div className="story-chapter-panorama" style={{ gridTemplateColumns: '1.6fr 1fr' }}>
          <div className="panorama-image-wrapper slide-up">
            <img
              src="/assets/cleopatra_last_days_cinematic.png"
              alt="Cleopatra's Last Days"
              className="panorama-img"
            />
          </div>
          <div className="story-text-block slide-up panorama-text">
            <span className="chapter-label">Chapter IV</span>
            <h2>CLEOPATRA'S LAST DAYS</h2>
            <p>
              In 30 BC, Egypt was the last independent kingdom of the Hellenistic world. Cleopatra VII, the last Ptolemaic queen, allied with Mark Antony. When Antony was defeated by Octavian at the Battle of Actium, Cleopatra retreated to Alexandria.
            </p>
            <p>
              Realizing defeat was inevitable and unwilling to be paraded in Rome, Cleopatra chose her own fate. According to ancient accounts, she allowed a venomous Egyptian cobra to bite her, ending her life with dignity in August 30 BC.
            </p>
            <p>
              Her death marked the end of an era and Egypt became a Roman province.
            </p>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="story-values main-container fade-in">
        <div className="section-title-wrapper">
          <h2 className="section-title">OUR VALUES</h2>
          <div className="title-decorator" />
        </div>
        <div className="story-values-grid">
          {[
            {
              icon: "/value-horus.jpg",
              title: "Authenticity",
              desc: "Every piece is crafted by Egyptian masters using traditional techniques passed down for centuries.",
            },
            {
              icon: "/value-sphinx.jpg",
              title: "Luxury",
              desc: "We source only 925 sterling silver and fine silver, and every item undergoes quality inspection before dispatch.",
            },
            {
              icon: "/value-eye.jpg",
              title: "Ethics",
              desc: "We pay fair wages to our artisans and work with workshops that maintain safe, dignified working conditions.",
            },
            {
              icon: "/value-ankh.jpg",
              title: "Delivery",
              desc: "Free insured shipping to all of Australia. Your order is carefully packaged in our signature luxury box.",
            },
          ].map((v) => (
            <div key={v.title} className="story-value-card hover-glow">
              <img src={v.icon} alt={v.title} className="value-icon-img" />
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="story-cta relative py-32 flex items-center justify-center">
        <div className="relative z-10 text-center px-4 max-w-2xl mx-auto">
          <div className="title-decorator mb-6" />
          <h2 style={{ color: '#D4AF37', fontSize: '2.8rem', letterSpacing: '0.2em', fontFamily: 'var(--font-cinzel), serif' }}>BEGIN YOUR ROYAL JOURNEY</h2>
          <div className="title-decorator mt-6 mb-8" />
          <p style={{ color: '#9CA3AF', fontSize: '1.1rem', lineHeight: 1.8, maxWidth: '520px', margin: '0 auto 2.5rem' }}>
            Experience the timeless elegance of handcrafted Egyptian silver, delivered from our workshops to your doorstep.
          </p>
          <Link 
            href="/shop" 
            className="btn-gold"
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '1rem 2.5rem', fontSize: '1rem', letterSpacing: '0.15em' }}
          >
            Explore the Collection
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </section>
    </div>
  );
}
