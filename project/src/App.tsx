import React, { useState } from 'react';
import { Search, Briefcase, Users, BookOpen, Star, MapPin, Clock, DollarSign, Building, User, Menu, X, Filter } from 'lucide-react';

interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  posted: string;
  description: string;
  tags: string[];
  isReferral?: boolean;
  referredBy?: string;
}

interface Internship {
  id: number;
  title: string;
  company: string;
  location: string;
  duration: string;
  stipend: string;
  posted: string;
  description: string;
  tags: string[];
}

const jobs: Job[] = [
  {
    id: 1,
    title: "Senior Frontend Developer",
    company: "TechCorp Inc.",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$120,000 - $150,000",
    posted: "2 days ago",
    description: "Looking for an experienced frontend developer with React and TypeScript expertise.",
    tags: ["React", "TypeScript", "JavaScript", "CSS"],
    isReferral: true,
    referredBy: "Sarah Johnson"
  },
  {
    id: 2,
    title: "Backend Engineer",
    company: "DataSoft Solutions",
    location: "Remote",
    type: "Full-time",
    salary: "$100,000 - $130,000",
    posted: "1 week ago",
    description: "Join our backend team working on scalable microservices architecture.",
    tags: ["Node.js", "Python", "AWS", "Docker"]
  },
  {
    id: 3,
    title: "DevOps Engineer",
    company: "CloudTech",
    location: "New York, NY",
    type: "Contract",
    salary: "$80/hour",
    posted: "3 days ago",
    description: "Seeking a DevOps engineer to manage our cloud infrastructure and CI/CD pipelines.",
    tags: ["AWS", "Kubernetes", "Docker", "Jenkins"],
    isReferral: true,
    referredBy: "Mike Chen"
  }
];

const internships: Internship[] = [
  {
    id: 1,
    title: "Software Engineering Intern",
    company: "StartupXYZ",
    location: "Austin, TX",
    duration: "3 months",
    stipend: "$2,000/month",
    posted: "1 day ago",
    description: "Great opportunity for students to work on real-world projects with our engineering team.",
    tags: ["React", "Node.js", "MongoDB"]
  },
  {
    id: 2,
    title: "Data Science Intern",
    company: "Analytics Pro",
    location: "Remote",
    duration: "6 months",
    stipend: "$1,800/month",
    posted: "4 days ago",
    description: "Work with our data science team on machine learning projects and analytics.",
    tags: ["Python", "Machine Learning", "SQL", "Pandas"]
  }
];

