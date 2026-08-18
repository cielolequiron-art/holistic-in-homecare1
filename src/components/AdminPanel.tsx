import React, { useState, useEffect } from 'react';
import { db, storage } from '../firebase';
import { collection, doc, deleteDoc, setDoc, addDoc, onSnapshot, serverTimestamp } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';
import { Trash2, Link as LinkIcon, Upload, Loader2 } from 'lucide-react';

export const AdminPanel = ({ currentUserUid }: { currentUserUid: string }) => {
  const [users, setUsers] = useState<any[]>([]);
  const [documents, setDocuments] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'users' | 'documents'>('users');

  // Form states
  const [newDocTitle, setNewDocTitle] = useState('');
  const [newDocContent, setNewDocContent] = useState('');
  const [newDocShared, setNewDocShared] = useState(true);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  
  useEffect(() => {
    const unsubUsers = onSnapshot(collection(db, 'users'), (snap) => {
      setUsers(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }, (err) => console.error("Admin Users Listener:", err));
    
    const unsubDocs = onSnapshot(collection(db, 'documents'), (snap) => {
      setDocuments(snap.docs.map(d => ({ id: d.id, ...d.data() })));
    }, (err) => console.error("Admin Docs Listener:", err));
    
    return () => { unsubUsers(); unsubDocs(); };
  }, []);

  const handleUpdateRole = async (userId: string, newRole: string) => {
    try {
      const user = users.find(u => u.id === userId);
      if(!user) return;
      await setDoc(doc(db, 'users', userId), { ...user, role: newRole, updatedAt: serverTimestamp() });
    } catch(err) {
      alert("Error updating role");
    }
  };

  const handleDeleteUser = async (userId: string) => {
    if(!confirm("Delete user?")) return;
    try {
      await deleteDoc(doc(db, 'users', userId));
    } catch(err) {
      alert("Error deleting user");
    }
  };

  const handleAddDocument = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDocTitle || !newDocContent) return;
    
    setIsUploading(true);
    try {
      let fileUrl = '';
      if (selectedFile) {
        // Upload to Firebase Storage
        const fileRef = ref(storage, `documents/${Date.now()}_${selectedFile.name}`);
        const snapshot = await uploadBytes(fileRef, selectedFile);
        fileUrl = await getDownloadURL(snapshot.ref);
      }

      const docData: any = {
        title: newDocTitle,
        content: newDocContent,
        uploadedBy: currentUserUid,
        sharedWithStaff: newDocShared,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      };
      
      if (fileUrl) {
        docData.url = fileUrl;
      }

      await addDoc(collection(db, 'documents'), docData);
      setNewDocTitle('');
      setNewDocContent('');
      setNewDocShared(true);
      setSelectedFile(null);
      alert("Document added successfully");
    } catch(err: any) {
      console.error(err);
      if (err.code === 'storage/unauthorized') {
        alert("Permission denied to upload to Firebase Storage. Ensure Storage is enabled in the Firebase Console and security rules allow uploads.");
      } else {
        alert("Failed to add document: " + err.message);
      }
    } finally {
      setIsUploading(false);
    }
  };

  const handleToggleShare = async (docId: string, currentStatus: boolean) => {
    try {
      await setDoc(doc(db, 'documents', docId), { sharedWithStaff: !currentStatus, updatedAt: serverTimestamp() }, { merge: true });
    } catch(err) {
      alert("Error updating document visibility");
    }
  };

  const handleDeleteDoc = async (docId: string) => {
    if(!confirm("Delete document?")) return;
    try {
      await deleteDoc(doc(db, 'documents', docId));
    } catch(err) {
      alert("Error deleting document");
    }
  };

  return (
    <div className="bg-white rounded-3xl border border-[#E6E0D5] shadow-sm p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <h2 className="text-xl font-bold text-slate-900 font-serif">Admin Dashboard</h2>
        <div className="flex gap-2 bg-slate-100 p-1 rounded-xl">
          <button onClick={() => setActiveTab('users')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'users' ? 'bg-[#1C3A2F] text-white' : 'text-slate-600'}`}>Manage Users</button>
          <button onClick={() => setActiveTab('documents')} className={`px-4 py-2 rounded-lg text-xs font-bold ${activeTab === 'documents' ? 'bg-[#1C3A2F] text-white' : 'text-slate-600'}`}>Manage Documents</button>
        </div>
      </div>

      {activeTab === 'users' && (
        <div className="space-y-4">
          <h3 className="font-bold text-slate-800 text-sm">System Users</h3>
          <div className="grid gap-3">
            {users.map(u => (
              <div key={u.id} className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200">
                <div>
                  <div className="font-bold text-sm text-slate-900">{u.name || 'Unnamed'}</div>
                  <div className="text-xs text-slate-500">{u.email}</div>
                </div>
                <div className="flex items-center gap-3">
                  <select value={u.role} onChange={e => handleUpdateRole(u.id, e.target.value)} className="px-3 py-1.5 rounded-lg border border-slate-300 text-xs bg-white">
                    <option value="staff">Staff</option>
                    <option value="admin">Admin</option>
                  </select>
                  <button onClick={() => handleDeleteUser(u.id)} className="p-2 text-rose-500 hover:bg-rose-50 rounded-lg">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'documents' && (
        <div className="space-y-6">
          <form onSubmit={handleAddDocument} className="bg-slate-50 p-5 rounded-2xl border border-slate-200 space-y-4">
            <h3 className="font-bold text-slate-800 text-sm flex items-center gap-2">
              <Upload className="w-4 h-4 text-emerald-600" /> Upload New Policy/Document
            </h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Title</label>
                <input required value={newDocTitle} onChange={e => setNewDocTitle(e.target.value)} placeholder="e.g. Employee Handbook 2026" className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>
              
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Description / Content</label>
                <textarea required value={newDocContent} onChange={e => setNewDocContent(e.target.value)} placeholder="Summary or full text content..." className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg h-24 focus:ring-2 focus:ring-emerald-500 outline-none" />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Attach File (PDF, Image, etc.) - Optional</label>
                <input 
                  type="file" 
                  onChange={e => setSelectedFile(e.target.files ? e.target.files[0] : null)}
                  className="w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-xs file:font-semibold file:bg-emerald-50 file:text-emerald-700 hover:file:bg-emerald-100"
                />
              </div>
              <div className="flex items-center gap-3 p-4 bg-emerald-50 border-2 border-emerald-300 rounded-xl shadow-xs">
                <input 
                  type="checkbox" 
                  id="share-with-staff"
                  checked={newDocShared} 
                  onChange={e => setNewDocShared(e.target.checked)} 
                  className="w-5 h-5 rounded text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                />
                <label htmlFor="share-with-staff" className="text-xs font-extrabold text-emerald-900 cursor-pointer select-none">
                  ✓ Share this document with Staff members immediately (Visible in Staff Portal)
                </label>
              </div>
            </div>

            <button disabled={isUploading} type="submit" className="px-5 py-2.5 bg-[#1C3A2F] text-white rounded-lg text-xs font-bold hover:bg-emerald-800 transition-colors flex items-center gap-2">
              {isUploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {isUploading ? 'Uploading & Saving...' : 'Save Document'}
            </button>
          </form>

          <div className="grid gap-3">
            <h3 className="font-bold text-slate-800 text-sm">Uploaded Documents</h3>
            {documents.map(d => (
              <div key={d.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-200 gap-4">
                <div className="space-y-1 flex-1">
                  <div className="font-bold text-sm text-slate-900 flex items-center gap-2">
                    {d.title}
                    {d.url && (
                      <a href={d.url} target="_blank" rel="noreferrer" className="text-emerald-600 hover:text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded text-[10px] uppercase font-bold flex items-center gap-1 border border-emerald-200">
                        <LinkIcon className="w-3 h-3" /> Attached File
                      </a>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 line-clamp-2">{d.content}</div>
                </div>
                <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
                  <button 
                    onClick={() => handleToggleShare(d.id, !!d.sharedWithStaff)} 
                    className={`px-3 py-1.5 rounded-lg text-[10px] font-bold border transition-colors ${d.sharedWithStaff ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200'}`}
                  >
                    {d.sharedWithStaff ? 'Shared with Staff' : 'Hidden from Staff'}
                  </button>
                  <button onClick={() => handleDeleteDoc(d.id)} className="p-2 text-rose-500 hover:bg-rose-50 border border-transparent hover:border-rose-200 rounded-lg transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
            {documents.length === 0 && (
              <div className="text-center py-6 text-slate-500 text-sm">No documents found.</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
