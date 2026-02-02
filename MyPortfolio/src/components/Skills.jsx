export default function Skills() {
  const skills = [
    "React", "Node.js", "Express", "MongoDB",
    "JavaScript", "Bootstrap", "Git", "HTML", "CSS", "SQL", "Python" // Added a few more for better grid demonstration
  ];

  return (
    // Changed className to use Bootstrap's py-5 for consistent vertical padding
    // and a custom class for background color to keep it distinct from Hobbies/Hero (if desired)
    <section id="skills" className="py-5 skills-section-bg"> 
      <div className="container">
        {/* Adjusted h2 to match Hobbies' title styling for perfect alignment */}
        <h2 className="fw-bold mb-3">Skills</h2> 

        <div className="skills-grid">
          {skills.map(skill => (
            <div key={skill} className="skill-card">
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}