function App() {
  const [activeTab, setActiveTab] = useState<'jobs' | 'internships' | 'referrals' | 'network'>('jobs');
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         job.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLocation = !locationFilter || job.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchesType = !typeFilter || job.type === typeFilter;
    return matchesSearch && matchesLocation && matchesType;
  });

  const filteredInternships = internships.filter(internship => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesLocation = !locationFilter || internship.location.toLowerCase().includes(locationFilter.toLowerCase());
    return matchesSearch && matchesLocation;
  });

  const JobCard = ({ job }: { job: Job }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:border-blue-200">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-xl font-semibold text-gray-900">{job.title}</h3>
              {job.isReferral && (
                <span className="bg-orange-100 text-orange-700 px-2 py-1 rounded-full text-xs font-medium">
                  Referral
                </span>
              )}
            </div>
            <div className="flex items-center gap-4 text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <Building className="h-4 w-4" />
                <span>{job.company}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{job.location}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="flex items-center gap-1 text-green-600 font-semibold mb-1">
              <DollarSign className="h-4 w-4" />
              <span className="text-sm">{job.salary}</span>
            </div>
            <div className="flex items-center gap-1 text-gray-500 text-sm">
              <Clock className="h-4 w-4" />
              <span>{job.posted}</span>
            </div>
          </div>
        </div>
        
        <p className="text-gray-700 mb-4">{job.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {job.tags.map((tag, index) => (
            <span key={index} className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
              {tag}
            </span>
          ))}
        </div>

        {job.isReferral && (
          <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 mb-4">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4 text-orange-600" />
              <span className="text-sm text-orange-700">
                Referred by <strong>{job.referredBy}</strong>
              </span>
            </div>
          </div>
        )}
        
        <div className="flex gap-3">
          <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
            Apply Now
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            Save
          </button>
          {job.isReferral && (
            <button className="px-4 py-2 bg-orange-100 text-orange-700 rounded-lg font-medium hover:bg-orange-200 transition-colors">
              Connect
            </button>
          )}
        </div>
      </div>
    </div>
  );

  const InternshipCard = ({ internship }: { internship: Internship }) => (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:border-teal-200">
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">{internship.title}</h3>
            <div className="flex items-center gap-4 text-gray-600 mb-3">
              <div className="flex items-center gap-1">
                <Building className="h-4 w-4" />
                <span>{internship.company}</span>
              </div>
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{internship.location}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-teal-600 font-semibold mb-1 text-sm">{internship.stipend}</div>
            <div className="text-gray-500 text-sm">{internship.duration}</div>
          </div>
        </div>
        
        <p className="text-gray-700 mb-4">{internship.description}</p>
        
        <div className="flex flex-wrap gap-2 mb-4">
          {internship.tags.map((tag, index) => (
            <span key={index} className="bg-teal-50 text-teal-700 px-3 py-1 rounded-full text-sm font-medium">
              {tag}
            </span>
          ))}
        </div>
        
        <div className="flex gap-3">
          <button className="flex-1 bg-teal-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-teal-700 transition-colors">
            Apply Now
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
            Save
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="bg-blue-600 rounded-lg p-2">
                <Briefcase className="h-6 w-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">ITFT Career Portal</h1>
                <p className="text-sm text-gray-500 hidden sm:block">Connecting talent with opportunity</p>
              </div>
            </div>
            
            <nav className="hidden md:flex items-center space-x-8">
              <button
                onClick={() => setActiveTab('jobs')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'jobs' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Briefcase className="h-4 w-4" />
                Jobs
              </button>
              <button
                onClick={() => setActiveTab('internships')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'internships' ? 'bg-teal-100 text-teal-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                Internships
              </button>
              <button
                onClick={() => setActiveTab('referrals')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'referrals' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users className="h-4 w-4" />
                Referrals
              </button>
              <button
                onClick={() => setActiveTab('network')}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'network' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Star className="h-4 w-4" />
                Network
              </button>
            </nav>

            <div className="flex items-center gap-4">
              <button className="hidden md:block bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Post Job
              </button>
              <button
                className="md:hidden"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-2 space-y-1">
              <button
                onClick={() => { setActiveTab('jobs'); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'jobs' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Briefcase className="h-4 w-4" />
                Jobs
              </button>
              <button
                onClick={() => { setActiveTab('internships'); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'internships' ? 'bg-teal-100 text-teal-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <BookOpen className="h-4 w-4" />
                Internships
              </button>
              <button
                onClick={() => { setActiveTab('referrals'); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'referrals' ? 'bg-orange-100 text-orange-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Users className="h-4 w-4" />
                Referrals
              </button>
              <button
                onClick={() => { setActiveTab('network'); setIsMobileMenuOpen(false); }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors ${
                  activeTab === 'network' ? 'bg-purple-100 text-purple-700' : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Star className="h-4 w-4" />
                Network
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Your Career Journey Starts Here
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Connect with industry professionals, discover exciting opportunities, and accelerate your career growth through our community-driven platform.
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search jobs, companies, or skills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            
            <div className="flex gap-4 items-center">
              <button
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center gap-2 px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                <Filter className="h-4 w-4" />
                Filters
              </button>
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                Search
              </button>
            </div>
          </div>

          {showFilters && (
            <div className="mt-4 pt-4 border-t border-gray-200">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="e.g. San Francisco, Remote"
                    value={locationFilter}
                    onChange={(e) => setLocationFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Job Type</label>
                  <select
                    value={typeFilter}
                    onChange={(e) => setTypeFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="">All Types</option>
                    <option value="Full-time">Full-time</option>
                    <option value="Part-time">Part-time</option>
                    <option value="Contract">Contract</option>
                    <option value="Remote">Remote</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Experience</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">All Levels</option>
                    <option value="entry">Entry Level</option>
                    <option value="mid">Mid Level</option>
                    <option value="senior">Senior Level</option>
                    <option value="lead">Lead/Principal</option>
                  </select>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Content based on active tab */}
        {activeTab === 'jobs' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                Available Jobs ({filteredJobs.length})
              </h3>
              <div className="flex gap-2">
                <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Sort by Date
                </button>
                <button className="px-4 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 transition-colors">
                  Sort by Relevance
                </button>
              </div>
            </div>
            
            <div className="grid gap-6">
              {filteredJobs.map(job => (
                <JobCard key={job.id} job={job} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'internships' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">
                Internship Opportunities ({filteredInternships.length})
              </h3>
            </div>
            
            <div className="grid gap-6">
              {filteredInternships.map(internship => (
                <InternshipCard key={internship.id} internship={internship} />
              ))}
            </div>
          </div>
        )}

        {activeTab === 'referrals' && (
          <div className="text-center py-16">
            <Users className="h-16 w-16 text-orange-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Referral Network</h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Connect with ITFT members who can refer you to opportunities at their companies. 
              Build meaningful professional relationships and unlock hidden job markets.
            </p>
            <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="bg-white p-6 rounded-xl border border-gray-100">
                <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-6 w-6 text-orange-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Find Referrers</h4>
                <p className="text-gray-600 text-sm">Connect with professionals at your target companies</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-100">
                <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Star className="h-6 w-6 text-orange-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Get Recommended</h4>
                <p className="text-gray-600 text-sm">Receive personalized job recommendations from your network</p>
              </div>
              <div className="bg-white p-6 rounded-xl border border-gray-100">
                <div className="bg-orange-100 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Briefcase className="h-6 w-6 text-orange-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">Land Interviews</h4>
                <p className="text-gray-600 text-sm">Increase your chances with internal referrals</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'network' && (
          <div className="text-center py-16">
            <Star className="h-16 w-16 text-purple-500 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Professional Network</h3>
            <p className="text-gray-600 max-w-2xl mx-auto mb-8">
              Build your professional network within the ITFT community. Connect with alumni, 
              mentors, and industry leaders who can guide your career journey.
            </p>
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="bg-white p-8 rounded-xl border border-gray-100">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Connect with Mentors</h4>
                <p className="text-gray-600 mb-6">
                  Find experienced professionals who can provide career guidance and industry insights.
                </p>
                <button className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                  Find Mentors
                </button>
              </div>
              <div className="bg-white p-8 rounded-xl border border-gray-100">
                <h4 className="text-xl font-semibold text-gray-900 mb-4">Join Communities</h4>
                <p className="text-gray-600 mb-6">
                  Participate in skill-based groups and industry discussions to expand your network.
                </p>
                <button className="w-full bg-purple-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-purple-700 transition-colors">
                  Browse Groups
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="bg-blue-600 rounded-lg p-2">
                  <Briefcase className="h-5 w-5 text-white" />
                </div>
                <span className="font-bold text-lg">ITFT Career Portal</span>
              </div>
              <p className="text-gray-400">
                Empowering ITFT members to achieve their career goals through community-driven opportunities.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Opportunities</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Browse Jobs</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Find Internships</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Get Referrals</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Career Resources</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Community</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Network</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mentorship</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Events</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Success Stories</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact Us</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 ITFT Career Portal. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;