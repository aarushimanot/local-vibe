import Head from 'next/head';
import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { registerUser } from '../utils/api';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';
import { FiUser, FiMail, FiLock, FiEye, FiEyeOff, FiMapPin, FiCheck, FiCalendar, FiUsers } from 'react-icons/fi';

const ROLES = [
  {
    id: 'user',
    label: 'Attendee',
    icon: FiUsers,
    desc: 'Browse, book & attend events near you',
    color: 'from-blue-500 to-indigo-600',
    activeBorder: 'border-blue-500 ring-2 ring-blue-500/40',
  },
  {
    id: 'organiser',
    label: 'Organiser',
    icon: FiCalendar,
    desc: 'Create & manage your own events',
    color: 'from-purple-500 to-pink-600',
    activeBorder: 'border-purple-500 ring-2 ring-purple-500/40',
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const { login } = useAuth();
  const [selectedRole, setSelectedRole] = useState('user');
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const passwordStrength = (p) => {
    if (!p) return 0;
    let s = 0;
    if (p.length >= 6) s++;
    if (p.length >= 10) s++;
    if (/[A-Z]/.test(p)) s++;
    if (/[0-9]/.test(p)) s++;
    if (/[^A-Za-z0-9]/.test(p)) s++;
    return s;
  };

  const strength = passwordStrength(form.password);
  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong', 'Very Strong'][strength];
  const strengthColor = ['', 'bg-red-400', 'bg-orange-400', 'bg-yellow-400', 'bg-green-400', 'bg-emerald-500'][strength];

  const validate = () => {
    const e = {};
    if (!form.name.trim() || form.name.length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.email || !/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Valid email required';
    if (!form.password || form.password.length < 6) e.password = 'Password must be 6+ characters';
    if (form.password !== form.confirmPassword) e.confirmPassword = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }));
    if (errors[e.target.name]) setErrors(prev => ({ ...prev, [e.target.name]: '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const { confirmPassword, ...data } = form;
      const res = await registerUser({ ...data, role: selectedRole });
      login(res.data.user, res.data.token);
      toast.success(`Welcome to LocalVibe, ${res.data.user.name}! 🎉`);
      const role = res.data.user.role;
      if (role === 'organiser') router.push('/organiser/dashboard');
      else router.push('/');
    } catch (err) {
      const msg = err?.response?.data?.message || 'Registration failed';
      toast.error(msg);
      if (msg.toLowerCase().includes('email')) setErrors({ email: msg });
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Head><title>Register – LocalVibe</title></Head>
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950 px-4 py-16">
        <div className="w-full max-w-lg">

          {/* Logo */}
          <div className="text-center mb-8">
            <Link href="/" className="inline-flex items-center gap-2 group">
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                <FiMapPin className="text-white text-xl" />
              </div>
            </Link>
            <h1 className="font-heading text-3xl font-bold text-gray-900 dark:text-white mt-4 mb-1">Create Account</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">Join LocalVibe — choose how you want to participate</p>
          </div>

          <div className="card p-8">

            {/* Role Selector */}
            <div className="mb-6">
              <p className="label mb-3">I am joining as a...</p>
              <div className="grid grid-cols-2 gap-3">
                {ROLES.map((r) => {
                  const Icon = r.icon;
                  const isActive = selectedRole === r.id;
                  return (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setSelectedRole(r.id)}
                      className={`relative flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-all duration-200 text-left
                        ${isActive
                          ? `${r.activeBorder} bg-white dark:bg-gray-800`
                          : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600 bg-white dark:bg-gray-800/50'
                        }`}
                    >
                      {isActive && (
                        <span className="absolute top-2 right-2">
                          <FiCheck className="text-green-500 w-4 h-4" />
                        </span>
                      )}
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${r.color} flex items-center justify-center shadow`}>
                        <Icon className="text-white w-5 h-5" />
                      </div>
                      <div>
                        <p className="font-semibold text-sm text-gray-900 dark:text-white">{r.label}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{r.desc}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Name */}
              <div>
                <label className="label">Full Name</label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input name="name" value={form.name} onChange={handleChange} placeholder="Your full name"
                    className={`input-field pl-10 ${errors.name ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
                </div>
                {errors.name && <p className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="label">Email Address</label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com"
                    className={`input-field pl-10 ${errors.email ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
                </div>
                {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              {/* Password */}
              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type={showPass ? 'text' : 'password'} name="password" value={form.password} onChange={handleChange}
                    placeholder="Min 6 characters"
                    className={`input-field pl-10 pr-10 ${errors.password ? 'border-red-400 ring-1 ring-red-400' : ''}`} />
                  <button type="button" onClick={() => setShowPass(s => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                    {showPass ? <FiEyeOff /> : <FiEye />}
                  </button>
                </div>
                {errors.password && <p className="text-xs text-red-500 mt-1">{errors.password}</p>}
                {form.password && (
                  <div className="mt-2">
                    <div className="flex gap-1 mb-1">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className={`h-1.5 flex-1 rounded-full transition-all ${i <= strength ? strengthColor : 'bg-gray-200 dark:bg-gray-700'}`} />
                      ))}
                    </div>
                    <p className={`text-xs font-medium ${strengthColor.replace('bg-', 'text-')}`}>{strengthLabel}</p>
                  </div>
                )}
              </div>

              {/* Confirm Password */}
              <div>
                <label className="label">Confirm Password</label>
                <div className="relative">
                  <FiLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                  <input type={showConfirm ? 'text' : 'password'} name="confirmPassword" value={form.confirmPassword} onChange={handleChange}
                    placeholder="Repeat your password"
                    className={`input-field pl-10 pr-10 ${errors.confirmPassword ? 'border-red-400 ring-1 ring-red-400' : form.confirmPassword && form.password === form.confirmPassword ? 'border-green-400 ring-1 ring-green-400' : ''}`} />
                  <button type="button" onClick={() => setShowConfirm(s => !s)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors">
                    {showConfirm ? <FiEyeOff /> : <FiEye />}
                  </button>
                  {form.confirmPassword && form.password === form.confirmPassword && (
                    <FiCheck className="absolute right-10 top-1/2 -translate-y-1/2 text-green-500" />
                  )}
                </div>
                {errors.confirmPassword && <p className="text-xs text-red-500 mt-1">{errors.confirmPassword}</p>}
              </div>

              <button type="submit" disabled={loading}
                className="w-full btn-primary py-3 text-base disabled:opacity-60 flex items-center justify-center gap-2">
                {loading ? <><div className="w-5 h-5 spinner" /> Creating account...</> : 'Create Account'}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Already have an account?{' '}
                <Link href="/login" className="text-blue-600 dark:text-blue-400 font-semibold hover:underline">
                  Sign in
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
