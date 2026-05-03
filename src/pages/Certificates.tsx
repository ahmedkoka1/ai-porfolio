import React from 'react';
import { motion } from 'framer-motion';
import { Award, Calendar, ExternalLink } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { certificates } from '../data/portfolio';

const Certificates: React.FC = () => {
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
                <Award className="w-4 h-4" />
                Certifications
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Professional<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
                  Certifications
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Continuous learning and skill development through professional certifications and training programs.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Certificates Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {certificates.map((cert, index) => (
              <AnimatedSection key={cert.id} delay={index * 0.1}>
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 border border-gray-100 hover:shadow-xl transition-all group">
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-14 h-14 bg-gradient-to-r from-violet-500 to-indigo-600 rounded-xl flex items-center justify-center">
                      <Award className="w-7 h-7 text-white" />
                    </div>
                    {cert.score && cert.score !== 'Certificate' && (
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-sm font-medium rounded-full">
                        {cert.score}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-violet-600 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-violet-600 font-medium mb-2">{cert.issuer}</p>

                  <div className="flex items-center gap-2 text-gray-500 text-sm mb-4">
                    <Calendar className="w-4 h-4" />
                    {cert.period}
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {cert.description}
                  </p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications by Issuer */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-2xl font-bold text-gray-900">Certifications by Organization</h2>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'ITI', count: certificates.filter(c => c.issuer.includes('ITI')).length },
              { name: 'NTI', count: certificates.filter(c => c.issuer.includes('NTI')).length },
              { name: 'NVIDIA DLI', count: certificates.filter(c => c.issuer.includes('NVIDIA')).length },
              { name: 'HAAWWI', count: certificates.filter(c => c.issuer.includes('HAAWWI')).length },
            ].map((org, index) => (
              <AnimatedSection key={org.name} delay={index * 0.1}>
                <div className="bg-white rounded-2xl p-6 text-center shadow-sm border border-gray-100">
                  <div className="text-3xl font-bold text-violet-600 mb-2">{org.count}</div>
                  <div className="text-gray-600 font-medium">{org.name}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Total Hours */}
      <section className="py-16 bg-gradient-to-r from-violet-600 to-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center text-white">
            <AnimatedSection>
              <div className="text-4xl font-bold mb-2">500+</div>
              <div className="text-violet-200">Training Hours</div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="text-4xl font-bold mb-2">{certificates.length}</div>
              <div className="text-violet-200">Certifications</div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="text-4xl font-bold mb-2">4</div>
              <div className="text-violet-200">Institutions</div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Certificates;