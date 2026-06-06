function AboutSection() {
  return (
    <section className="about">
      <div className="about-image">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
          alt="team"
        />
      </div>

      <div className="about-content">
        <p className="small-title">ABOUT US</p>

        <h2>
          We are helping businesses
          <br />
          to grow and stand out
        </h2>

        <p>
          We combine strategy, design, and technology to build meaningful
          experiences for brands and startups.
        </p>

        <button>Learn More</button>
      </div>
    </section>
  );
}

export default AboutSection;