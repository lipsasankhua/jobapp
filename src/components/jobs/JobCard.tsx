import React from 'react';
import { Link } from 'react-router-dom';
import { Job } from '../../types';
import { BuildingOfficeIcon, MapPinIcon } from '../icons';

interface JobCardProps {
  job: Job;
}

const JobCard: React.FC<JobCardProps> = ({ job }) => {
  const getExperienceColor = (exp?: string) => {
    switch (exp?.toLowerCase()) {
      case 'senior': return 'bg-purple-100 text-purple-800';
      case 'mid-level': return 'bg-blue-100 text-blue-800';
      case 'junior': return 'bg-green-100 text-green-800';
      case 'lead': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type?: string) => {
    switch (type?.toLowerCase()) {
      case 'remote': return 'bg-indigo-100 text-indigo-800';
      case 'full-time': return 'bg-emerald-100 text-emerald-800';
      case 'contract': return 'bg-amber-100 text-amber-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer overflow-hidden group hover:border-indigo-200">
      <div className="p-6">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-indigo-600 transition-colors duration-200">
              {job.title}
            </h3>
            <p className="text-lg text-gray-600 mt-1">{job.company}</p>
          </div>
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            {job.company.substring(0, 2)}
          </div>
        </div>

        {/* Badges */}
        <div className="flex flex-wrap gap-2 mb-4">
          {job.experience && (
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getExperienceColor(job.experience)}`}>
              {job.experience}
            </span>
          )}
          {job.type && (
            <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getTypeColor(job.type)}`}>
              {job.type}
            </span>
          )}
          {job.location === "Remote" && (
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-indigo-100 text-indigo-800">
              🌎 Remote
            </span>
          )}
        </div>

        {/* Details */}
        <div className="space-y-2 text-sm text-gray-600 mb-4">
          <div className="flex items-center">
            <BuildingOfficeIcon className="w-4 h-4 mr-2 text-gray-400" />
            <span className="font-medium">Industry: Tech</span>
          </div>
          <div className="flex items-center">
            <MapPinIcon className="w-4 h-4 mr-2 text-gray-400" />
            <span>{job.location}</span>
          </div>
          {job.salary && (
            <div className="flex items-center text-green-600 font-semibold">
              💰 {job.salary}
            </div>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-700 text-sm leading-relaxed line-clamp-3 mb-4">
          {job.description}
        </p>

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-500">
            Posted {job.posted || 'recently'}
          </span>
          <Link 
            to={`/jobs/${job._id}`} 
            className="inline-flex items-center font-semibold text-indigo-600 hover:text-indigo-500 group-hover:translate-x-1 transition-all duration-200"
          >
            View Details
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default JobCard;