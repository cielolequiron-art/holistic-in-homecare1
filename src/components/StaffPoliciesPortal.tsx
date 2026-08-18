import React, { useState, useEffect } from 'react';
import { 
  Shield, Lock, Search, CheckCircle2, Clock, ChevronRight, LogOut, Check, Mail, Key, Printer, AlertTriangle, UserCheck
} from 'lucide-react';
import { POLICIES_DATA, PolicyItem } from '../data/policiesData';
import { staffGoogleLogin, staffEmailLogin, staffCreateAccount, staffLogout, subscribeAuth } from '../utils/staffAuth';
import { User } from 'firebase/auth';
import { doc, onSnapshot, collection, query, where } from 'firebase/firestore';
import { db } from '../firebase';
import { AdminPanel } from './AdminPanel';

export const StaffPoliciesPortal: React.FC<{ setActiveSection: (section: string) => void }> = ({ setActiveSection }) => {
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userRole, setUserRole] = useState<string>('');
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [selectedRole, setSelectedRole] = useState('staff');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedPolicy, setSelectedPolicy] = useState<any | null>(null);
  const [acknowledgedPolicies, setAcknowledgedPolicies] = useState<Record<string, boolean>>({});
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  // Firestore documents
  const [dbDocuments, setDbDocuments] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = subscribeAuth((user) => {
      setFirebaseUser(user);
      if (user) {
        // Super admin check via email
        if (user.email === 'cielolequiron@gmail.com' || user.email?.toLowerCase() === 'holistic@holisticinhomecare.com.au') {
          setUserRole('admin');
        } else {
          // Listen to user document for role
          const unsubDoc = onSnapshot(doc(db, 'users', user.uid), (snap) => {
            if (snap.exists()) {
              setUserRole(snap.data().role || 'user');
            }
          });
          return () => unsubDoc();
        }
      } else {
        setUserRole('');
      }
    });

    const savedAcks = localStorage.getItem('hihc_staff_acks');
    if (savedAcks) {
      try { setAcknowledgedPolicies(JSON.parse(savedAcks)); } catch (e) {}
    }

    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    let unsubDocs = () => {};
    if (userRole === 'admin') {
      unsubDocs = onSnapshot(collection(db, 'documents'), (snap) => {
        setDbDocuments(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }, (err) => {
        console.error("Documents listener error:", err);
      });
    } else if (userRole === 'staff') {
      const q = query(collection(db, 'documents'), where('sharedWithStaff', '==', true));
      unsubDocs = onSnapshot(q, (snap) => {
        setDbDocuments(snap.docs.map(d => ({ id: d.id, ...d.data() })));
      }, (err) => {
        console.error("Documents listener error:", err);
      });
    } else {
      setDbDocuments([]); // Clear if not authorized
    }
    return () => {
      unsubDocs();
    };
  }, [userRole]);

  const handleEmailAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setLoading(true);
    try {
      if (authMode === 'signup') {
        await staffCreateAccount(email, password, selectedRole);
        setSuccessMsg('Account successfully created!');
      } else {
        await staffEmailLogin(email, password);
        setSuccessMsg('Successfully logged in!');
      }
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleAuth = async () => {
    setErrorMsg(null);
    setLoading(true);
    try {
      await staffGoogleLogin();
      setSuccessMsg('Successfully logged in via Google!');
      setTimeout(() => setSuccessMsg(null), 4000);
    } catch (err: any) {
      setErrorMsg(err.message || 'Google Sign-In failed.');
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = async () => {
    try {
      await staffLogout();
      setSelectedPolicy(null);
      setSuccessMsg('Logged out successfully.');
      setTimeout(() => setSuccessMsg(null), 3000);
    } catch (err: any) {
      console.error(err);
    }
  };

  const handleAcknowledge = (policyId: string) => {
    const updated = { ...acknowledgedPolicies, [policyId]: true };
    setAcknowledgedPolicies(updated);
    localStorage.setItem('hihc_staff_acks', JSON.stringify(updated));
    setSuccessMsg('Policy acknowledged.');
    setTimeout(() => setSuccessMsg(null), 4000);
  };

  const categories = ['All', 'Clinical Governance', 'Client Safety', 'Support at Home Operations', 'Emergency & Incident', 'Human Resources', 'Admin Uploads'];

  // Combine static policies and dynamic firestore documents
  const allPolicies = [
    ...POLICIES_DATA,
    ...dbDocuments.map(doc => ({
      id: doc.id,
      title: doc.title,
      summary: doc.content,
      category: 'Admin Uploads',
      version: '1.0',
      lastUpdated: doc.createdAt?.toDate ? doc.createdAt.toDate().toLocaleDateString() : new Date().toLocaleDateString(),
      author: 'Administration',
      mandatoryRead: false,
      content: [doc.content],
      url: doc.url
    }))
  ];

  const filteredPolicies = allPolicies.filter((p) => {
    const matchesSearch = p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          p.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCat = selectedCategory === 'All' || p.category === selectedCategory;
    return matchesSearch && matchesCat;
  });

  const acknowledgedCount = Object.values(acknowledgedPolicies).filter(Boolean).length;

  return (
    <div className="max-w-7xl mx-auto px-5 py-8 space-y-8 bg-[#F8F5F0] min-h-screen">
      {/* Standalone Dashboard Top Bar (Website menu is hidden on dashboard) */}
      <div className="flex items-center justify-between bg-white px-6 py-4 rounded-2xl border border-slate-200 shadow-sm">
        <button
          onClick={() => setActiveSection('home')}
          className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer"
        >
          ← Back to Website
        </button>
        <div className="flex items-center gap-3">
          {firebaseUser ? (
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-600 hidden sm:inline">{firebaseUser.email}</span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              >
                <LogOut className="w-4 h-4" /> Log out
              </button>
            </div>
          ) : (
            <span className="text-xs font-bold text-emerald-800 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200">
              Secure Dashboard & Portal
            </span>
          )}
        </div>
      </div>

      {/* Top Hero Banner */}
      <div className="bg-[#1C3A2F] text-white rounded-3xl p-8 sm:p-10 shadow-2xl relative overflow-hidden border border-emerald-500/20">
        <div className="absolute -right-10 -bottom-10 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-semibold">
            <Shield className="w-4 h-4" /> Internal Staff Portal & Clinical Governance
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif">
            Policies & Procedures Knowledge Hub
          </h1>
          <p className="text-emerald-100 text-sm sm:text-base leading-relaxed font-sans">
            Access up-to-date clinical guidelines, operating procedures, and safety standards for all team members.
          </p>
        </div>
      </div>

      {successMsg && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>{successMsg}</span>
          </div>
          <button onClick={() => setSuccessMsg(null)} className="text-emerald-600 hover:text-emerald-900 font-bold text-xs">Dismiss</button>
        </div>
      )}

      {errorMsg && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-rose-600 shrink-0" />
            <span>{errorMsg}</span>
          </div>
          <button onClick={() => setErrorMsg(null)} className="text-rose-600 hover:text-rose-900 font-bold text-xs">Dismiss</button>
        </div>
      )}

      {!firebaseUser ? (
        <div className="bg-[#FAF5ED] rounded-3xl border border-[#E6E0D5] shadow-xl p-8 sm:p-12 max-w-xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 bg-[#1C3A2F]/10 text-[#1C3A2F] rounded-2xl flex items-center justify-center mx-auto shadow-inner">
              <Lock className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 font-serif">
              {authMode === 'signin' ? 'Portal Secure Login' : 'Create Account'}
            </h3>
            <p className="text-sm text-slate-600 leading-relaxed font-sans">
              Sign in or create an account to access internal resources.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1.5 rounded-2xl">
            <button
              type="button"
              onClick={() => setAuthMode('signin')}
              className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                authMode === 'signin' ? 'bg-[#1C3A2F] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => setAuthMode('signup')}
              className={`py-2.5 rounded-xl text-xs font-bold transition-all ${
                authMode === 'signup' ? 'bg-[#1C3A2F] text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Create Account
            </button>
          </div>

          <button
            type="button"
            onClick={handleGoogleAuth}
            disabled={loading}
            className="w-full py-3.5 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-800 font-bold text-xs sm:text-sm shadow-xs transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M23.745 12.27c-.07-.8-.63-1.5-1.42-1.77h-10.32v4.58h5.92c-.26 1.38-1.04 2.56-2.22 3.35v2.78h3.59c2.1-1.93 3.31-4.77 3.31-8.14z"/>
              <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.59-2.78c-1.08.73-2.46 1.16-4.34 1.16-3.33 0-6.15-2.25-7.16-5.28H1.1v2.86C3.11 21.23 7.21 24 12 24z"/>
              <path fill="#FBBC05" d="M4.84 14.19c-.25-.73-.39-1.52-.39-2.34s.14-1.61.39-2.34V6.65H1.1C.4 8.05 0 9.64 0 11.85s.4 3.8 1.1 5.2l3.74-2.86z"/>
              <path fill="#EA4335" d="M12 4.75c1.76 0 3.35.61 4.6 1.81l3.45-3.45C17.95 1.19 15.24 0 12 0 7.21 0 3.11 2.77 1.1 6.65l3.74 2.86c1.01-3.03 3.83-5.28 7.16-5.28z"/>
            </svg>
            Continue with Google
          </button>

          <div className="relative flex py-1 items-center">
            <div className="flex-grow border-t border-slate-200"></div>
            <span className="flex-shrink mx-4 text-xs text-slate-400 uppercase font-semibold">Or with email</span>
            <div className="flex-grow border-t border-slate-200"></div>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Email</label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="email"
                  required
                  placeholder="e.g. name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1C3A2F]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">Password</label>
              <div className="relative">
                <Key className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#1C3A2F]"
                />
              </div>
            </div>

            

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-2xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider"
            >
              {loading ? 'Processing...' : (authMode === 'signin' ? 'Sign In to Portal' : 'Create Account')}
            </button>
          </form>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Top Info Banner */}
          <div className="bg-[#FAF5ED] rounded-3xl border border-[#E6E0D5] shadow-sm p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 bg-[#1C3A2F] text-white rounded-2xl flex items-center justify-center font-bold text-xl shadow-inner font-serif">
                {firebaseUser.email ? firebaseUser.email[0].toUpperCase() : 'U'}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-3">
                  <h3 className="text-xl font-bold text-slate-900 font-serif">
                    {firebaseUser.displayName || firebaseUser.email?.split('@')[0]}
                  </h3>
                  <span className="bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200 font-sans uppercase">
                    Role: {userRole || 'Pending'}
                  </span>
                </div>
                <p className="text-xs text-slate-500 flex items-center gap-4 font-sans">
                  <span>Email: <strong className="text-slate-700">{firebaseUser.email}</strong></span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 w-full md:w-auto justify-end">
              <button
                onClick={handleLogout}
                className="px-4 py-3 rounded-2xl text-xs font-semibold text-rose-600 bg-rose-50 hover:bg-rose-100 transition-colors flex items-center gap-2 shadow-xs cursor-pointer"
              >
                <LogOut className="w-4 h-4" /> Log Out
              </button>
            </div>
          </div>

          {/* Render Admin Panel if role is admin */}
          {userRole === 'admin' && (
            <AdminPanel currentUserUid={firebaseUser.uid} />
          )}

          {/* Search & Category Filter */}
          <div className="bg-[#FAF5ED] rounded-3xl border border-[#E6E0D5] shadow-sm p-6 space-y-6">
            <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
              <div className="relative w-full md:w-96">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search policies & documents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-2xl border border-[#E6E0D5] text-xs focus:outline-none focus:ring-2 focus:ring-[#1C3A2F]"
                />
              </div>

              <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
                      selectedCategory === cat
                        ? 'bg-[#1C3A2F] text-white shadow-sm'
                        : 'bg-white border border-[#E6E0D5] text-slate-600 hover:bg-slate-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Policies Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(userRole === 'admin' || userRole === 'staff') ? filteredPolicies.map((policy) => {
                const isAck = acknowledgedPolicies[policy.id];
                return (
                  <div
                    key={policy.id}
                    onClick={() => setSelectedPolicy(policy)}
                    className="bg-white rounded-2xl border border-[#E6E0D5] hover:border-emerald-500 transition-all shadow-sm hover:shadow-md p-6 flex flex-col justify-between cursor-pointer group relative overflow-hidden"
                  >
                    {policy.mandatoryRead && (
                      <div className="absolute top-0 right-0 bg-amber-500 text-white text-[10px] font-bold px-3 py-1 rounded-bl-xl shadow-xs">
                        Mandatory
                      </div>
                    )}

                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="bg-emerald-50 text-emerald-800 text-[11px] font-bold px-2.5 py-1 rounded-lg border border-emerald-200">
                          {policy.category}
                        </span>
                      </div>

                      <h4 className="font-bold text-slate-900 group-hover:text-[#1C3A2F] transition-colors text-base line-clamp-2 font-serif">
                        {policy.title}
                      </h4>

                      <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-sans">
                        {policy.summary}
                      </p>
                    </div>

                    <div className="pt-6 border-t border-slate-100 mt-6 flex items-center justify-between">
                      <div className="flex items-center gap-1.5 text-xs">
                        {isAck ? (
                          <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-full">
                            <Check className="w-3.5 h-3.5" /> Read
                          </span>
                        ) : (
                          <span className="text-slate-400 flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" /> Pending
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-bold text-[#1C3A2F] group-hover:translate-x-1 transition-transform flex items-center gap-1">
                        View <ChevronRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                );
              }) : (
                <div className="col-span-full py-12 text-center text-slate-500 text-sm">
                  Your account does not have sufficient privileges to view documents. Please contact an administrator to update your role to "staff".
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Policy Detail Modal */}
      {selectedPolicy && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FAF5ED] rounded-3xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in duration-200">
            <div className="flex items-center justify-between border-b border-[#E6E0D5] pb-4 sticky top-0 bg-[#FAF5ED] z-10">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-emerald-200">
                    {selectedPolicy.category}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 font-serif">{selectedPolicy.title}</h3>
              </div>
              <button
                onClick={() => setSelectedPolicy(null)}
                className="text-slate-400 hover:text-slate-700 font-bold text-lg p-2 cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm text-slate-700 font-sans">
              <div className="bg-white border border-[#E6E0D5] rounded-2xl p-4 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
                <div><span className="font-semibold text-slate-900">Author:</span> {selectedPolicy.author}</div>
                <div><span className="font-semibold text-slate-900">Last Reviewed:</span> {selectedPolicy.lastUpdated}</div>
              </div>

              {selectedPolicy.url && (
                <a href={selectedPolicy.url} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-700 font-bold text-xs rounded-xl border border-emerald-200 hover:bg-emerald-100 transition-colors">
                  <Printer className="w-4 h-4" /> Open Attached File
                </a>
              )}

              <div className="space-y-3 pt-2">
                <h4 className="font-bold text-slate-900 text-sm font-serif">Document Overview</h4>
                <p className="leading-relaxed text-slate-600 bg-white p-4 rounded-xl border border-[#E6E0D5]">
                  {selectedPolicy.summary}
                </p>
              </div>

              {selectedPolicy.content && selectedPolicy.content.length > 0 && (
                <div className="space-y-3 pt-2">
                  <h4 className="font-bold text-slate-900 text-sm font-serif">Content Details</h4>
                  <div className="space-y-3">
                    {selectedPolicy.content.map((paragraph: string, idx: number) => (
                      <div key={idx} className="flex gap-3 text-xs leading-relaxed text-slate-700 bg-white p-3.5 rounded-xl border border-[#E6E0D5]">
                        <div className="font-bold text-[#1C3A2F] shrink-0">•</div>
                        <div>{paragraph}</div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#E6E0D5] pt-6 flex items-center justify-between gap-4">
              <button onClick={() => window.print()} className="px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-white border border-[#E6E0D5] hover:bg-slate-50 flex items-center gap-2 cursor-pointer">
                <Printer className="w-4 h-4" /> Print
              </button>

              {acknowledgedPolicies[selectedPolicy.id] ? (
                <span className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Acknowledged
                </span>
              ) : (
                <button
                  onClick={() => handleAcknowledge(selectedPolicy.id)}
                  className="px-5 py-2.5 rounded-xl text-xs font-bold text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow-md flex items-center gap-2 cursor-pointer uppercase tracking-wider"
                >
                  <CheckCircle2 className="w-4 h-4" /> I Have Read & Acknowledge
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
