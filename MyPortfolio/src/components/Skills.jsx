export default function Skills() {
  const skills = [
    "React", "Node.js", "Express", "MongoDB",
    "JavaScript", "Bootstrap", "Git"
  ];

  return (
    <section className="section light">
      <h2 className="section-title">Skills</h2>

      <div className="skills-grid">
        {skills.map(skill => (
          <div key={skill} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
