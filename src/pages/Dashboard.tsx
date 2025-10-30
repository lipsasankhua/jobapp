import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import Input from '../components/ui/Input';
import Textarea from '../components/ui/Textarea';
import Button from '../components/ui/Button';
import Notification from '../components/ui/Notification';
import { Job } from '../types';

const Dashboard: React.FC = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<'post' | 'my-jobs'>('post');
  const [form, setForm] = useState({
    title: '',
    company: '',
    location: '',
    description: '',
    salary: '',
    type: 'Full-time',
    experience: 'Mid-level'
  });
  const [message, setMessage] = useState('');
  const [postedJobs, setPostedJobs] = useState<Job[]>([]);

  // Load jobs from localStorage when component mounts
  useEffect(() => {
    console.log('Loading from localStorage...');
    const savedJobs = localStorage.getItem('postedJobs');
    console.log('Saved jobs from localStorage:', savedJobs);
    
    if (savedJobs) {
      try {
        const parsedJobs = JSON.parse(savedJobs);
        console.log('Parsed jobs:', parsedJobs);
        setPostedJobs(parsedJobs);
      } catch (error) {
        console.error('Error parsing saved jobs:', error);
        setPostedJobs([]);
      }
    }
  }, []);

  // Save jobs to localStorage whenever postedJobs changes
  useEffect(() => {
    console.log('Saving to localStorage:', postedJobs);
    localStorage.setItem('postedJobs', JSON.stringify(postedJobs));
  }, [postedJobs]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Submitting job:', form);
    
    const newJob: Job = {
      _id: Date.now().toString(),
      ...form,
      posted: new Date().toISOString().split('T')[0]
    };
    
    console.log('New job created:', newJob);
    setPostedJobs(prevJobs => {
      const updatedJobs = [newJob, ...prevJobs];
      console.log('Updated jobs:', updatedJobs);
      return updatedJobs;
    });
    
    setForm({
      title: '',
      company: '',
      location: '',
      description: '',
      salary: '',
      type: 'Full-time',
      experience: 'Mid-level'
    });
    setMessage('Job posted successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  const deleteJob = (jobId: string) => {
    setPostedJobs(prevJobs => {
      const updatedJobs = prevJobs.filter(job => job._id !== jobId);
      console.log('Jobs after deletion:', updatedJobs);
      return updatedJobs;
    });
    setMessage('Job deleted successfully!');
    setTimeout(() => setMessage(''), 3000);
  };

  // Debug function to check localStorage
  const checkStorage = () => {
    const stored = localStorage.getItem('postedJobs');
    console.log('Current localStorage:', stored);
    console.log('Current state:', postedJobs);
    alert(`Storage: ${stored}\nState: ${JSON.stringify(postedJobs, null, 2)}`);
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">Please Log In</h1>
            <p className="text-gray-600">You need to be logged in to access the employer dashboard.</p>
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
          <h1 className="text-3xl font-bold text-gray-900">Employer Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome back, {user.name}. Jobs saved: {postedJobs.length}</p>
          
          {/* Debug button - remove this later */}
          <Button onClick={checkStorage} variant="outline" className="mt-2 text-xs">
            Debug Storage
          </Button>
        </div>

        {/* Rest of your Dashboard component remains the same */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              <button
                onClick={() => setActiveTab('post')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'post'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                Post New Job
              </button>
              <button
                onClick={() => setActiveTab('my-jobs')}
                className={`py-4 px-6 text-center border-b-2 font-medium text-sm ${
                  activeTab === 'my-jobs'
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                My Job Postings ({postedJobs.length})
              </button>
            </nav>
          </div>

          <div className="p-8">
            {activeTab === 'post' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">Post a New Job Opportunity</h2>
                {message && <Notification message={message} type="success" />}
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      name="title"
                      placeholder="Job Title"
                      value={form.title}
                      onChange={handleChange}
                      required
                    />
                    <Input
                      name="company"
                      placeholder="Company Name"
                      value={form.company}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input
                      name="location"
                      placeholder="Location"
                      value={form.location}
                      onChange={handleChange}
                      required
                    />
                    <Input
                      name="salary"
                      placeholder="Salary Range"
                      value={form.salary}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                      <select
                        name="type"
                        value={form.type}
                        onChange={handleChange}
                        className="block w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      >
                        <option>Full-time</option>
                        <option>Part-time</option>
                        <option>Contract</option>
                        <option>Remote</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Experience Level</label>
                      <select
                        name="experience"
                        value={form.experience}
                        onChange={handleChange}
                        className="block w-full px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                        required
                      >
                        <option>Junior</option>
                        <option>Mid-level</option>
                        <option>Senior</option>
                        <option>Lead</option>
                      </select>
                    </div>
                  </div>

                  <Textarea
                    name="description"
                    placeholder="Job Description"
                    value={form.description}
                    onChange={handleChange}
                    rows={6}
                  />

                  <Button type="submit" variant="primary" className="w-full py-3">
                    Post Job Opportunity
                  </Button>
                </form>
              </div>
            )}

            {activeTab === 'my-jobs' && (
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-6">My Job Postings</h2>
                {message && <Notification message={message} type="success" />}
                
                {postedJobs.length === 0 ? (
                  <div className="text-center py-12">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No jobs posted yet</h3>
                    <p className="text-gray-600">Post your first job to get started</p>
                  </div>
                ) : (
                  <div className="space-y-6">
                    {postedJobs.map((job) => (
                      <div key={job._id} className="bg-gray-50 rounded-lg p-6 border border-gray-200">
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900">{job.title}</h3>
                            <p className="text-gray-600">{job.company} • {job.location}</p>
                            <p className="text-sm text-gray-500">Posted on {job.posted}</p>
                          </div>
                          <div className="flex gap-2">
                            <span className="bg-green-100 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded">
                              Active
                            </span>
                          </div>
                        </div>
                        
                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className="bg-blue-100 text-blue-800 text-sm px-3 py-1 rounded-full">
                            {job.type}
                          </span>
                          <span className="bg-purple-100 text-purple-800 text-sm px-3 py-1 rounded-full">
                            {job.experience}
                          </span>
                          {job.salary && (
                            <span className="bg-green-100 text-green-800 text-sm px-3 py-1 rounded-full">
                              {job.salary}
                            </span>
                          )}
                        </div>

                        <p className="text-gray-700 mb-4">{job.description}</p>
                        
                        <div className="flex gap-3">
                          <Button variant="outline" className="text-sm">
                            View Applications (0)
                          </Button>
                          <Button variant="secondary" className="text-sm">
                            Edit
                          </Button>
                          <Button 
                            variant="danger" 
                            className="text-sm"
                            onClick={() => deleteJob(job._id)}
                          >
                            Delete
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-indigo-600 mb-2">{postedJobs.length}</div>
            <div className="text-gray-600">Jobs Posted</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-green-600 mb-2">0</div>
            <div className="text-gray-600">Total Applications</div>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200 text-center">
            <div className="text-2xl font-bold text-blue-600 mb-2">0</div>
            <div className="text-gray-600">Active Candidates</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;