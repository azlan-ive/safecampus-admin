import React, { useState } from 'react';
import { signInWithPopup } from 'firebase/auth';
import { ref, update } from 'firebase/database';
import { auth, googleProvider, db } from '../services/firebase';
import { useNavigate } from 'react-router-dom';

export default function Login() {
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleGoogleLogin = async () => {
        setError('');
        try {
            const result = await signInWithPopup(auth, googleProvider);
            const user = result.user;

            // Save user to Realtime Database (Web Admins go to 'admins' node)
            const userRef = ref(db, 'admins/' + user.uid);
            await update(userRef, {
                username: user.displayName,
                email: user.email,
                role: 'admin',
                last_login: new Date().toISOString()
            });

            navigate('/');
        } catch (err) {
            setError('Failed to sign in with Google.');
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-purple-50">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-purple-100">
                <div className="text-center mb-8">
                    <h2 className="text-3xl font-bold text-gray-900">SafeCampus</h2>
                    <p className="text-purple-600 font-medium">Admin Dashboard</p>
                </div>

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
                        {error}
                    </div>
                )}

                <div className="space-y-4 mb-6">
                    <button
                        onClick={handleGoogleLogin}
                        className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-semibold py-3 rounded-lg transition-all shadow-sm"
                    >
                        <img src="https://www.gstatic.com/firebasejs/ui/2.0.0/images/auth/google.svg" className="w-5 h-5" alt="Google" />
                        Sign in with Google
                    </button>
                </div>
            </div>
        </div>
    );
}
