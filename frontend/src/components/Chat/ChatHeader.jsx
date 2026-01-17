import React from 'react';

const languages = [
    { code: 'en', name: 'English', flag: '🇬🇧' },
    { code: 'hi', name: 'Hindi (हिंदी)', flag: '🇮🇳' },
    { code: 'ta', name: 'Tamil (தமிழ்)', flag: '🇮🇳' },
    { code: 'te', name: 'Telugu (తెలుగు)', flag: '🇮🇳' },
    { code: 'ml', name: 'Malayalam (മലയാളം)', flag: '🇮🇳' },
    { code: 'kn', name: 'Kannada (ಕನ್ನಡ)', flag: '🇮🇳' },
    { code: 'bn', name: 'Bengali (বাংলা)', flag: '🇮🇳' },
    { code: 'gu', name: 'Gujarati (ગુજરાતી)', flag: '🇮🇳' },
    { code: 'mr', name: 'Marathi (मराठी)', flag: '🇮🇳' },
    { code: 'pa', name: 'Punjabi (ਪੰਜਾਬੀ)', flag: '🇮🇳' }, // Added
    { code: 'ur', name: 'Urdu (اردو)', flag: '🇵🇰' }      // Added
];

const ChatHeader = ({ targetLang, setTargetLang, disconnectUser, roomKey }) => {
    return (
        <div className="bg-brand-600 px-4 py-3 sm:px-6 sm:py-4 flex justify-between items-center shadow-md z-10 shrink-0">
            
            {/* Left: Room Info */}
            <div className="flex flex-col">
                <span className="text-brand-100 text-xs uppercase tracking-wider font-semibold">Live Room</span>
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <h2 className="text-white font-bold text-lg sm:text-xl tracking-tight">#{roomKey}</h2>
                </div>
            </div>

            {/* Right: Controls */}
            <div className="flex items-center gap-2 sm:gap-3">
                {/* Custom Language Select */}
                <div className="relative group">
                    <select
                        value={targetLang}
                        onChange={(e) => setTargetLang(e.target.value)}
                        className="appearance-none bg-brand-700 text-white pl-3 pr-8 py-2 rounded-lg text-sm font-medium outline-none focus:ring-2 focus:ring-brand-400 border border-brand-500 hover:bg-brand-800 transition-all cursor-pointer"
                    >
                        {languages.map((lang) => (
                            <option key={lang.code} value={lang.code} className="text-gray-900 bg-white">
                                {lang.flag} {lang.name}
                            </option>
                        ))}
                    </select>
                    {/* Custom Arrow Icon */}
                    <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-brand-200">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </div>
                </div>

                {/* Exit Button */}
                <button
                    onClick={disconnectUser}
                    className="p-2 bg-brand-500/20 text-brand-100 rounded-lg hover:bg-red-500/20 hover:text-red-100 transition-colors"
                    title="Leave Room"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                    </svg>
                </button>
            </div>
        </div>
    );
};

export default ChatHeader;