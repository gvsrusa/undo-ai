
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0d0d0d] border-t border-white/5 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Product</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Humanizer</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Company</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">About</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Blog</a></li>
            </ul>
          </div>
           <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Support</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Contact</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Discord</a></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Legal</h3>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Privacy</a></li>
              <li><a href="#" className="text-gray-400 hover:text-primary transition-colors text-sm">Terms</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center bg-[#0d0d0d]">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} Undo AI. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
