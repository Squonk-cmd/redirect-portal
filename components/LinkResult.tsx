
import React from 'react';
import { GroupLink } from '../types';

interface LinkResultProps {
  link: GroupLink | null;
  isVisible: boolean;
}

const LinkResult: React.FC<LinkResultProps> = ({ link, isVisible }) => {
  if (!isVisible) return null;

  if (!link) {
    return (
      <div className="mt-8 p-6 bg-amber-50 border border-amber-100 rounded-3xl text-center">
        <div className="flex justify-center mb-3">
          <div className="p-3 bg-amber-100 rounded-full">
            <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
        </div>
        <h3 className="text-lg font-bold text-amber-900">Group Not Found</h3>
        <p className="text-amber-700 mt-2">
          We couldn't find a group for this selection. Please contact your administrator.
        </p>
      </div>
    );
  }

  return (
    <div className="mt-8 transform transition-all animate-[fadeIn_0.5s_ease-out]">
      <div className="bg-white border border-slate-100 rounded-[2.5rem] p-8 shadow-xl shadow-indigo-500/5 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -z-0 opacity-50 group-hover:scale-110 transition-transform duration-500"></div>
        
        <div className="relative z-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-3xl flex items-center justify-center shadow-lg shadow-indigo-200">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
              </svg>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-slate-800">Class {link.class} - {link.section}</h3>
              <p className="text-slate-500 font-medium">Telegram Group</p>
            </div>
          </div>

          {link.description && (
            <p className="text-slate-600 mb-8 leading-relaxed">
              {link.description}
            </p>
          )}

          <a
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-center gap-3 w-full py-4 bg-[#0088cc] hover:bg-[#0077b5] text-white rounded-2xl font-bold text-lg shadow-lg shadow-sky-200 hover:shadow-sky-300 transform hover:-translate-y-0.5 transition-all active:scale-[0.98]"
          >
            <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.14-.07-.2-.08-.06-.19-.04-.27-.02-.12.02-1.96 1.25-5.54 3.69-.52.36-1 .53-1.42.52-.47-.01-1.37-.26-2.03-.48-.82-.27-1.47-.42-1.42-.88.03-.24.36-.48.99-.74 3.84-1.67 6.42-2.78 7.73-3.31 3.67-1.51 4.44-1.77 4.93-1.78.11 0 .37.02.53.16.14.12.18.28.19.39.01.07.02.21.01.26z" />
            </svg>
            Join Telegram Group
          </a>
        </div>

        <style>{`
          @keyframes fadeIn {
            from { opacity: 0; transform: translateY(10px); }
            to { opacity: 1; transform: translateY(0); }
          }
        `}</style>
      </div>
    </div>
  );
};

export default LinkResult;
