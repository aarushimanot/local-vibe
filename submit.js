import Head from 'next/head';
import { useState, useRef } from 'react';
import { useRouter } from 'next/router';
import { useAuth } from '../../context/AuthContext';
import { createEvent } from '../../utils/api';
import toast from 'react-hot-toast';
import Link from 'next/link';
import {
  FiUpload, FiCalendar, FiMapPin, FiUser,
  FiMail, FiFileText, FiTag, FiClock, FiX
} from 'react-icons/fi';

const CATEGORIES = ['College Events', 'Workshops', 'Cultural Events', 'Tech Meetups', 'Art & Music', 'Community Programs'];

export default function SubmitEventPage() {
  const router = useRouter();
  const { isAuth } = useAuth();
  const fileRef = useRef();

  const [form, setForm] = useState({
    title: '', category: '', date: '', time: '',
    location: '', description: '', organizerName: '', contactEmail: ''
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.title.trim() || form.title.length < 5) e.title = 'Title must be at least 5 characters';
    if (!form.category) e.category = 'Please select a category';
    if (!form.date) e.date = 'Date is required';
    else {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (new Date(form.date) < today) e.date = 'Date must be today or in the future';
    }
    if (!form.time) e.time = 'Time is required';
    if (!form.location.trim()) e.location = 'Location is required';
    if (!form.description.trim() || form.description.length < 20) e.description = 'Description must be at least 20 characters';
    if (!form.organizerName.trim()) e.organizerName = 'Organizer name is required';
    if (!form.contactEmail.trim() || !/^\S+@\S+\.\S+$/.test(form.contactEmail)) e.contactEmail = 'Valid email is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return; }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!isAuth) { router.push('/login'); return; }
    if (!validate()) { toast.error('Please fix the errors below'); return; }

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append('image', image);
      const res = await createEvent(fd);
      toast.success('Event submitted successfully! 🎉');
      router.push(`/events/${res.data.event._id}`);
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Failed to submit event');
    } finally {
      setLoading(false);
    }
  };

  if (!isAuth) return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-6 p-4">
      <div className="text-6xl">🔐</div>
      <h2 className="font-heading text-2xl font-bold text-gray-800 dark:text-white">Login Required</h2>
      <p className="text-gray-500 text-center">You need to be logged in to submit an event.</p>
      <div className="flex gap-3">
        <Link href="/login" className="btn-primary">Login</Link>
        <Link href="/register" className="btn-outline">Register</Link>
      </div>
    </div>
  );

  return (
    <>
      <Head><title>Submit Event – LocalVibe</title></Head>

      <div className="bg-gradient-to-r from-blue-700 to-purple-700 pt-20 pb-10">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h1 className="font-heading text-4xl font-bold text-white mb-2">Submit Your Event</h1>
          <p className="text-white/70">Share your event with the local community</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <form onSubmit={handleSubmit} className="card p-6 sm:p-10 space-y-6">

          {/* Title */}
          <FormField label="Event Title *" icon={FiFileText} error={errors.title}>
            <input name="title" value={form.title} onChange={handleChange}
              placeholder="e.g. Annual Tech Fest 2025"
              className={`input-field ${errors.title ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
          </FormField>

          {/* Category */}
          <FormField label="Category *" icon={FiTag} error={errors.category}>
            <select name="category" value={form.category} onChange={handleChange}
              className={`input-field ${errors.category ? 'border-red-400 ring-1 ring-red-400' : ''}`}>
              <option value="">-- Select Category --</option>
              {CATEGORIES.map(c => <option key={c}>{c}</option>)}
            </select>
          </FormField>

          {/* Date & Time */}
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Date *" icon={FiCalendar} error={errors.date}>
              <input type="date" name="date" value={form.date} onChange={handleChange}
                className={`input-field ${errors.date ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
            </FormField>
            <FormField label="Time *" icon={FiClock} error={errors.time}>
              <input type="time" name="time" value={form.time} onChange={handleChange}
                className={`input-field ${errors.time ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
            </FormField>
          </div>

          {/* Location */}
          <FormField label="Location *" icon={FiMapPin} error={errors.location}>
            <input name="location" value={form.location} onChange={handleChange}
              placeholder="e.g. City Community Hall, Munger"
              className={`input-field ${errors.location ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
          </FormField>

          {/* Description */}
          <FormField label="Description *" icon={FiFileText} error={errors.description}>
            <textarea name="description" value={form.description} onChange={handleChange}
              rows={5} placeholder="Describe your event in detail..."
              className={`input-field resize-none ${errors.description ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
            <p className="text-xs text-gray-400 mt-1">{form.description.length}/2000 characters</p>
          </FormField>

          {/* Image Upload */}
          <div>
            <label className="label">Event Image (optional)</label>
            {preview ? (
              <div className="relative rounded-xl overflow-hidden border border-gray-200 dark:border-gray-700">
                <img src={preview} alt="Preview" className="w-full h-48 object-cover" />
                <button type="button" onClick={() => { setImage(null); setPreview(''); }}
                  className="absolute top-2 right-2 w-8 h-8 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-colors shadow-md">
                  <FiX />
                </button>
              </div>
            ) : (
              <div
                onClick={() => fileRef.current.click()}
                className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8 text-center cursor-pointer hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all">
                <FiUpload className="text-3xl text-gray-400 mx-auto mb-2" />
                <p className="text-sm text-gray-500 dark:text-gray-400">Click to upload image</p>
                <p className="text-xs text-gray-400 mt-1">JPG, PNG, WebP — Max 5MB</p>
              </div>
            )}
            <input ref={fileRef} type="file" accept="image/*" onChange={handleImage} className="hidden" />
          </div>

          {/* Organizer & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FormField label="Organizer Name *" icon={FiUser} error={errors.organizerName}>
              <input name="organizerName" value={form.organizerName} onChange={handleChange}
                placeholder="Your name or org name"
                className={`input-field ${errors.organizerName ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
            </FormField>
            <FormField label="Contact Email *" icon={FiMail} error={errors.contactEmail}>
              <input type="email" name="contactEmail" value={form.contactEmail} onChange={handleChange}
                placeholder="contact@example.com"
                className={`input-field ${errors.contactEmail ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
            </FormField>
          </div>

          {/* Submit */}
          <button type="submit" disabled={loading}
            className="w-full btn-primary py-3.5 text-base flex items-center justify-center gap-2 disabled:opacity-60">
            {loading ? <><div className="w-5 h-5 spinner" /> Submitting...</> : '🚀 Submit Event'}
          </button>
        </form>
      </div>
    </>
  );
}

function FormField({ label, icon: Icon, error, children }) {
  return (
    <div>
      <label className="label flex items-center gap-1.5">
        {Icon && <Icon className="text-blue-500 text-sm" />} {label}
      </label>
      {children}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}
