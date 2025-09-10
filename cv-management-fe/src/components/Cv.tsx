import Image from './Image'

function Cv () {
    return (
    <>
    
    <div className="cv-container">
        <header className="header">
            <Image />
            <div className="header-content">
                <h1 className="name">AUGUSTIN TANKAM</h1>
                <p className="title">Computer Engineer / Fullstack Developer • Java / SpringBoot / Angular / ReactJS</p>
                <div className="contact-info">
                    <div className="contact-item">
                        <svg className="contact-icon" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z"/>
                            <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z"/>
                        </svg>
                        <span>augustin.tankam@gmail.com</span>
                    </div>
                    <div className="contact-item">
                        <svg className="contact-icon" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z"/>
                        </svg>
                        <span>+352 661 449 496</span>
                    </div>
                </div>
                <div className="summary">
                    Fullstack developer with 10 years of experience, specialized in Java/Spring Boot and React, having worked on banking, insurance and cloud projects
                </div>
            </div>
        </header>

        <div className="main-content">
            <aside className="sidebar">
                <section className="section">
                    <h2 className="section-title">SKILLS</h2>
                    <div className="skills-grid">
                        <div className="skill-category">
                            <div className="skill-category-title">Languages / Frameworks</div>
                            <div className="skill-tags">                                
                                <span className="skill-tag">Java 8+</span>
                                <span className="skill-tag">Spring</span>
                                <span className="skill-tag">SpringBoot</span>
                                <span className="skill-tag">JEE</span>
                                <span className="skill-tag">React</span>
                                <span className="skill-tag">Angular</span>
                                <span className="skill-tag">TypeScript</span>
                                <span className="skill-tag">JavaScript</span>
                                <span className="skill-tag">JSF</span>
                                <span className="skill-tag">.NET</span>
                            </div>
                        </div>
                        <div className="skill-category">
                            <div className="skill-category-title">Databases</div>
                            <div className="skill-tags">
                                <span className="skill-tag">PostgreSQL</span>
                                <span className="skill-tag">MySQL</span>
                                <span className="skill-tag">Oracle</span>
                                <span className="skill-tag">MongoDB</span>
                                <span className="skill-tag">CouchBase</span>
                                <span className="skill-tag">SQL Server</span>
                                <span className="skill-tag">MariaDB</span>
                            </div>
                        </div>
                        <div className="skill-category">
                            <div className="skill-category-title">DevOps & Cloud</div>
                            <div className="skill-tags">
                                <span className="skill-tag">Docker</span>
                                <span className="skill-tag">Kubernetes</span>
                                <span className="skill-tag">Jenkins</span>
                                <span className="skill-tag">Azure</span>
                                <span className="skill-tag">OpenShift</span>
                                <span className="skill-tag">Maven</span>
                                <span className="skill-tag">Git</span>
                            </div>
                        </div>
                        <div className="skill-category">
                            <div className="skill-category-title">Servers & Tools</div>
                            <div className="skill-tags">
                                <span className="skill-tag">Tomcat</span>
                                <span className="skill-tag">WebSphere</span>
                                <span className="skill-tag">JBoss</span>
                                <span className="skill-tag">Nginx</span>
                                <span className="skill-tag">Eclipse</span>
                                <span className="skill-tag">IntelliJ</span>
                            </div>
                        </div>
                        <div className="skill-category">
                            <div className="skill-category-title">Methodologies</div>
                            <div className="skill-tags">
                                <span className="skill-tag">Scrum</span>
                                <span className="skill-tag">TDD</span>
                                <span className="skill-tag">Agile</span>
                                <span className="skill-tag">Microservices</span>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="section">
                    <h2 className="section-title">LANGUAGES</h2>
                    <div className="languages">
                        <div className="language">
                            <div className="language-name">French</div>
                            <div className="language-level">Native</div>
                        </div>
                        <div className="language">
                            <div className="language-name">English</div>
                            <div className="language-level">Fluent</div>
                        </div>
                        <div className="language">
                            <div className="language-name">Italian</div>
                            <div className="language-level">Fluent</div>
                        </div>
                    </div>
                </section>

                <section className="section">
                    <h2 className="section-title">EDUCATION</h2>
                    <div className="education-item">
                        <div className="year">2015</div>
                        <div className="degree">IT Engineer - Information Systems</div>
                        <div className="school">University of Bergamo, Italy</div>
                    </div>
                    <div className="education-item">
                        <div className="year">2010</div>
                        <div className="degree">Bachelor's in Computer Science & Telecommunications</div>
                        <div className="school">University of Milan</div>
                    </div>
                    <div className="education-item">
                        <div className="year">2005</div>
                        <div className="degree">High School Diploma</div>
                        <div className="school">École Normale Supérieure</div>
                    </div>
                </section>
            </aside>

            <main className="content">
                <section className="section">
                    <h2 className="section-title">PROFESSIONAL EXPERIENCE</h2>

                    {/* <!-- Davidson/PWC --> */}
                    <div className="experience-item">
                        <div className="company-header">
                            <div className="company-info">
                                <div className="company-name">PWC LUXEMBOURG</div>
                                <div className="job-title">Full Stack Developer (Java / React)</div>
                            </div>
                            <div className="period">Mar 2023 - Present</div>
                        </div>
                        <div className="context">
                            <div className="context-title">Context:</div>
                            <p>Davidson consultant at PWC Luxembourg. Design, development and maintenance of internal HR management applications for the HR team.</p>
                        </div>
                        <div className="actions">
                            <ul>
                                <li>Requirements analysis and technical specifications</li>
                                <li>Full stack development and unit testing</li>
                                <li>Deployment to multiple environments (DEV, UAT, PROD)</li>
                                <li>Using MS SQL Server, Nexus and Helm Charts</li>
                                <li>Continuous maintenance and support</li>
                            </ul>
                        </div>
                        <div className="tech-env">
                            <div className="tech-env-title">Technical environment:</div>
                            <div className="tech-tags">
                                <span className="tech-tag">Spring Boot</span>
                                <span className="tech-tag">Spring Security</span>
                                <span className="tech-tag">Spring Cloud</span>
                                <span className="tech-tag">React</span>
                                <span className="tech-tag">Redux</span>
                                <span className="tech-tag">Material UI</span>
                                <span className="tech-tag">Keycloak</span>
                                <span className="tech-tag">OAuth2</span>
                                <span className="tech-tag">Agile</span>
                                <span className="tech-tag">Docker</span>
                                <span className="tech-tag">Kubernetes</span>
                                <span className="tech-tag">Azure DevOps</span>
                                <span className="tech-tag">Terraform</span>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Davidson Consultant --> */}
                    <div className="experience-item compact-exp">
                        <div className="company-header">
                            <div className="company-info">
                                <div className="company-name">DAVIDSON LUXEMBOURG</div>
                                <div className="job-title">Davidson Consultant</div>
                            </div>
                            <div className="period">Feb 2022 - Present</div>
                        </div>
                        <div className="context">
                            <div className="context-title">Context:</div>
                            <p>Fullstack Developer working on missions for Davidson Luxembourg. Quality and solution-oriented, with strong team spirit.</p>
                        </div>
                    </div>

                    {/* <!-- BIL --> */}
                    <div className="experience-item">
                        <div className="company-header">
                            <div className="company-info">
                                <div className="company-name">BIL BANQUE INTERNATIONALE LUXEMBOURG</div>
                                <div className="job-title">Full Stack Developer</div>
                            </div>
                            <div className="period">Feb 2022 - Mar 2023</div>
                        </div>
                        <div className="context">
                            <div className="context-title">Mission: ML-FRAUD</div>
                            <p>Anti-money laundering project enabling the bank to fight against fraud, money laundering and terrorism financing.</p>
                        </div>
                        <div className="actions">
                            <ul>
                                <li>Analysis of MX payments from Transact banking system</li>
                                <li>Data transformation to communicate with CFRM anti-fraud application via REST API</li>
                                <li>Communication with Safewatch anti-money laundering application via MQ</li>
                                <li>Participation in agile ceremonies (daily, refinement, sprint planning, etc.)</li>
                                <li>Design and writing user stories with the Product Owner</li>
                                <li>Development of unit, integration and non-regression tests</li>
                            </ul>
                        </div>
                        <div className="tech-env">
                            <div className="tech-env-title">Technical environment:</div>
                            <div className="tech-tags">
                                <span className="tech-tag">Java 11</span>
                                <span className="tech-tag">Oracle</span>
                                <span className="tech-tag">OpenShift</span>
                                <span className="tech-tag">Maven</span>
                                <span className="tech-tag">XLrelease</span>
                                <span className="tech-tag">JMS</span>
                                <span className="tech-tag">IBM WebSphere</span>
                                <span className="tech-tag">Jenkins</span>
                                <span className="tech-tag">Spring</span>
                                <span className="tech-tag">Agile</span>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Sky Italy --> */}
                    <div className="experience-item">
                        <div className="company-header">
                            <div className="company-info">
                                <div className="company-name">SKY ITALIA SPA MILAN</div>
                                <div className="job-title">Full-Stack Engineer</div>
                            </div>
                            <div className="period">Mar 2017 - Jan 2022</div>
                        </div>
                        <div className="context">
                            <div className="context-title">Mission: OTT audio and video stream management</div>
                            <p>Design and implementation of audio and video stream management applications for Sky's OTT department. Personnel management, products, event scheduling and client set-top box configuration.</p>
                        </div>
                        <div className="actions">
                            <ul>
                                <li>Command Scheduler for event retrieval via SOAP and REST</li>
                                <li>Executor for command transfer to encoder via API</li>
                                <li>TelcoCheck for client set-top box configuration</li>
                                <li>DMC module responsible for Encoding/Transcoding/Upload</li>
                                <li>PDF, Word and Excel report generation</li>
                                <li>Estimation and development of various evolution requests</li>
                                <li>Creation of scripts enabling automatic application startup in case of errors on different servers</li>
                                <li>Development of an application for database management during releases</li>
                                <li>Building and implementation of ELK stack to collect and filter logs with Logstash and store with Elasticsearch</li>
                                <li>Migration of PrimeFaces-based applications to Angular 8. Backend API to centralize data and Angular Frontend to expose data</li>
                                <li>Production deployment management of different products</li>
                                <li>On-call and production support</li>
                            </ul>
                        </div>
                        <div className="tech-env">
                            <div className="tech-env-title">Technical environment:</div>
                            <div className="tech-tags">
                                <span className="tech-tag">Java 8</span>
                                <span className="tech-tag">TypeScript</span>
                                <span className="tech-tag">Spring Boot</span>
                                <span className="tech-tag">Angular 8+</span>
                                <span className="tech-tag">Liquibase</span>
                                <span className="tech-tag">Hibernate</span>
                                <span className="tech-tag">MySQL</span>
                                <span className="tech-tag">Oracle</span>
                                <span className="tech-tag">MariaDB</span>
                                <span className="tech-tag">Spring Security</span>
                                <span className="tech-tag">Elasticsearch</span>                        
                                <span className="tech-tag">Logstash</span>
                                <span className="tech-tag">Kibana</span>
                                <span className="tech-tag">ActiveMQ</span>
                                <span className="tech-tag">Docker</span>
                                <span className="tech-tag">Linux</span>
                                <span className="tech-tag">Shell Scripts</span>
                                <span className="tech-tag">Linux Services</span>
                            </div>
                        </div>
                    </div>

                    {/* <!-- UniCredit - Credit Revolution --> */}
                    <div className="experience-item">
                        <div className="company-header">
                            <div className="company-info">
                                <div className="company-name">UNICREDIT - UBIS MILAN</div>
                                <div className="job-title">Java Developer</div>
                            </div>
                            <div className="period">Nov 2015 - Feb 2017</div>
                        </div>
                        <div className="context">
                            <div className="context-title">Mission: Credit Revolution</div>
                            <p>Risk management project for overdrafts and personal and SME credit cards in an Italian bank.</p>
                        </div>
                        <div className="actions">
                            <ul>
                                <li>Business logic implementation according to integration guidelines</li>
                                <li>Client requirements gathering, feasibility analysis, development and deployment</li>
                                <li>Estimation and costing of various evolution requests</li>
                                <li>Design and writing of technical specifications</li>
                                <li>Code review and mentoring of newcomers</li>
                                <li>Creation of SOAP webservices for communication in distributed architecture</li>
                            </ul>
                        </div>
                        <div className="tech-env">
                            <div className="tech-env-title">Technical environment:</div>
                            <div className="tech-tags">
                                <span className="tech-tag">Java EE</span>
                                <span className="tech-tag">Hibernate</span>
                                <span className="tech-tag">Spring MVC</span>
                                <span className="tech-tag">Spring Boot</span>
                                <span className="tech-tag">Spring Security</span>
                                <span className="tech-tag">Oracle</span>
                                <span className="tech-tag">JAX-WS</span>
                                <span className="tech-tag">SOAP</span>
                                <span className="tech-tag">JSF</span>
                            </div>
                        </div>
                    </div>

                    
                    <div className="experience-item compact-exp">
                        <div className="company-header">
                            <div className="company-info">
                                <div className="company-name">UNICREDIT - UBIS MILAN</div>
                                <div className="job-title">Java Developer</div>
                            </div>
                            <div className="period">Jan 2015 - Oct 2015</div>
                        </div>
                        <div className="context">
                            <div className="context-title">Mission: Application server migration</div>
                            <p>Migration of application server from WebSphere to JBOSS for all bank applications.</p>
                        </div>
                        <div className="actions">
                            <ul>
                                <li>Java upgrade from version 4 to 8</li>
                                <li>Analysis of existing application server and databases</li>
                                <li>JBOSS configuration and testing</li>
                            </ul>
                        </div>
                        <div className="tech-env">
                            <div className="tech-env-title">Technical environment:</div>
                            <div className="tech-tags">
                                <span className="tech-tag">JEE</span>
                                <span className="tech-tag">Linux</span>
                                <span className="tech-tag">JSF</span>
                                <span className="tech-tag">JNDI</span>
                                <span className="tech-tag">JBOSS</span>
                            </div>
                        </div>
                    </div>

                    {/* <!-- SyncLab --> */}
                    <div className="experience-item">
                        <div className="company-header">
                            <div className="company-info">
                                <div className="company-name">SYNCLAB MILAN</div>
                                <div className="job-title">Java Developer</div>
                            </div>
                            <div className="period">Aug 2014 - Jan 2015</div>
                        </div>
                        <div className="context">
                            <div className="context-title">Mission: GeFoca management platform</div>
                            <p>Design and implementation of an employee and supplier management platform. The GeFoca platform aims to manage personnel, client missions and suppliers.</p>
                        </div>
                        <div className="actions">
                            <ul>
                                <li>Personnel and working hours management</li>
                                <li>Payroll and client management</li>
                                <li>PDF, Word and Excel report generation</li>
                                <li>Email system</li>
                                <li>Backend and Frontend development</li>
                            </ul>
                        </div>
                        <div className="tech-env">
                            <div className="tech-env-title">Technical environment:</div>
                            <div className="tech-tags">
                                <span className="tech-tag">Java 7</span>
                                <span className="tech-tag">Hibernate</span>
                                <span className="tech-tag">JPA 2</span>
                                <span className="tech-tag">Oracle</span>
                                <span className="tech-tag">Git</span>
                            </div>
                        </div>
                    </div>

                    {/* <!-- Mondadori --> */}
                    <div className="experience-item">
                        <div className="company-header">
                            <div className="company-info">
                                <div className="company-name">MONDADORI SPA MILAN</div>
                                <div className="job-title">.Net and Java Developer</div>
                            </div>
                            <div className="period">Sep 2009 - Jun 2013</div>
                        </div>
                        <div className="context">
                            <div className="context-title">Mission: Data flow management</div>
                            <p>Design and implementation of data flow management applications for Mondadori suppliers. Backend development only.</p>
                        </div>
                        <div className="actions">
                            <ul>
                                <li>Client needs gathering, feasibility analysis, development, testing and production</li>
                                <li>Automation of customer order management processes</li>
                                <li>Analysis and parsing of customer orders</li>
                            </ul>
                        </div>
                        <div className="tech-env">
                            <div className="tech-env-title">Technical environment:</div>
                            <div className="tech-tags">
                                <span className="tech-tag">Visual Studio</span>
                                <span className="tech-tag">FTP</span>
                                <span className="tech-tag">VBA</span>
                                <span className="tech-tag">SOAP Webservices</span>
                                <span className="tech-tag">Java 5</span>
                                <span className="tech-tag">Eclipse</span>
                            </div>
                        </div>
                    </div>

                </section>
            </main>
        </div>
    </div>
    </>
    )
}

export default Cv