import React, { useState, useEffect } from 'react';
import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

export type Developer = {
  name: string;
  role?: string;
  github?: string;
  facebook?: string;
  program?: string;
  dream_job?: string;
  hobbies?: string;
  skills?: { name: string; level: number }[];
  note?: string;
};

type DevelopersSectionProps = {
  title?: string;
  description?: string;
  developers?: Developer[];
};

const defaultDevelopers: Developer[] = [
  { 
    name: 'Alethea', 
    role: 'Designer & Frontend Developer', 
    github: 'https://github.com/alethea03', 
    facebook: 'https://www.facebook.com/aletheasanchez.9',
    program: 'Information Technology',
    dream_job: 'Web Developer and Designer at a leading tech company.',
    hobbies: 'Singing, crocheting, and exploring new cafes.',
    skills: [
      { name: 'HTML', level: 90 },
      { name: 'CSS', level: 85 },
      { name: 'JavaScript', level: 75 },
      { name: 'React', level: 60 },
      { name: 'Figma', level: 80 },
    ],
  },
  { 
    name: 'Reo', 
    role: 'Lead Backend Developer & API Specialist', 
    github: 'https://github.com/reojohn', 
    facebook: '#',
    program: 'Information Technology',
    dream_job: 'Principal Architect for distributed systems.',
    hobbies: 'Competitive coding, photography, Puzzles, Watching Series, Reading Manga, and historical documentaries.',
    skills: [
      { name: 'PHP/Laravel', level: 90 },
      { name: 'MySQL', level: 85 },
      { name: 'AWS', level: 70 },
      { name: 'Docker', level: 65 },
      { name: 'Python', level: 80 },
      { name: 'JavaScript', level: 75 },
    ],
  },
  { 
    name: 'Kristel Mae', 
    role: 'Database Developer', 
    github: 'https://github.com/ocanakristel', 
    facebook: '#',
    program: 'Information Technology',
    dream_job: 'Tech Lead managing cross-functional teams.',
    hobbies: 'Gaming, reading sci-fi novels, and cooking.',
    skills: [
      { name: 'React', level: 80 },
      { name: 'Laravel', level: 75 },
      { name: 'TypeScript', level: 70 },
      { name: 'Cloud Deployment', level: 60 },
    ],
  },
];

