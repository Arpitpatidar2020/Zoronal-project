import React, { useState, useEffect } from 'react';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import CompanyCard from '../components/CompanyCard';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { Plus, MapPin, Search, ChevronDown } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const HomePage = () => {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [city, setCity] = useState('');
  const [sort, setSort] = useState('date');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    location: '',
    city: '',
    foundedOn: '',
    logo: null,
  });
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    fetchCompanies();
  }, [sort, city]);

  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchCompanies();
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  const fetchCompanies = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/companies?search=${search}&city=${city}&sort=${sort}`);
      setCompanies(res.data);
    } catch (err) {
      toast.error('Failed to fetch companies');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, logo: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', formData.name);
    data.append('location', formData.location);
    data.append('city', formData.city);
    data.append('foundedOn', formData.foundedOn);
    if (formData.logo) data.append('logo', formData.logo);

    try {
      setLoading(true);
      await API.post('/companies', data);
      toast.success('Company added successfully!');
      setIsModalOpen(false);
      setFormData({ name: '', location: '', city: '', foundedOn: '', logo: null });
      setPreview(null);
      fetchCompanies();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error adding company');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white pb-20">
      <Navbar onSearch={setSearch} />
      <ToastContainer position="bottom-right" autoClose={2000} hideProgressBar />

      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-12">
        {/* Filters Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row items-end justify-between gap-6 pb-8 border-b border-gray-100">
            {/* Left Section: City and Find */}
            <div className="flex flex-col md:flex-row items-end gap-4 w-full md:w-auto">
              <div className="w-full md:w-80">
                <label className="block text-xs font-medium text-gray-500 mb-2 ml-1">Select City</label>
                <div className="relative group">
                  <input
                    type="text"
                    placeholder="Indore, Madhya Pradesh, India"
                    className="w-full px-4 py-2 border border-gray-200 rounded-md focus:outline-none focus:border-primary/50 text-sm text-gray-700 pr-10 shadow-sm"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                  />
                  <MapPin className="absolute right-3 top-1/2 -translate-y-1/2 text-primary" size={18} />
                </div>
              </div>
              <button
                className="w-full md:w-auto bg-[linear-gradient(135deg,#a855f7_0%,#6366f1_100%)] text-white px-6 py-2 rounded-md font-bold text-sm shadow-md hover:opacity-90 transition-all h-[42px]"
                onClick={fetchCompanies}
              >
                Find Company
              </button>
            </div>

            {/* Right Section: Add and Sort */}
            <div className="flex flex-col md:flex-row items-end gap-8 w-full md:w-auto">
              <button
                className="w-full md:w-auto bg-[linear-gradient(135deg,#a855f7_0%,#6366f1_100%)] text-white px-6 py-2 rounded-md font-bold text-sm shadow-md hover:opacity-90 transition-all h-[42px] flex items-center justify-center gap-2"
                onClick={() => setIsModalOpen(true)}
              >
                <Plus size={18} /> Add Company
              </button>

              <div className="w-full md:w-44 relative">
                <label className="block text-xs font-medium text-gray-500 mb-2 ml-1">Sort:</label>
                <div
                  className="w-full bg-white border border-gray-200 rounded-md px-4 py-2 flex items-center justify-between shadow-sm cursor-pointer"
                  onClick={() => setIsSortOpen(!isSortOpen)}
                >
                  <span className="text-sm font-bold text-gray-800">
                    {sort === 'name' ? 'Name' : sort === 'average' ? 'Average' : sort === 'rating' ? 'Rating' : sort === 'location' ? 'Location' : 'Name'}
                  </span>
                  <ChevronDown className={`text-gray-800 transition-transform ${isSortOpen ? 'rotate-180' : ''}`} size={16} />
                </div>

                {isSortOpen && (
                  <div className="absolute top-full left-0 w-full mt-1 bg-white border border-gray-200 rounded-md shadow-lg z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
                    {[
                      { label: 'Name', value: 'name' },
                      { label: 'Average', value: 'average' },
                      { label: 'Rating', value: 'rating' },
                      { label: 'Location', value: 'location' }
                    ].map((option) => (
                      <div
                        key={option.value}
                        className={`px-4 py-2.5 text-sm cursor-pointer transition-colors ${sort === option.value ? 'font-bold text-gray-800 bg-gray-50/50' : 'text-gray-400 font-medium hover:bg-gray-50'
                          }`}
                        onClick={() => {
                          setSort(option.value);
                          setIsSortOpen(false);
                        }}
                      >
                        {option.label}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Results Found Header (Optional, but keeping it clean) */}
        <div className="mb-8 px-1">
          <div className="text-sm font-medium text-gray-400">
            Result Found: <span className="text-gray-900 font-bold ml-1">{companies.length}</span>
          </div>
        </div>

        {/* Company List */}
        {loading ? (
          <Spinner />
        ) : (
          <div className="grid grid-cols-1 gap-4">
            {companies.length > 0 ? (
              companies.map((company) => (
                <CompanyCard key={company._id} company={company} />
              ))
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-slate-100">
                <div className="bg-slate-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Search size={20} className="text-slate-300" />
                </div>
                <p className="text-slate-400 text-xs font-medium">No companies matching your criteria.</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Company Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Company"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
            <input
              type="text"
              required
              className="input-field"
              placeholder="e.g. Google"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Logo</label>
            <div className="flex items-center gap-4">
              <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 border-2 border-dashed border-gray-300 rounded-xl w-20 h-20 flex items-center justify-center overflow-hidden">
                {preview ? (
                  <img src={preview} alt="Preview" className="w-full h-full object-cover" />
                ) : (
                  <Plus className="text-gray-400" />
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
              <p className="text-xs text-gray-500">Upload company logo (max 2MB)</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                placeholder="Full address"
                className="input-field !pl-11"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Founded On</label>
              <input
                type="date"
                className="input-field"
                max={new Date().toISOString().split('T')[0]}
                value={formData.foundedOn}
                onChange={(e) => setFormData({ ...formData, foundedOn: e.target.value })}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
              <input
                type="text"
                className="input-field"
                placeholder="City"
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
              />
            </div>
          </div>

          <button 
            type="submit" 
            disabled={loading}
            className="w-full btn-primary justify-center mt-6 py-3 disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {loading ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Saving...
              </div>
            ) : (
              'Save'
            )}
          </button>
        </form>
      </Modal>
    </div>
  );
};

export default HomePage;
