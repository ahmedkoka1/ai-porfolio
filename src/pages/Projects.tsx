import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Bot, Eye, Code, Filter } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/portfolio';

const Projects: React.FC = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))];

  const filteredProjects = filter === 'All'
    ? projects
    : projects.filter(p => p.category === filter);

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-violet-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-violet-100 text-violet-700 rounded-full text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4" />
                Portfolio
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Featured Projects &<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
                  Implementations
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                A showcase of my work in AI, machine learning, computer vision, and backend development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex items-center gap-3 mb-6">
              <Sparkles className="w-6 h-6 text-violet-600" />
              <h2 className="text-2xl font-bold text-gray-900">Featured Projects</h2>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {projects.filter(p => p.featured).map((project, index) => (
              <AnimatedSection key={project.id} delay={index * 0.1}>
                <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-8 border border-violet-100 hover:shadow-xl transition-all h-full">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 bg-gradient-to-r from-violet-500 to-indigo-600 text-white`}>
                    <Bot className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <span className="text-sm text-violet-600 font-medium">{project.category}</span>
                  <p className="text-gray-600 mt-3 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2 mt-4">
                    {project.technologies.map((tech) => (
                      <span key={tech} className="px-3 py-1 bg-white text-gray-600 text-sm rounded-lg shadow-sm">
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="mt-6 pt-4 border-t border-violet-100">
                    <span className="text-violet-600 font-medium flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                      </svg>
                      {project.impact}
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* All Projects */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
              <div className="flex items-center gap-3">
                <Code className="w-6 h-6 text-violet-600" />
                <h2 className="text-2xl font-bold text-gray-900">All Projects</h2>
              </div>

              {/* Filter */}
              <div className="flex items-center gap-2 flex-wrap">
                <Filter className="w-4 h-4 text-gray-400" />
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setFilter(category)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      filter === category
                        ? 'bg-violet-600 text-white'
                        : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, index) => (
              <AnimatedSection key={project.id} delay={index * 0.05}>
                <ProjectCard project={project} index={index} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Project Stats */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Total Projects', value: projects.length },
              { label: 'AI/ML Projects', value: projects.filter(p => ['AI/LLM', 'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision'].includes(p.category)).length },
              { label: 'Backend Projects', value: projects.filter(p => p.category === 'Backend').length },
              { label: 'Featured Projects', value: projects.filter(p => p.featured).length },
            ].map((stat, index) => (
              <AnimatedSection key={stat.label} delay={index * 0.1}>
                <div className="text-center p-6 bg-gray-50 rounded-2xl">
                  <div className="text-3xl font-bold text-violet-600 mb-2">{stat.value}</div>
                  <div className="text-gray-500 text-sm">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Projects;