export default function DevelopersSection({
  title = 'Developers & Contributors',
  description = 'Meet the folks who brought Jurassify to life. Want to contribute? Open a PR or reach out!',
  developers = defaultDevelopers,
}: DevelopersSectionProps) {
    
  const [expandedDevId, setExpandedDevId] = useState<number | string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState(false);

  // Make radar chart reactive to theme changes
  useEffect(() => {
    const updateDarkMode = () => {
      setIsDarkMode(document.documentElement.classList.contains('dark'));
    };
    updateDarkMode();

    const observer = new MutationObserver(updateDarkMode);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  return (
    <section className="j-section j-container" id="contributors">
      <div className="mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="j-section-title">{title}</h2>
          <p className="mt-3 text-lg max-w-3xl mx-auto j-muted ">{description}</p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {developers.map((dev, idx) => {
            const devId = dev.github || dev.name; 
            const isExpanded = expandedDevId === devId;

            return (
              <article
                key={`${dev.name}-${idx}`}
                className={`j-panel p-5
                  ${isExpanded 
                    ? 'lg:col-span-3' 
                    : ''
                  }`}
              >
                <div className={`flex ${isExpanded ? 'flex-col sm:flex-row' : 'flex-row'} items-start gap-4`}>
                  <div className="flex-shrink-0">
                    <img 
                      src={
                        dev.name === 'Reo' ? '/reo.png' :
                        dev.name === 'Kristel Mae' ? '/optimized/kristel.webp' :
                        dev.name === 'Alethea' ? '/optimized/alethea.webp' :
                        ''
                      } 
                      alt={dev.name} loading="lazy" decoding="async" 
                      className="w-16 h-16 rounded-xl border-2 border-white shadow-lg object-cover"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between flex-wrap">
                      <h3 className="text-xl font-semibold">{dev.name}</h3>
                      {dev.role && <span className="text-md font-semibold text-[var(--j-accent)] ">{dev.role}</span>}
                    </div>

                    <div className="mt-2 flex flex-wrap items-center gap-3">
                      <span className="text-sm j-muted ">Socials:</span>
                      {dev.github && (
                        <a href={dev.github} target="_blank" rel="noopener noreferrer" className="text-sm j-muted hover:text-green-500 transition-colors">GitHub</a>
                      )}
                      {dev.facebook && dev.facebook !== '#' && (
                        <a href={dev.facebook} target="_blank" rel="noopener noreferrer" className="text-sm j-muted hover:text-blue-500 dark:hover:text-blue-400 transition-colors">Facebook</a>
                      )}
                    </div>

                    {isExpanded && (
                      <div className="mt-6 pt-4 border-t border-[var(--j-border)] grid grid-cols-1 sm:grid-cols-2 gap-4 j-muted ">

                        <div className="space-y-4">
                          <div>
                            <p className="font-semibold text-[var(--j-accent)] ">Program:</p>
                            <p>{dev.program}</p>
                          </div>
                          <div>
                            <p className="font-semibold text-[var(--j-accent)] ">Dream Job/Life:</p>
                            <p>{dev.dream_job}</p>
                          </div>
                          <div>
                            <p className="font-semibold text-[var(--j-accent)] ">Hobbies:</p>
                            <p>{dev.hobbies}</p>
                          </div>
                        </div>

                        <div>
                          {dev.skills && dev.skills.length > 0 && (
                            <div className="h-64 w-full">
                              <Radar 
                                data={{
                                  labels: dev.skills.map(s => s.name),
                                  datasets: [
                                    {
                                      label: `${dev.name} Skill Radar`,
                                      data: dev.skills.map(s => s.level),
                                      backgroundColor: 'rgba(34,197,94,0.2)',
                                      borderColor: 'rgba(34,197,94,1)',
                                      borderWidth: 2,
                                      pointBackgroundColor: 'rgba(34,197,94,1)',
                                    },
                                  ],
                                }}
                                options={{
                                  scales: {
                                    r: {
                                      angleLines: { color: 'rgba(148,163,184,0.2)' },
                                      grid: { color: 'rgba(148,163,184,0.2)' },
                                      suggestedMin: 0,
                                      suggestedMax: 100,
                                      ticks: { display: false, callback: () => '' },
                                      pointLabels: { 
                                        color: isDarkMode ? '#e5e7eb' : '#1f2937',
                                        font: { size: 12 } 
                                      },
                                    },
                                  },
                                  plugins: { legend: { display: false } },
                                  responsive: true,
                                  animation: false,
                                  devicePixelRatio: 1,
                                  maintainAspectRatio: false,
                                }}
                              />
                            </div>
                          )}
                        </div>

                        {dev.skills && dev.skills.length > 0 && (
                          <div className="col-span-full mt-4">
                            <p className="font-semibold text-[var(--j-accent)] mb-2">Skills:</p>
                            <div className="space-y-2">
                              {dev.skills.map((skill, i) => (
                                <div key={i}>
                                  <div className="flex justify-between text-sm">
                                    <span>{skill.name}</span>
                                    <span>{skill.level}%</span>
                                  </div>
                                  <div className="w-full bg-[var(--j-surface)] rounded-full h-2 mt-1">
                                    <div 
                                      className="bg-[var(--j-green)] h-2 rounded-full transition-all duration-500" 
                                      style={{ width: `${skill.level}%` }}
                                    ></div>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}

                        {dev.note && 
                          <p className="col-span-full mt-2 italic border-t border-dashed border-[var(--j-border)] pt-4">"{dev.note}"</p>
                        }
                      </div>
                    )}

                    <button type="button" className="j-btn mt-4" aria-expanded={isExpanded} onClick={()=>setExpandedDevId(isExpanded ? null : devId)}>{isExpanded ? "Show less" : "View contributor"}</button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 text-center text-sm j-muted ">
          <p>
            Want to add yourself? Read the contributing docs and open a PR — we welcome help from the community.
          </p>
        </div>
      </div>
    </section>
  );
}
