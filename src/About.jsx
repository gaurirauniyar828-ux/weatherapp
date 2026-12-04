function About() {
  const features = [
    { icon: "🌍", title: "Cities of Nepal", text: "Check live weather in Kathmandu, Pokhara, Manang, Jumla and Bhaktapur." },
    { icon: "🌡️", title: "Full details", text: "See temperature, humidity, wind, pressure and visibility at a glance." },
    { icon: "🌅", title: "Sunrise & sunset", text: "Know exactly when the day starts and ends in each city." },
    { icon: "🔄", title: "°C or °F", text: "Switch units with one tap. Your choice is saved for next time." },
    { icon: "🌙", title: "Light & dark", text: "Pick the theme that is easiest on your eyes. It is saved too." },
    { icon: "📱", title: "Works on any screen", text: "The layout adjusts for phones, tablets and laptops." },
  ];

  return (
    <section className="about">
      <div className="about-hero">
        <span className="about-emoji">⛅</span>
        <h2>About Weatherly</h2>
        <p>
          Weatherly is a simple weather app that shows you the current weather
          in popular cities across Nepal, with no clutter and no sign-up.
        </p>
      </div>

      <div className="about-grid">
        {features.map((feature) => (
          <article className="card about-card" key={feature.title}>
            <span className="about-icon">{feature.icon}</span>
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </article>
        ))}
      </div>

    </section>
  );
}

export default About;