import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, CheckCircle } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { experience } from '../data/portfolio';

const Experience: React.FC = () => {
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
                <Briefcase className="w-4 h-4" />
                Professional Experience
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                My Journey &<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
                  Internships
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Hands-on experience gained through internships at leading institutions in Egypt.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 w-1 h-full bg-gradient-to-b from-violet-200 to-indigo-200" />

            {/* Experience Cards */}
            <div className="space-y-12">
              {experience.map((exp, index) => (
                <AnimatedSection key={exp.id} delay={index * 0.1}>
                  <div className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? 'md:flex-row-reverse' : ''
                  }`}>
                    {/* Timeline Dot */}
                    <div className="absolute left-0 md:left-1/2 transform -translate-x-1/2 w-4 h-4 bg-violet-500 rounded-full border-4 border-white shadow-lg z-10" />

                    {/* Content */}
                    <div className={`md:w-1/2 ${index % 2 === 0 ? 'md:pl-12' : 'md:pr-12'}`}>
                      <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 hover:shadow-lg transition-shadow">
                        <div className="flex items-center gap-2 text-violet-600 mb-2">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm font-medium">{exp.period}</span>
                        </div>
                        <h3 className="text-xl font-bold text-gray-900 mb-1">{exp.title}</h3>
                        <p className="text-violet-600 font-medium mb-2">{exp.company}</p>
                        <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                          <MapPin className="w-4 h-4" />
                          {exp.location}
                        </div>

                        <div className="space-y-3">
                          {exp.responsibilities.map((resp, idx) => (
                            <div key={idx} className="flex items-start gap-3">
                              <CheckCircle className="w-4 h-4 text-violet-500 mt-1 flex-shrink-0" />
                              <span className="text-gray-600 text-sm">{resp}</span>
                            </div>
                          ))}
                        </div>

                        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
                          {exp.technologies.map((tech) => (
                            <span key={tech} className="px-3 py-1 bg-violet-50 text-violet-600 text-xs rounded-lg">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Summary Stats */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Total Internships', value: experience.length },
              { label: 'Companies', value: new Set(experience.map(e => e.company)).size },
              { label: 'Skills Applied', value: '25+' },
              { label: 'Projects Delivered', value: '10+' },
            ].map((stat, index) => (
              <AnimatedSection key={stat.label} delay={index * 0.1}>
                <div className="text-center p-6 bg-white rounded-2xl shadow-sm">
                  <div className="text-3xl font-bold text-violet-600 mb-2">{stat.value}</div>
                  <div className="text-gray-500 text-sm">{stat.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Key Achievements */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-white mb-4">Key Achievements</h2>
              <p className="text-violet-200">Highlights from my internship experiences</p>
            </div>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: '95% Accuracy',
                description: 'Achieved with spam email classifier using NLP techniques'
              },
              {
                title: '99% Accuracy',
                description: 'MNIST handwritten digit recognition with CNN model'
              },
              {
                title: '98% Score',
                description: 'In Deep Learning & Machine Learning certification at HAAWWI'
              },
            ].map((achievement, index) => (
              <AnimatedSection key={achievement.title} delay={index * 0.1}>
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center">
                  <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🏆</span>
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">{achievement.title}</h3>
                  <p className="text-violet-200">{achievement.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Experience;