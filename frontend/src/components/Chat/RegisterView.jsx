import React from 'react';

const RegisterView = ({ userData, handleInputChange, registerUser }) => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-brand-50 to-brand-100 flex items-center justify-center p-4">
            
            <div className="bg-white/80 backdrop-blur-lg p-8 sm:p-10 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] max-w-sm w-full border border-white">
                
                <div className="text-center mb-8">
                    <div className="w-16 h-16 bg-brand-600 rounded-2xl mx-auto mb-4 flex items-center justify-center shadow-lg transform -rotate-3">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
                        </svg>
                    </div>
                    <h1 className="text-2xl font-extrabold text-gray-900 tracking-tight">Bhasha Connect</h1>
                    <p className="text-gray-500 text-sm mt-2">Speak your language, globaly.</p>
                </div>

                <div className="space-y-4">
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 ml-1">Username</label>
                        <input
                            name="username"
                            placeholder="e.g. Umer"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium"
                            value={userData.username}
                            onChange={handleInputChange}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1 ml-1">Room ID</label>
                        <input
                            name="roomKey"
                            placeholder="e.g. 101"
                            className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all font-medium"
                            value={userData.roomKey}
                            onChange={handleInputChange}
                            onKeyDown={(e) => e.key === 'Enter' && registerUser()}
                        />
                    </div>

                    <button
                        onClick={registerUser}
                        className="w-full py-3.5 mt-2 bg-brand-600 text-white rounded-xl font-bold shadow-lg shadow-brand-500/30 hover:bg-brand-700 hover:shadow-brand-500/40 hover:-translate-y-0.5 transition-all duration-200"
                    >
                        Join Conversation
                    </button>
                </div>
            </div>
        </div>
    );
};

export default RegisterView;