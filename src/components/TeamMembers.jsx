function TeamMembers() {
  const members = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
    "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=200",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
    "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200",
    "https://images.unsplash.com/photo-1504593811423-6dd665756598?w=200",
  ];

  return (
    <section className="team-section">
      <div className="team-images">
        {members.map((img, index) => (
          <img key={index} src={img} alt="team member" />
        ))}
      </div>
    </section>
  );
}

export default TeamMembers;