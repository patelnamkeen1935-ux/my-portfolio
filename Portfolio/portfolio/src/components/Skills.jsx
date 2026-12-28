
import { useEffect, useRef, useState } from "react";

const portfolioSkills = [
  { name: "Python", level: 85 },
  { name: "JavaScript", level: 60 },
  { name: "HTML5", level: 90 },
  { name: "CSS3", level: 90 },
  { name: "React", level: 75 },
  { name: "Django", level: 70 },
];

function PortfolioSkills() {
  const sectionRef = useRef(null);
  const [animate, setAnimate] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;

    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimate(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      className="skills-section"
      ref={sectionRef}
      id="skills"
    >
     
      <p className="skills-description">
        Technologies and tools I use to build applications
        and improve my development skills.
      </p>

      <div className="skills-grid">
        {portfolioSkills.map((skill) => (
          <div className="skill-item" key={skill.name}>
            <div className="skill-heading">
              <span>{skill.name}</span>
              <span className="skill-percentage">
                {skill.level}%
              </span>
            </div>

            <div
              className="skill-track"
              role="progressbar"
              aria-label={skill.name}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={skill.level}
            >
              <div
                className={`skill-progress ${
                  animate ? "animate" : ""
                }`}
                style={{
                  "--skill-level": `${skill.level}%`,
                  transitionDelay: animate ? "150ms" : "0ms",
                }}
              >
                <span className="skill-dot" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default PortfolioSkills;
