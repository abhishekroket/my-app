function ServicesSection() {
  const services = [
    {
      title: "Brand Strategy",
      desc: "Creating strong identities and positioning for businesses."
    },
    {
      title: "UI/UX Design",
      desc: "Designing intuitive and engaging digital experiences."
    },
    {
      title: "Development",
      desc: "Building fast, responsive and scalable web solutions."
    }
  ];

  return (
    <section className="services">
      <p className="small-title">OUR SERVICES</p>

      <h2>What We Offer</h2>

      <div className="service-cards">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <span>→</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ServicesSection;