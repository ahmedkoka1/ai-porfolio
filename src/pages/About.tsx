import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Target, Lightbulb, BookOpen } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { personalInfo, education, skills, hobbies } from '../data/portfolio';

const About: React.FC = () => {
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
                <BookOpen className="w-4 h-4" />
                About Me
              </span>
              <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                Building Intelligent Systems,<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-600 to-indigo-600">
                  Solving Real Problems
                </span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                {personalInfo.summary}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-violet-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">My Background</h2>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  I'm currently pursuing a <strong>Bachelor's degree in Computer Science</strong> from the Faculty of Electronic Engineering at Menoufia University, with an expected graduation in 2026.
                </p>
                <p className="text-gray-600 leading-relaxed mb-4">
                  My journey in AI began with a fascination for how machines can learn from data. This curiosity led me to dive deep into machine learning, deep learning, and computer vision.
                </p>
                <p className="text-gray-600 leading-relaxed">
                  I've gained hands-on experience through multiple internships at prestigious institutions like NTI, ITI, and Creativa Hub, where I've worked on real-world projects involving NLP, computer vision, and backend development.
                </p>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="bg-gradient-to-br from-violet-50 to-indigo-50 rounded-2xl p-8 h-full">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-violet-100 rounded-xl flex items-center justify-center">
                    <Lightbulb className="w-5 h-5 text-violet-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">What I Do</h2>
                </div>
                <p className="text-gray-600 leading-relaxed mb-4">
                  I specialize in developing AI-powered solutions that solve complex problems. My expertise spans across:
                </p>
                <ul className="space-y-3">
                  {[
                    'Building machine learning models for prediction and classification',
                    'Developing computer vision systems for real-time detection',
                    'Creating NLP solutions for text analysis and understanding',
                    'Designing and implementing RESTful APIs and backend services',
                    'Working with LLMs and building RAG systems for intelligent applications'
                  ].map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-gray-600">
                      <span className="w-2 h-2 bg-violet-500 rounded-full mt-2 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Education & Goals */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <AnimatedSection>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-violet-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Education</h2>
                </div>
                <div className="space-y-6">
                  <div className="border-l-2 border-violet-200 pl-6">
                    <span className="text-sm text-violet-600 font-medium">{education.period}</span>
                    <h3 className="text-lg font-semibold text-gray-900 mt-1">{education.degree}</h3>
                    <p className="text-gray-600">{education.institution}</p>
                    <p className="text-sm text-gray-500 mt-2">{education.location}</p>
                  </div>
                </div>
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <h4 className="font-medium text-gray-900 mb-3">Relevant Coursework</h4>
                  <div className="flex flex-wrap gap-2">
                    {education.coursework.map((course) => (
                      <span key={course} className="px-3 py-1 bg-gray-100 text-gray-600 text-sm rounded-lg">
                        {course}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.1}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 bg-violet-100 rounded-xl flex items-center justify-center">
                    <Target className="w-6 h-6 text-violet-600" />
                  </div>
                  <h2 className="text-2xl font-bold text-gray-900">Career Goals</h2>
                </div>
                <p className="text-gray-600 leading-relaxed mb-6">
                  I'm looking for opportunities where I can apply my AI and ML skills to build impactful solutions. My career objectives include:
                </p>
                <div className="space-y-4">
                  {[
                    'Securing an AI Engineer or ML Developer role at a forward-thinking company',
                    'Contributing to innovative projects that push the boundaries of AI technology',
                    'Continuously learning and staying updated with the latest advancements in the field',
                    'Building scalable and production-ready AI systems'
                  ].map((goal, index) => (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-violet-100 rounded-full flex items-center justify-center flex-shrink-0">
                        <span className="text-violet-600 text-sm font-bold">{index + 1}</span>
                      </div>
                      <p className="text-gray-600">{goal}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-8 pt-6 border-t border-gray-100">
                  <h4 className="font-medium text-gray-900 mb-3">Interests & Hobbies</h4>
                  <div className="flex flex-wrap gap-2">
                    {hobbies.map((hobby) => (
                      <span key={hobby} className="px-3 py-1 bg-violet-50 text-violet-600 text-sm rounded-lg">
                        {hobby}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;