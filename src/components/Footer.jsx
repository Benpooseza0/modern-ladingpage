const Footer = () => {
  return (
    <footer className="bg-gradient-to-b from-slate-950 to-slate-900 border-t border-slate-800 py-10 px-6 sm:px-8 lg:px-12">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Logo + Brand */}
        <div className="flex items-center space-x-2">
          <img src="/logo.png" alt="CodeFlow" className="w-8 h-8" />
          <span className="text-xl font-semibold">
            <span className="text-white">Code</span>
            <span className="text-blue-400">Flow</span>
          </span>
        </div>

        {/* Navigation Links */}
        <div className="flex flex-wrap justify-center md:justify-end space-x-6 text-gray-400 text-sm">
          <a href="#features" className="hover:text-white transition-colors">ฟีเจอร์</a>
          <a href="#pricing" className="hover:text-white transition-colors">ราคา</a>
          <a href="#testimonials" className="hover:text-white transition-colors">รีวิว</a>
          <a href="#contact" className="hover:text-white transition-colors">ติดต่อ</a>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-slate-800 mt-8 mb-6"></div>

      {/* Copyright */}
      <div className="text-center text-gray-500 text-xs">
        © {new Date().getFullYear()} CodeFlow. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
