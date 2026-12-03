import './App.css'

const navLinks = [
  ['Home', '#home'],
  ['About Us', '#about'],
  ['Leadership', '#leadership'],
  ['Academics', '#academics'],
  ['Zenith Foundation', '#zenith'],
  ['School Life', '#school-life'],
  ['Contact', '#contact'],
]

function App() {
  return (
    <div className="website">

      {/* HEADER */}
      <header className="site-header">
        <a href="#home" className="brand">
          <img
            src="/vedanta-international-school/vedanta-logo.jpeg"
            alt="Vedanta International School Logo"
            className="school-logo"
          />
          <span className="brand-text">
            <strong>VEDANTA</strong>
            <small>INTERNATIONAL SCHOOL</small>
            <em>Each Vedantian is a Star</em>
          </span>
        </a>

        <nav className="main-nav">
          {navLinks.map(([name, link]) => (
            <a href={link} key={name}>{name}</a>
          ))}
        </nav>

        <a href="#contact" className="header-button">
          Enquire Now
        </a>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-content">
            <span className="eyebrow">ESTABLISHED 2015</span>

            <h1>
              Every Child Has
              <span> A Star Within.</span>
            </h1>

            <p className="tagline">
              Each Vedantian is a Star.
            </p>

            <p className="hero-description">
              Welcome to Vedanta International School, where
              learning, values and individual potential come
              together to inspire every learner.
            </p>

            <div className="hero-actions">
              <a href="#about" className="primary-button">
                Discover Vedanta
              </a>
              <a href="#zenith" className="secondary-button">
                Explore Zenith
              </a>
            </div>
          </div>

          <div className="hero-decoration">
            <div className="star-circle">✦</div>
            <div className="hero-quote">
              <span>विद्या परमं बलम्</span>
              <small>Knowledge is the supreme strength</small>
            </div>
          </div>

          <div className="hero-bottom">
            LEARN · GROW · LEAD · SHINE
          </div>
        </section>

        {/* SCHOOL CAMPUS */}
        <section className="campus-photo-section">
          <img
            src="/images/school-building.jpeg"
            alt="Vedanta International School Campus"
            className="campus-photo"
          />
          <div className="campus-photo-caption">
            <span>OUR CAMPUS</span>
            <h2>A Place to Learn, Grow and Shine</h2>
          </div>
        </section>

        {/* ABOUT VEDANTA */}
        <section className="intro section" id="about">

          <div className="section-heading">
            <span className="section-label">
              OUR JOURNEY • SINCE 2015
            </span>

            <h2>A Decade of Excellence</h2>
            <div className="gold-line"></div>

            <p className="leadership-intro">
              11 Years of Trust. 11 Years of Commitment.
              11 Years of Shaping Futures.
            </p>
          </div>

          <div className="about-story">

            <p>
              For the past 11 years, Vedanta has stood as a
              symbol of quality education, discipline, and
              holistic growth.
            </p>

            <p>
              Established under the aegis of Ch. Surta Ram Educational
              Society, Vedanta International School was founded
              by Honorable Cabinet Minister Sh. Krishan Kumar
              Bedi Ji with a clear vision—to deliver value-based,
              modern education to rural students while nurturing
              Indian culture, discipline, and strong moral values.
            </p>

            <p>
              Our journey has been guided by a commitment to
              nurturing young minds and shaping responsible citizens.
            </p>

            <p>
              From humble beginnings to becoming a trusted name
              in education, Vedanta continues to grow with
              innovation, dedication, and vision.
            </p>

          </div>

          <div className="motto">
            EACH VEDANTIAN IS A STAR.
          </div>

        </section>

        {/* LEADERSHIP */}
        <section className="leadership section" id="leadership">

          <div className="section-heading">
            <span className="section-label">OUR LEADERSHIP</span>
            <h2>Guiding the Vedanta Journey</h2>
            <div className="gold-line"></div>

            <p className="leadership-intro">
              Leadership that inspires learning, progress
              and the pursuit of excellence.
            </p>
          </div>

          <div className="leadership-grid">

            <article className="leader-card">
              <img
                src="/images/chairman.jpeg"
                alt="Mr. Ravi Sheokand, Chairman"
                className="leader-photo"
              />
              <div className="leader-info">
                <h3>Mr. Ravi Sheokand</h3>
                <span>Chairman</span>
              </div>
            </article>

            <article className="leader-card">
              <img
                src="/images/director.jpeg"
                alt="Engineer Pradeep Nain, Director"
                className="leader-photo"
              />
              <div className="leader-info">
                <h3>Engineer Pradeep Nain</h3>
                <span>Director</span>
              </div>
            </article>

            <article className="leader-card">
              <img
                src="/images/principal.jpeg"
                alt="Mrs. Veena Dara, Principal"
                className="leader-photo"
              />
              <div className="leader-info">
                <h3>Mrs. Veena Dara</h3>
                <span>Principal</span>
              </div>
            </article>

          </div>
        </section>

        {/* ACADEMICS */}
        <section className="academics section" id="academics">

          <div className="section-heading">
            <span className="section-label">ACADEMIC EXCELLENCE</span>
            <h2>A Journey from Nursery to Grade XII</h2>
            <div className="gold-line"></div>
            <p className="leadership-intro">
              Five academic wings. One shared commitment
              to learning, growth and excellence.
            </p>
          </div>

          <div className="academic-wings">

            <article className="academic-wing">
              <span>01</span>
              <h3>Pre-Primary Wing</h3>
              <p>
                Creating joyful first learning experiences
                and nurturing curiosity, confidence and
                early development.
              </p>
            </article>

            <article className="academic-wing">
              <span>02</span>
              <h3>Primary Wing</h3>
              <p>
                Building strong foundations in literacy,
                numeracy, creativity and essential life skills.
              </p>
            </article>

            <article className="academic-wing">
              <span>03</span>
              <h3>Middle Wing</h3>
              <p>
                Encouraging conceptual understanding,
                exploration, independent thinking and discovery.
              </p>
            </article>

            <article className="academic-wing">
              <span>04</span>
              <h3>Secondary Wing</h3>
              <p>
                Strengthening academic knowledge, discipline
                and skills for future challenges.
              </p>
            </article>

            <article className="academic-wing">
              <span>05</span>
              <h3>Senior Wing</h3>
              <p>
                Guiding students towards academic goals,
                career awareness and higher education.
              </p>
            </article>

          </div>

          <p className="academic-highlight">
            NURSERY TO GRADE XII | LEARNING FOR LIFE
          </p>

        </section>

        {/* ZENITH FOUNDATION */}
        <section className="zenith section" id="zenith">

          <div className="zenith-content">
            <span className="section-label">
              A FLAGSHIP ACADEMIC INITIATIVE
            </span>

            <h2>
              VEDANTA <span>ZENITH</span>
              <small>FOUNDATION</small>
            </h2>

            <p className="zenith-subtitle">
              An Advanced Academic Programme for Grades VI to X
            </p>

            <p>
              A focused academic initiative designed around
              the values of learning, excellence, potential,
              innovation, targeted preparation and holistic growth.
            </p>

            <a href="#zenith-values" className="zenith-button">
              Discover the ZENITH Model
            </a>
          </div>

          <div className="zenith-values" id="zenith-values">
            <h3>The ZENITH Value Model</h3>

            <div><b>Z</b><span>Zeal for Learning</span></div>
            <div><b>E</b><span>Excellence in Academics</span></div>
            <div><b>N</b><span>Nurturing Potential</span></div>
            <div><b>I</b><span>Innovation & Intelligence</span></div>
            <div><b>T</b><span>Targeted Preparation</span></div>
            <div><b>H</b><span>Holistic Growth</span></div>
          </div>

        </section>

        {/* SCHOOL LIFE */}
        <section className="school-life section" id="school-life">

          <div className="section-heading">
            <span className="section-label">
              BEYOND THE CLASSROOM
            </span>
            <h2>Experience. Participate. Excel.</h2>
            <div className="gold-line"></div>
          </div>

          <div className="life-grid">

            <div className="life-item">
              <span>✦</span>
              <h3>Activities & Events</h3>
              <p>
                Opportunities to explore interests and talents.
              </p>
            </div>

            <div className="life-item">
              <span>✧</span>
              <h3>Sports & Fitness</h3>
              <p>
                Learning discipline, teamwork and perseverance.
              </p>
            </div>

            <div className="life-item">
              <span>★</span>
              <h3>Student Achievements</h3>
              <p>
                Celebrating effort, participation and excellence.
              </p>
            </div>

          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section" id="contact">

          <span className="section-label">
            CONNECT WITH VEDANTA
          </span>

          <h2>
            Let's Begin a Bright Journey Together.
          </h2>

          <p>
            Vedanta International School<br />
            Kaloda Khurd, Narwana, Jind, Haryana, India
          </p>

          <div className="contact-details">
            <p>
              <strong>CBSE Affiliation No.:</strong> 531467<br />
              <strong>CBSE School Code:</strong> 41445
            </p>
            <p>
              <strong>Email:</strong>{' '}
              <a href="mailto:vedantaintschool179@gmail.com">
                vedantaintschool179@gmail.com
              </a>
              <br />
              <strong>Phone:</strong>{' '}
              <a href="tel:+919416719927">+91 9416719927</a>
            </p>
          </div>

          <a
            href="https://www.google.com/maps/search/?api=1&query=Vedanta+International+School+Kaloda+Khurd+Narwana"
            target="_blank"
            rel="noreferrer"
            className="primary-button"
          >
            Find Our Location
          </a>

        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <strong>VEDANTA INTERNATIONAL SCHOOL</strong>
        <p>Each Vedantian is a Star.</p>
        <small>
          © {new Date().getFullYear()} Vedanta International School.
          All rights reserved.
        </small>
      </footer>

    </div>
  )
}

export default App
