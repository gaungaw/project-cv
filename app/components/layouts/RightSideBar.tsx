import ThemeSwitch from "../ThemeSwitch";

export default function RightSidebar() {
  return (
    <div className="sticky top-6 right-0 h-fit w-64 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md dark:shadow-gray-900/50 p-6">
        
        {/* Header dengan ThemeSwitch */}
        <div className="flex justify-between items-start mb-6">
          <h3 className="font-bold text-lg text-gray-800 dark:text-white">About Me</h3>
          <ThemeSwitch />
        </div>
        
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-sm text-gray-500 dark:text-gray-400">Location</h4>
            <p className="text-gray-800 dark:text-gray-200">Bandung, Indonesia</p>
          </div>
          
          <div>
            <h4 className="font-semibold text-sm text-gray-500 dark:text-gray-400">Contact</h4>
            <p className="text-blue-600 dark:text-blue-400 hover:underline">
              <a href="mailto:gaung.adli@gmail.com">gaung.adli@gmail.com</a>
            </p>
          </div>
          
          <div className="pt-4 border-t dark:border-gray-700">
            <h3 className="font-bold text-lg mb-4 text-gray-800 dark:text-white">Social Media</h3>
            <div className="flex space-x-4">
              <a href="https://www.linkedin.com/in/gaungadliw/" className="text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                <span className="text-lg">in</span>
              </a>
              <a href="https://www.instagram.com/gaungaw/" className="text-gray-400 hover:text-pink-500 dark:hover:text-pink-400 transition-colors p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded">
                <span className="text-lg">IG</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}