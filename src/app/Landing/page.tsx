import Image from "next/image";
import CardNav from "./components/Navigation/page";
export default function Landing() {
  const features = [
    {
      icon: "🖼️",
      title: "Upload AI Images & Prompts",
      description: "Share your creative AI generations with detailed prompts to inspire your peers and showcase your skills.",
      color: "text-blue-600"
    },
    {
      icon: "⭐",
      title: "Rate & Rank Top Prompts",
      description: "Vote on the best prompts and watch the community favorites rise to the top of our leaderboards.",
      color: "text-pink-500"
    },
    {
      icon: "🌐",
      title: "Explore College-Wide Top Creations",
      description: "Browse amazing AI creations from all departments and discover new techniques and styles.",
      color: "text-cyan-500"
    },
    {
      icon: "💡",
      title: "Get Inspired by Creative Prompts",
      description: "Find inspiration for your next AI project with our curated collection of innovative prompts.",
      color: "text-lime-400"
    }
  ];

  const steps = [
    {
      number: 1,
      title: "Login/Register",
      description: "Sign up with your roll number or invite code to join your college community and start exploring."
    },
    {
      number: 2,
      title: "Upload Your AI Image + Prompt",
      description: "Share your creation with peers by uploading your AI-generated images along with the prompts you used."
    },
    {
      number: 3,
      title: "Vote & Discover Top Prompts",
      description: "Engage with the community by voting on your favorites. Top-rated prompts appear on leaderboards."
    }
  ];

  const highlights = [
    {
      title: "Cyberpunk Cityscape",
      author: "@student_artist",
      department: "Computer Science Dept",
      votes: 124,
      emoji: "🎨"
    },
    {
      title: "Abstract Portrait Series",
      author: "@creative_mind",
      department: "Fine Arts Dept",
      votes: 98,
      emoji: "🎭"
    },
    {
      title: "Galaxy Dreams",
      author: "@space_explorer",
      department: "Physics Dept",
      votes: 87,
      emoji: "🌌"
    }
  ];

//   const Logo=
  return (
    <div className="min-h-screen bg-gray-100">
       <CardNav
      logo={''}
      logoAlt="Company Logo"
      baseColor="#fff"
      menuColor="#000"
      buttonBgColor="#111"
      buttonTextColor="#fff"
      ease="power3.out"
    />

 {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        {/* AI Background Images */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-purple-500/5 to-pink-500/10">
          <div className="absolute inset-0 opacity-30">
<div className="h-full w-full bg-[url('data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%232979FF\' fill-opacity=\'0.1\'%3E%3Ccircle cx=\'30\' cy=\'30\' r=\'2\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')]"></div>
          </div>
        </div>
        
        <div className="max-w-6xl mx-auto px-4 sm:px-8 text-center relative z-10">
          <h1 className="text-4xl sm:text-6xl font-black mb-8 bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            Unleash Your AI Creativity
          </h1>
          
          {/* AI Images Carousel */}
          <div className="w-full max-w-5xl mx-auto h-80 sm:h-96 bg-gradient-to-br from-blue-100/80 to-purple-100/80 rounded-3xl mb-8 flex items-center justify-center relative overflow-hidden backdrop-blur-sm border border-white/20">
            <div className="grid grid-cols-3 gap-4 w-11/12 h-5/6">
              <div className="bg-white/90 rounded-2xl flex items-center justify-center text-blue-600 font-semibold shadow-lg backdrop-blur">
                <span className="text-2xl">🎨</span>
              </div>
              <div className="bg-white/90 rounded-2xl flex items-center justify-center text-purple-600 font-semibold shadow-lg backdrop-blur">
                <span className="text-2xl">🚀</span>
              </div>
              <div className="bg-white/90 rounded-2xl flex items-center justify-center text-pink-500 font-semibold shadow-lg backdrop-blur">
                <span className="text-2xl">✨</span>
              </div>
            </div>
            {/* Floating animations */}
            <div className="absolute top-4 right-4 w-4 h-4 bg-blue-400 rounded-full animate-ping"></div>
            <div className="absolute bottom-4 left-4 w-3 h-3 bg-pink-400 rounded-full animate-bounce"></div>
            <div className="absolute top-1/2 left-8 w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="bg-gradient-to-r from-pink-500 to-blue-500 text-white px-8 py-4 rounded-full text-lg font-bold hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
              Upload Your Prompt
            </button>
            <button className="border-2 border-gray-300 text-gray-700 px-8 py-4 rounded-full text-lg font-semibold hover:border-blue-500 hover:text-blue-500 transition-all duration-300">
              View Gallery
            </button>
          </div>
          
        </div>
      </section>
      
 {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-900">
            Why Choose PromptGallery?
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-50 p-6 rounded-2xl text-center hover:bg-white hover:shadow-lg hover:-translate-y-2 hover:border-2 hover:border-blue-500 transition-all duration-300 group"
              >
                <div className={`text-3xl sm:text-4xl mb-4 ${feature.color}`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold mb-3 text-gray-900 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 bg-gradient-to-br from-blue-25 to-purple-25" style={{backgroundColor: 'rgba(41, 121, 255, 0.02)'}}>
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-900">
            How It Works
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-3xl text-center relative shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold text-xl shadow-lg">
                  {step.number}
                </div>
                <div className="text-4xl mb-4 mt-4">
                  {step.number === 1 && "👤"}
                  {step.number === 2 && "📤"}
                  {step.number === 3 && "⭐"}
                </div>
                <h3 className="text-lg font-bold mb-3 text-gray-900">
                  {step.title}
                </h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
 {/* Highlights Section */}
      <section className="py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-center mb-12 text-gray-900">
            🔥 Trending This Week
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((highlight, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-2xl overflow-hidden hover:scale-105 hover:shadow-xl transition-all duration-300 cursor-pointer group relative"
              >
                <div className="h-48 bg-gradient-to-br from-blue-200 to-pink-200 flex items-center justify-center text-blue-600 font-semibold text-lg relative overflow-hidden">
                  <span className="text-4xl">{highlight.emoji}</span>
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
                    <div className="text-white text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-4">
                      <p className="text-sm font-medium mb-1">"{highlight.title.toLowerCase()} with vibrant neon colors"</p>
                      <p className="text-xs">by {highlight.author}</p>
                    </div>
                  </div>
                </div>
                <div className="p-4">
                  <div className="flex justify-between items-start mb-2">
                    <h4 className="text-lg font-bold text-gray-900 group-hover:text-blue-600 transition-colors">
                      {highlight.title}
                    </h4>
                    <span className="text-green-500 font-semibold text-sm whitespace-nowrap ml-2">
                      ❤️ {highlight.votes}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-1">
                    {highlight.author}
                  </p>
                  <p className="text-gray-500 text-xs">
                    {highlight.department}
                  </p>
                </div>
              </div>
            ))}
          </div>
          
          {/* View All Button */}
          <div className="text-center mt-8">
            <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
              View All Galleries →
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div>
              <h3 className="text-blue-400 font-semibold text-sm mb-3">Platform</h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-gray-300 hover:text-pink-400 transition-colors">About</a>
                <a href="#" className="block text-gray-300 hover:text-pink-400 transition-colors">Contact</a>
                <a href="#" className="block text-gray-300 hover:text-pink-400 transition-colors">Privacy</a>
              </div>
            </div>
            <div>
              <h3 className="text-blue-400 font-semibold text-sm mb-3">Explore</h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-gray-300 hover:text-pink-400 transition-colors">Departments</a>
                <a href="#" className="block text-gray-300 hover:text-pink-400 transition-colors">Top Prompts</a>
                <a href="#" className="block text-gray-300 hover:text-pink-400 transition-colors">Leaderboard</a>
              </div>
            </div>
            <div>
              <h3 className="text-blue-400 font-semibold text-sm mb-3">Community</h3>
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-gray-300 hover:text-pink-400 transition-colors">Guidelines</a>
                <a href="#" className="block text-gray-300 hover:text-pink-400 transition-colors">Support</a>
                <a href="#" className="block text-gray-300 hover:text-pink-400 transition-colors">FAQ</a>
              </div>
            </div>
            <div>
              <h3 className="text-blue-400 font-semibold text-sm mb-3">Connect</h3>
              <div className="flex space-x-4 text-sm">
                <a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">📱</a>
                <a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">💬</a>
                <a href="#" className="text-gray-300 hover:text-pink-400 transition-colors">🐙</a>
              </div>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row justify-between items-center pt-6 border-t border-gray-700 text-sm">
            <p className="text-gray-400 mb-2 sm:mb-0">
              © 2025 PromptGallery • Your College AI Community
            </p>
            <p className="text-gray-400">
              Made with 💜 by Tech Innovation Team
            </p>
          </div>
        </div>
      </footer>


    </div>
    
  )
}