import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
import Notification from '../components/ui/Notification';
import { CandidateProfile, JobApplication, WorkExperience, Education } from '../types';

const CandidateDashboard: React.FC = () => {
  const { user, updateProfile } = useAuth();
  const [activeTab, setActiveTab] = useState<'profile' | 'applications' | 'resume'>('profile');
  const [message, setMessage] = useState('');
  const [applications, setApplications] = useState<JobApplication[]>([]);
  
  const [profile, setProfile] = useState<CandidateProfile>({
    skills: [],
    experience: [],
    education: [],
    bio: '',
    location: '',
    phone: '',
    resumeUrl: ''
  });

  const [newSkill, setNewSkill] = useState('');
  
  // Fix: Use Omit to remove 'id' and make endDate explicitly string for the form
  const [experienceForm, setExperienceForm] = useState<Omit<WorkExperience, 'id'> & { endDate: string }>({
    company: '',
    position: '',
    startDate: '',
    endDate: '', // Now explicitly string
    current: false,
    description: ''
  });
  
  const [educationForm, setEducationForm] = useState<Education>({
    id: '',
    institution: '',
    degree: '',
    field: '',
    startDate: '',
    endDate: '',
    current: false
  });

  // Load profile and applications
  useEffect(() => {
    if (user?.profile) {
      setProfile(user.profile);
    }
    
    // Load applications from localStorage
    const savedApplications = localStorage.getItem('jobApplications');
    if (savedApplications) {
      setApplications(JSON.parse(savedApplications));
    }
  }, [user]);

  // Save applications to localStorage
  useEffect(() => {
    localStorage.setItem('jobApplications', JSON.stringify(applications));
  }, [applications]);

  const handleProfileChange = (field: keyof CandidateProfile, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    updateProfile(profile);
    setMessage('Profile updated successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const addSkill = () => {
    if (newSkill.trim() && !profile.skills.includes(newSkill.trim())) {
      setProfile(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setProfile(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  // Fix: Properly handle the endDate conversion
  const addExperience = () => {
    const newExp: WorkExperience = {
      id: Date.now().toString(),
      company: experienceForm.company,
      position: experienceForm.position,
      startDate: experienceForm.startDate,
      endDate: experienceForm.endDate || undefined, // Convert empty string to undefined
      current: experienceForm.current,
      description: experienceForm.description
    };
    
    setProfile(prev => ({
      ...prev,
      experience: [...prev.experience, newExp]
    }));
    
    setExperienceForm({
      company: '',
      position: '',
      startDate: '',
      endDate: '',
      current: false,
      description: ''
    });
  };

  const addEducation = () => {
    const newEdu = { ...educationForm, id: Date.now().toString() };
    setProfile(prev => ({
      ...prev,
      education: [...prev.education, newEdu]
    }));
    setEducationForm({
      id: '',
      institution: '',
      degree: '',
      field: '',
      startDate: '',
      endDate: '',
      current: false
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied': return 'bg-blue-100 text-blue-800';
      case 'reviewed': return 'bg-yellow-100 text-yellow-800';
      case 'interview': return 'bg-purple-100 text-purple-800';
      case 'accepted': return 'bg-green-100 text-green-800';
      case 'rejected': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Please Log In</h1>
            <p className="text-gray-600">You need to be logged in to access the candidate dashboard.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Candidate Dashboard</h1>
          <p className="text-gray-600 mt-2">
            Welcome back, {user.name}! Manage your profile and track your job applications.
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('profile')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'profile'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Profile
              </button>
              <button
                onClick={() => setActiveTab('applications')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'applications'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Job Applications ({applications.length})
              </button>
              <button
                onClick={() => setActiveTab('resume')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'resume'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Resume & Documents
              </button>
            </nav>
          </div>

          <div className="p-8">
            {message && <Notification message={message} type="success" />}

            {/* Profile Tab */}
            {activeTab === 'profile' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-6">Personal Information</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      name="phone"
                      placeholder="Phone Number"
                      value={profile.phone || ''}
                      onChange={(e) => handleProfileChange('phone', e.target.value)}
                    />
                    <Input
                      name="location"
                      placeholder="Location"
                      value={profile.location || ''}
                      onChange={(e) => handleProfileChange('location', e.target.value)}
                    />
                  </div>
                  <Textarea
                    name="bio"
                    placeholder="Professional Bio"
                    value={profile.bio || ''}
                    onChange={(e) => handleProfileChange('bio', e.target.value)}
                    rows={4}
                  />
                </div>

                {/* Skills */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Skills</h3>
                  <div className="flex gap-2 mb-4">
                    <Input
                      name="newSkill"
                      placeholder="Add a skill"
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                    />
                    <Button onClick={addSkill} variant="primary">
                      Add Skill
                    </Button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.skills.map((skill, index) => (
                      <span key={index} className="bg-indigo-100 text-indigo-800 px-3 py-1 rounded-full text-sm flex items-center">
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="ml-2 text-indigo-600 hover:text-indigo-800"
                        >
                          ×
                        </button>
                      </span>
                    ))}
                  </div>
                </div>

                {/* Work Experience */}
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Work Experience</h3>
                  <div className="space-y-4 mb-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        name="company"
                        placeholder="Company"
                        value={experienceForm.company}
                        onChange={(e) => setExperienceForm(prev => ({ ...prev, company: e.target.value }))}
                      />
                      <Input
                        name="position"
                        placeholder="Position"
                        value={experienceForm.position}
                        onChange={(e) => setExperienceForm(prev => ({ ...prev, position: e.target.value }))}
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        name="startDate"
                        placeholder="Start Date (YYYY-MM)"
                        value={experienceForm.startDate}
                        onChange={(e) => setExperienceForm(prev => ({ ...prev, startDate: e.target.value }))}
                      />
                      <Input
                        name="endDate"
                        placeholder="End Date (YYYY-MM) or leave empty if current"
                        value={experienceForm.endDate}
                        onChange={(e) => setExperienceForm(prev => ({ ...prev, endDate: e.target.value }))}
                      />
                    </div>
                    <Textarea
                      name="description"
                      placeholder="Job Description"
                      value={experienceForm.description}
                      onChange={(e) => setExperienceForm(prev => ({ ...prev, description: e.target.value }))}
                      rows={3}
                    />
                    <Button onClick={addExperience} variant="primary">
                      Add Experience
                    </Button>
                  </div>

                  {profile.experience.map((exp) => (
                    <div key={exp.id} className="border-l-4 border-indigo-500 pl-4 mb-4">
                      <h4 className="font-semibold text-gray-900">{exp.position} at {exp.company}</h4>
                      <p className="text-gray-600 text-sm">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </p>
                      <p className="text-gray-700 mt-2">{exp.description}</p>
                    </div>
                  ))}
                </div>

                <Button onClick={handleSaveProfile} variant="primary" className="w-full">
                  Save Profile
                </Button>
              </div>
            )}

            {/* Applications Tab */}
            {activeTab === 'applications' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Job Applications</h2>
                
                {applications.length === 0 ? (
                  <div className="text-center py-12">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No applications yet</h3>
                    <p className="text-gray-600">Start applying to jobs to track your progress here</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {applications.map((application) => (
                      <div key={application.id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{application.jobTitle}</h3>
                            <p className="text-gray-600">{application.company}</p>
                            <p className="text-sm text-gray-500">Applied on {application.appliedDate}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(application.status)}`}>
                            {application.status.charAt(0).toUpperCase() + application.status.slice(1)}
                          </span>
                        </div>
                        
                        <div className="flex gap-3">
                          <Button variant="outline" className="text-sm">
                            View Job
                          </Button>
                          <Button variant="outline" className="text-sm">
                            Withdraw Application
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Resume Tab */}
            {activeTab === 'resume' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Resume & Documents</h2>
                
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Resume URL (Google Drive, Dropbox, etc.)
                    </label>
                    <Input
                      name="resumeUrl"
                      placeholder="Paste your resume URL here"
                      value={profile.resumeUrl || ''}
                      onChange={(e) => handleProfileChange('resumeUrl', e.target.value)}
                    />
                    <p className="text-sm text-gray-500 mt-2">
                      Make sure your resume is publicly accessible
                    </p>
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h3 className="font-semibold text-blue-900 mb-2">Profile Completeness</h3>
                    <div className="w-full bg-blue-200 rounded-full h-2 mb-2">
                      <div 
                        className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                        style={{ width: '65%' }}
                      ></div>
                    </div>
                    <p className="text-sm text-blue-700">
                      Complete your profile to increase your chances of getting hired
                    </p>
                  </div>

                  <Button onClick={handleSaveProfile} variant="primary">
                    Save Resume URL
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-indigo-600 mb-2">{applications.length}</div>
            <div className="text-gray-600">Total Applications</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">
              {applications.filter(app => app.status === 'applied').length}
            </div>
            <div className="text-gray-600">Applied</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-purple-600 mb-2">
              {applications.filter(app => app.status === 'interview').length}
            </div>
            <div className="text-gray-600">Interviews</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">
              {applications.filter(app => app.status === 'accepted').length}
            </div>
            <div className="text-gray-600">Accepted</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;