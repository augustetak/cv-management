import Image from './Image'
import type { CVData } from '../types/DataType'
import '../styles/cv.css'

function Cv (cv: CVData) {
    return (
    <>
    
    <div className="cv-container">
        <header className="header">
            <Image />
            <div className="header-content">
                <h1 className="name">{cv.name}</h1>
                <p className="title">{cv.title}</p>
                <div className="contact-info">
                    <div className="contact-item">
                        <svg className="contact-icon" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                        </svg>
                        <span>{cv?.contact?.email}</span>
                    </div>
                    <div className="contact-item">
                        <svg className="contact-icon" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                        </svg>
                        <span>{cv?.contact?.phone}</span>
                    </div>
                </div>
                <div className="summary">
                    {cv.intro}
                </div>
            </div>
        </header>

        <div className="main-content">
            <div className="sidebar">
                <div className="section">
                    <h2 className="section-title">SKILLS</h2>
                    <div className="skills-grid">
                        {cv.skills.map((skillCategory, index) => (
                            <div className="skill-category" key={index}>
                                <div className="skill-category-title">{skillCategory.category}</div>
                                <div className="skill-tags">
                                    {skillCategory.skills.map((skill, skillIndex) => (
                                        <span className="skill-tag" key={skillIndex}>{skill}</span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="section">
                    <h2 className="section-title">LANGUAGES</h2>
                    <div className="languages">
                        {cv.languages.map((language, index) => (
                            <div className="language" key={index}>
                                <div className="language-name">{language.lang}</div>
                                <div className="language-level">{language.level}</div>
                            </div>
                        ))}
                    </div>
                </div>

                <section className="section">
                    <h2 className="section-title">EDUCATION</h2>
                    {cv.education.map((edu, index) => (
                        <div className="education-item" key={index}>
                            <div className="year">{edu.year}</div>
                            <div className="degree">{edu.degree}</div>
                            <div className="school">{edu.institution}</div>
                        </div>
                    ))}
                </section>
            </div>

            <main className="content">
                <section className="section">
                    <h2 className="section-title">PROFESSIONAL EXPERIENCE</h2>

                    {/* <!-- Davidson/PWC --> */}
                    <div className="experience-item compact-exp">
                        {cv.experiences.map((exp, index) => (
                            <div key={index}>
                                <div className="company-header">
                                    <div className="company-info">
                                        <div className="company-name">{exp.company}</div>
                                        <div className="job-title">{exp.role}</div>
                                    </div>
                                    <div className="period">{exp.period}</div>
                                </div>
                                <div className="context">
                                    {/* <div className="context-title">Context:</div> */}
                                    <p>{exp.context}</p>
                                </div>
                                <div className="actions">
                                    <ul>
                                        {exp.actions.map((action, actionIndex) => (
                                            <li key={actionIndex}>{action}</li>
                                        ))}
                                    </ul>
                                </div>
                                <div className="tech-env">
                                    <div className="tech-env-title">Technical environment:</div>
                                    <div className="tech-tags">
                                        {exp.environment[0]?.split(",")?.map((env, envIndex) => (
                                            <span className="tech-tag" key={envIndex}>{env}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>
            </main>
        </div>
    </div>
    </>
    )
}

export default Cv