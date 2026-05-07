import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../api/axios';
import Navbar from '../components/Navbar';
import ReviewCard from '../components/ReviewCard';
import StarRating from '../components/StarRating';
import Modal from '../components/Modal';
import Spinner from '../components/Spinner';
import { Plus, ChevronDown, MapPin, ChevronLeft } from 'lucide-react';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const CompanyDetailPage = () => {
  const { id } = useParams();
  const [company, setCompany] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sort, setSort] = useState('date');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    subject: '',
    reviewText: '',
    rating: 0,
    profileImage: null
  });
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    fetchCompanyDetails();
    fetchReviews();
  }, [id, sort]);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData({ ...formData, profileImage: file });
      setPreview(URL.createObjectURL(file));
    }
  };

  const fetchCompanyDetails = async () => {
    try {
      const res = await API.get(`/companies/${id}`);
      setCompany(res.data);
    } catch (err) {
      toast.error('Failed to fetch company details');
    }
  };

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const res = await API.get(`/reviews?companyId=${id}&sort=${sort}`);
      setReviews(res.data);
    } catch (err) {
      toast.error('Failed to fetch reviews');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (formData.rating === 0) {
      return toast.error('Please select a rating');
    }

    const data = new FormData();
    data.append('companyId', id);
    data.append('fullName', formData.fullName);
    data.append('subject', formData.subject);
    data.append('reviewText', formData.reviewText);
    data.append('rating', formData.rating);
    if (formData.profileImage) {
      data.append('profileImage', formData.profileImage);
    }

    try {
      setLoading(true);
      await API.post('/reviews', data);
      toast.success('Review added successfully!');
      setIsModalOpen(false);
      setFormData({ fullName: '', subject: '', reviewText: '', rating: 0, profileImage: null });
      setPreview(null);
      fetchCompanyDetails();
      fetchReviews();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Error adding review');
    } finally {
      setLoading(false);
    }
  };

  if (!company && loading) return <Spinner fullPage />;

  const formatDate = (dateString) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit', year: 'numeric' });
  };

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      <Navbar />
      <ToastContainer position="bottom-right" autoClose={2000} hideProgressBar />

      <div className="max-w-4xl mx-auto px-4 mt-6">
        <Link to="/" className="flex items-center gap-1 text-slate-400 text-[11px] font-bold uppercase tracking-wider mb-4 hover:text-primary transition-colors w-fit">
          <ChevronLeft size={14} /> Back to Listing
        </Link>

        {/* Company Header Card */}
        {company && (
          <div className="bg-white rounded-xl card-shadow border border-slate-100 p-6 flex flex-col md:flex-row gap-6 mb-8 relative">
            <div className="flex-shrink-0 mx-auto md:mx-0">
              {company.logo ? (
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-md bg-white border border-gray-100 overflow-hidden flex items-center justify-center p-2">
                  <img 
                    src={company.logo} 
                    alt={company.name} 
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(company.name)}&background=random&color=fff&size=128&bold=true`;
                    }}
                  />
                </div>
              ) : (
                <div className="w-20 h-20 md:w-24 md:h-24 rounded-md bg-[#0F172A] flex items-center justify-center text-white text-3xl md:text-4xl font-bold">
                  {company.name.charAt(0)}
                </div>
              )}
            </div>

            <div className="flex-grow">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4 text-center md:text-left">
                <div>
                  <h1 className="text-2xl font-bold text-slate-800 tracking-tight mb-0.5">{company.name}</h1>
                  <div className="flex items-center justify-center md:justify-start gap-1.5 text-slate-400 text-xs font-medium">
                    <MapPin size={14} className="text-primary/60" />
                    <span>{company.location}, {company.city}</span>
                  </div>
                </div>
                <button
                  className="btn-primary mx-auto md:mx-0 shadow-md shadow-primary/20"
                  onClick={() => setIsModalOpen(true)}
                >
                  <Plus size={16} /> Add Review
                </button>
              </div>

              <div className="flex items-center justify-center md:justify-start gap-8 border-t border-slate-50 pt-4">
                <div>
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Average Rating</div>
                  <div className="flex items-center gap-2">
                    <span className="text-xl font-bold text-slate-800">{company.averageRating}</span>
                    <StarRating value={company.averageRating} />
                  </div>
                </div>
                <div className="border-l border-slate-100 pl-8">
                  <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Total Reviews</div>
                  <div className="text-xl font-bold text-slate-800">{company.totalReviews}</div>
                </div>
                {company.foundedOn && (
                  <div className="border-l border-slate-100 pl-8 hidden sm:block">
                    <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Founded</div>
                    <div className="text-sm font-bold text-slate-700">{formatDate(company.foundedOn)}</div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Reviews Section */}
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Reviews: <span className="text-slate-900 ml-1">{reviews.length} Found</span></h2>
          <div className="flex items-center gap-2 relative">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">Sort by:</span>
            <div
              className="min-w-[140px] bg-white border border-slate-200 rounded-lg px-3 py-1.5 flex items-center justify-between shadow-sm cursor-pointer hover:border-slate-300 transition-all"
              onClick={() => setIsSortOpen(!isSortOpen)}
            >
              <span className="text-xs font-bold text-slate-800">
                {sort === 'date' ? 'Newest First' : 'Highest Rated'}
              </span>
              <ChevronDown className={`text-slate-800 transition-transform ${isSortOpen ? 'rotate-180' : ''}`} size={14} />
            </div>

            {isSortOpen && (
              <div className="absolute top-full right-0 w-full min-w-[140px] mt-1 bg-white border border-slate-200 rounded-lg shadow-lg z-50 overflow-hidden animate-in fade-in slide-in-from-top-1 duration-200">
                {[
                  { label: 'Newest First', value: 'date' },
                  { label: 'Highest Rated', value: 'rating' }
                ].map((option) => (
                  <div
                    key={option.value}
                    className={`px-4 py-2 text-xs cursor-pointer transition-colors ${sort === option.value ? 'font-bold text-slate-800 bg-slate-50/50' : 'text-slate-400 font-medium hover:bg-gray-50'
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

        {loading ? (
          <Spinner />
        ) : (
          <div className="bg-white rounded-xl card-shadow border border-slate-100 overflow-hidden">
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <ReviewCard key={review._id} review={review} />
              ))
            ) : (
              <div className="text-center py-16 bg-white rounded-xl border-2 border-dashed border-slate-100 m-4">
                <p className="text-slate-400 text-xs font-medium">No reviews yet. Be the first to share your experience!</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Add Review Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Review"
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Profile Image Upload */}
          <div className="flex justify-center mb-6">
            <div className="text-center">
              <label className="relative w-20 h-20 rounded-full bg-gray-50 border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:bg-gray-100 transition-all overflow-hidden mx-auto mb-2">
                {preview ? (
                  <img src={preview} alt="Profile Preview" className="w-full h-full object-cover" />
                ) : (
                  <Plus size={24} className="text-gray-300" />
                )}
                <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
              </label>
              <p className="text-[10px] text-gray-500 font-medium">Upload Photo</p>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              required
              className="input-field"
              placeholder="e.g. John Doe"
              value={formData.fullName}
              onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
            <input
              type="text"
              required
              className="input-field"
              placeholder="e.g. Great work environment"
              value={formData.subject}
              onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Enter your Review</label>
            <textarea
              required
              className="input-field min-h-[120px] resize-none"
              placeholder="Tell us about your experience..."
              value={formData.reviewText}
              onChange={(e) => setFormData({ ...formData, reviewText: e.target.value })}
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Rating</label>
            <StarRating
              interactive={true}
              value={formData.rating}
              onChange={(val) => setFormData({ ...formData, rating: val })}
            />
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

export default CompanyDetailPage;
