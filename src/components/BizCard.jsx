const BizCard = () => {
  return (
    <div className="relative max-w-sm bg-white rounded-lg shadow-lg p-6 font-sans overflow-hidden">
      {/* SVG Background */}
      <div className="absolute inset-0 z-0 opacity-10">
        <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <linearGradient id="orangeGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#ff6b35" />
              <stop offset="100%" stopColor="#ff8e53" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#orangeGradient)" />
          <circle cx="80" cy="20" r="15" fill="#ff6b35" opacity="0.3" />
          <circle cx="20" cy="80" r="12" fill="#ff8e53" opacity="0.3" />
          <polygon points="40,10 60,10 50,30" fill="#ff6b35" opacity="0.2" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Profile Image */}
        <div className="flex items-center mb-4">
          <div className="w-16 h-16 bg-gradient-to-r from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
            OW
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-800">Olivia Wilson</h1>
            <h2 className="text-lg text-gray-600">Real Estate Agent</h2>
          </div>
        </div>

        {/* Contact Info */}
        <div className="space-y-3 text-gray-700 mb-4">
          <div className="flex items-center">
            <svg className="w-5 h-5 text-orange-500 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20 22.621l-3.521-6.795c-.008.004-1.974.97-2.064 1.011-2.24 1.086-6.799-7.82-4.609-8.994l2.083-1.026-3.493-6.817-2.106 1.039c-7.202 3.755 4.233 25.982 11.6 22.615.121-.055 2.102-1.029 2.11-1.033z"/>
            </svg>
            <span>+123-567-7890</span>
          </div>
          
          <div className="flex items-center">
            <svg className="w-5 h-5 text-orange-500 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span>www.orangevision.com</span>
          </div>
          
          <div className="flex items-center">
            <svg className="w-5 h-5 text-orange-500 mr-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12.713l-11.985-9.713h23.97l-11.985 9.713zm0 2.574l-12-9.725v15.438h24v-15.438l-12 9.725z"/>
            </svg>
            <span>info@orangevision.com</span>
          </div>
        </div>

        {/* Date */}
        <div className="pt-4 border-t border-gray-200">
          <p className="text-gray-500 text-sm">3rd August 1996</p>
        </div>
      </div>
    </div>
  );
};

export default BizCard;