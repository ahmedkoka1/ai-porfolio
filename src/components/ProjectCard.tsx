import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bot, Eye, Code, Sparkles } from 'lucide-react';
import { projects } from '../data/portfolio';

interface ProjectCardProps {
  project: typeof projects[0];
  index: number;
}

const iconMap: Record<string, React.ReactNode> = {
  bot: <Bot className="w-6 h-6" />,
  car: <Sparkles className="w-6 h-6" />,
  scan: <Eye className="w-6 h-6" />,
  parking: <Code className="w-6 h-6" />,
  mail: <Bot className="w-6 h-6" />,
  home: <Code className="w-6 h-6" />,
  film: <Sparkles className="w-6 h-6" />,
  book: <Code className="w-6 h-6" />,
  shopping: <Code className="w-6 h-6" />,
  edit: <Eye className="w-6 h-6" />,
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  return (
    <div
      className={`group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 ${
        project.featured ? 'ring-2 ring-violet-500 ring-opacity-50' : ''
      }`}
    >
      {project.featured && (
        <div className="absolute -top-2 -right-2 bg-gradient-to-r from-violet-500 to-indigo-600 text-white text-xs font-bold px-3 py-1 rounded-full">
          Featured
        </div>
      )}

      <div className="flex items-center gap-4 mb-4">
        <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
          project.featured
            ? 'bg-gradient-to-br from-violet-500 to-indigo-600 text-white'
            : 'bg-gray-100 text-gray-600 group-hover:bg-violet-50 group-hover:text-violet-600 transition-colors'
        }`}>
          {iconMap[project.icon] || <Code className="w-6 h-6" />}
        </div>
        <div>
          <h3 className="font-semibold text-gray-900 group-hover:text-violet-600 transition-colors">
            {project.title}
          </h3>
          <span className="text-xs text-gray-500">{project.category}</span>
        </div>
      </div>

      <p className="text-gray-600 text-sm leading-relaxed mb-4">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-4">
        {project.technologies.slice(0, 4).map((tech) => (
          <span
            key={tech}
            className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded-md"
          >
            {tech}
          </span>
        ))}
        {project.technologies.length > 4 && (
          <span className="px-2 py-1 bg-gray-100 text-gray-500 text-xs rounded-md">
            +{project.technologies.length - 4}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-sm text-violet-600 font-medium flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
          {project.impact}
        </span>
      </div>
    </div>
  );
};

export default ProjectCard;