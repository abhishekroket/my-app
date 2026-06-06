function Testimonials() {
  const testimonials = [
    {
      name: "John Carter",
      role: "CEO, Startup Inc.",
      text: "Their team transformed our vision into a beautiful and functional product."
    },
    {
      name: "Sarah Smith",
      role: "Marketing Lead",
      text: "Professional, creative, and easy to work with from start to finish."
    },
    {
      name: "David Lee",
      role: "Founder",
      text: "Outstanding design quality and attention to detail."
    }
  ];

  return (
    <section className="testimonials">
      <p className="small-title">TESTIMONIALS</p>

      <h2>What Our Clients Say</h2>

      <div className="testimonial-grid">
        {testimonials.map((item, index) => (
          <div className="testimonial-card" key={index}>
            <p className="testimonial-text">"{item.text}"</p>

            <div className="testimonial-user">
              <div className="avatar"></div>

              <div>
                <h4>{item.name}</h4>
                <span>{item.role}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;