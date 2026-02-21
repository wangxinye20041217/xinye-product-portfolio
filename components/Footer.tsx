
import React from 'react';
import { Github, Mail, Send } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white py-20 px-8 mt-20 border-t-8 border-yellow-400">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
        <div className="md:col-span-6 space-y-6">
          <h3 className="text-6xl font-black tracking-tighter mb-4">WANG XINYE.</h3>
          <p className="text-2xl font-bold text-gray-400 italic">“保持饥饿，保持折腾。”</p>
          <div className="flex gap-6 pt-6">
            <a href="#" className="bg-white text-black p-4 rounded-2xl brutalist-border brutalist-shadow-sm hover:-translate-y-2 transition-transform">
              <Mail className="w-8 h-8" />
            </a>
            <a href="#" className="bg-white text-black p-4 rounded-2xl brutalist-border brutalist-shadow-sm hover:-translate-y-2 transition-transform">
              <Github className="w-8 h-8" />
            </a>
          </div>
        </div>
        
        <div className="md:col-span-6 flex flex-col justify-end items-end gap-10">
          <div className="text-right space-y-2">
            <p className="text-pink-400 font-black text-xl">想和我聊聊？</p>
            <h4 className="text-4xl font-black">xw3162@nyu.edu</h4>
          </div>
          <div className="flex items-center gap-4 bg-yellow-400 text-black px-8 py-4 brutalist-border brutalist-shadow font-black text-xl cursor-pointer hover:bg-white transition-colors">
            联系我 <Send className="w-6 h-6" />
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-gray-800 flex justify-between items-center text-gray-500 font-bold">
        <p>© 2024 汪欣晔. 设计受 Neo-Brutalism 启发.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">SHANGHAI, CN</a>
          <a href="#" className="hover:text-white">PORTFOLIO V2.0</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
