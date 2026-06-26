import React from 'react';

const Login = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-[900px] h-[600px] bg-white rounded-[32px] shadow-xl overflow-hidden flex">
        {/* Left Side */}
        <div className="flex-1 p-12 flex flex-col">
          <div className="flex items-center gap-2 mb-16">
            <div className="bg-black text-white w-8 h-8 rounded-lg flex items-center justify-center font-bold">S</div>
            <span className="font-bold text-lg">StartiqosAI</span>
          </div>

          <h1 className="text-3xl font-bold mb-8">Sign in</h1>

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Email Address</label>
              <input type="email" placeholder="Johndoe@gmail.com" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-black" />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <input type="password" placeholder="••••••" className="w-full px-4 py-2.5 border border-gray-200 rounded-lg outline-none focus:border-black" />
            </div>
            <div className="flex items-center gap-2 text-sm">
              <input type="checkbox" id="remember" className="w-4 h-4 border-gray-300 rounded" />
              <label htmlFor="remember" className="text-gray-600">Remember me</label>
            </div>
            <button className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition">Sign in</button>
          </div>

          <p className="text-sm text-gray-500 mt-6">Don't have an account? <span className="font-bold text-black cursor-pointer">Sign up</span></p>
          <p className="text-sm font-bold mt-2 cursor-pointer">Forgot Password</p>

          <div className="flex gap-4 mt-auto">
            <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center cursor-pointer">G</div>
            <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center cursor-pointer"></div>
            <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center cursor-pointer">f</div>
          </div>
        </div>

        {/* Right Side */}
        <div className="flex-1 bg-black text-white p-12 flex flex-col justify-center relative">
          <div className="text-sm mb-2">StartiqosAI</div>
          <h2 className="text-5xl font-bold mb-6 leading-tight">Welcome to<br />StartiqosAI</h2>
          <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
            StartiqosAI helps developers to build organised and well coded dashboards full of beautiful and rich modules. Join us and start building your application today.
          </p>
          <p className="text-sm mt-8">More than 17k people joined us, it's your turn</p>
          
          <div className="mt-12 bg-zinc-900 p-6 rounded-2xl">
            <h3 className="font-bold text-lg mb-2">Get your right job and right place apply now</h3>
            <p className="text-gray-400 text-xs mb-4">Be among the first founders to experience the easiest way to start run a business.</p>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                <div className="w-6 h-6 rounded-full bg-gray-600 border border-black"></div>
                <div className="w-6 h-6 rounded-full bg-gray-500 border border-black"></div>
                <div className="w-6 h-6 rounded-full bg-gray-400 border border-black"></div>
              </div>
              <span className="text-xs text-gray-400">+2</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
