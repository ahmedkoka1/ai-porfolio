import React from 'react';
import { motion } from 'framer-motion';
import { Code, Cpu, Wrench, Database } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import SkillBar from '../components/SkillBar';
import { skills } from '../data/portfolio';

const Skills: React.FC = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      data: skills.programming,
      color: 'from-violet-500 to-violet-600'
    },
    {
      title: 'ML & AI Frameworks',
      icon: Cpu,
      data: skills.ml,
      color: 'from-indigo-500 to-indigo-600'
    },
    {
      title: 'Deep Learning & NLP',
      icon: Cpu,
      data: skills.ml.filter(s => ['Machine Learning', 'Deep Learning', 'NLP', 'LLMs & Generative AI'].includes(s.name)),
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Backend & APIs',
      icon: Database,
      data: skills.frameworks.filter(f => ['FastAPI', 'Flask'].includes(f.name)),
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Tools & Platforms',
      icon: Wrench,
      data: skills.tools,
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      title: 'Databases',
      icon: Database,
      data: skills.databases,
      color: 'from-teal-500 to-teal-600'
    }
  ];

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
                <Cpu className="w-4 h-4" />
                Technical Skills
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                My Tech Stack &<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
                  Expertise
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                A comprehensive overview of my technical skills and competencies in AI, machine learning, and software development.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Skills Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <AnimatedSection key={category.title} delay={categoryIndex * 0.1}>
                <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 border border-gray-100 hover:shadow-lg transition-shadow">
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`w-10 h-10 rounded-xl bg-gradient-to-r ${category.color} flex items-center justify-center`}>
                      <category.icon className="w-5 h-5 text-white" />
                    </div>
                    <h2 className="text-xl font-bold text-gray-900">{category.title}</h2>
                  </div>
                  <div className="space-y-1">
                    {category.data.map((skill, index) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={index}
                      />
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Additional Skills */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900">Additional Competencies</h2>
              <p className="text-gray-500 mt-2">Essential skills for modern AI development</p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              'Git & GitHub',
              'Docker',
              'Linux',
              'Jupyter',
              'Google Colab',
              'VS Code',
              'Agile/Scrum',
              'REST APIs',
              'JWT Auth',
              'PostgreSQL',
              'MongoDB',
              'Redis',
              'AWS Basics',
              'CI/CD',
              'Testing',
              'Debugging'
            ].map((skill, index) => (
              <AnimatedSection key={skill} delay={index * 0.05}>
                <div className="bg-white rounded-xl p-4 text-center border border-gray-100 hover:border-violet-200 hover:shadow-md transition-all">
                  <span className="text-gray-700 font-medium">{skill}</span>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Summary */}
      <section className="py-20 bg-gradient-to-r from-violet-600 to-indigo-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            <AnimatedSection>
              <div className="text-4xl font-bold mb-2">25+</div>
              <div className="text-violet-200">Technologies</div>
            </AnimatedSection>
            <AnimatedSection delay={0.1}>
              <div className="text-4xl font-bold mb-2">5+</div>
              <div className="text-violet-200">AI/ML Frameworks</div>
            </AnimatedSection>
            <AnimatedSection delay={0.2}>
              <div className="text-4xl font-bold mb-2">4+</div>
              <div className="text-violet-200">Programming Languages</div>
            </AnimatedSection>
            <AnimatedSection delay={0.3}>
              <div className="text-4xl font-bold mb-2">10+</div>
              <div className="text-violet-200">Projects Built</div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Skills;