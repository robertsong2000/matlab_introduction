const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-lg">M</span>
              </div>
              <span className="text-xl font-bold">MATLAB学习平台</span>
            </div>
            <p className="text-gray-400 text-sm">
              提供系统化、高效化的MATLAB学习解决方案，帮助用户从零基础逐步掌握MATLAB的核心原理、编程技巧及实际应用开发能力。
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">快速链接</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="/courses" className="hover:text-white transition-colors">课程体系</a></li>
              <li><a href="/editor" className="hover:text-white transition-colors">代码编辑器</a></li>
              <li><a href="/concepts" className="hover:text-white transition-colors">原理讲解</a></li>
              <li><a href="/cases" className="hover:text-white transition-colors">案例库</a></li>
              <li><a href="/practice" className="hover:text-white transition-colors">练习题</a></li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-4">学习资源</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">MATLAB文档</a></li>
              <li><a href="#" className="hover:text-white transition-colors">社区论坛</a></li>
              <li><a href="#" className="hover:text-white transition-colors">视频教程</a></li>
              <li><a href="#" className="hover:text-white transition-colors">常见问题</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2024 MATLAB学习平台. 保留所有权利.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
