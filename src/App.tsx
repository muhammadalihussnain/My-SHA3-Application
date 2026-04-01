import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section id="center" className="py-12 px-4 text-center">
        <div className="hero relative flex justify-center items-center mb-8">
          <img
            src={heroImg}
            className="base w-42 h-43 object-contain"
            width="170"
            height="179"
            alt="Hero"
          />
          <img
            src={reactLogo}
            className="framework absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 animate-spin-slow"
            alt="React logo"
          />
          <img
            src={viteLogo}
            className="vite absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 animate-pulse"
            alt="Vite logo"
          />
        </div>

        <div className="mb-6">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
            Get started
          </h1>
          <p className="text-gray-600">
            Edit{" "}
            <code className="bg-gray-200 px-2 py-1 rounded">src/App.tsx</code>{" "}
            and save to test{" "}
            <code className="bg-gray-200 px-2 py-1 rounded">HMR</code>
          </p>
        </div>

        <button
          className="counter px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transform hover:scale-105 transition-all duration-200 shadow-md"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-8"></div>

      {/* Next Steps Section */}
      <section id="next-steps" className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Documentation Card */}
          <div
            id="docs"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <svg
              className="icon w-12 h-12 text-blue-600 mb-4"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#documentation-icon"></use>
            </svg>
            <h2 className="text-2xl font-bold mb-2">Documentation</h2>
            <p className="text-gray-600 mb-4">Your questions, answered</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://vite.dev/"
                  target="_blank"
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <img className="logo w-5 h-5" src={viteLogo} alt="" />
                  Explore Vite
                </a>
              </li>
              <li>
                <a
                  href="https://react.dev/"
                  target="_blank"
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-800 transition-colors"
                >
                  <img className="button-icon w-5 h-5" src={reactLogo} alt="" />
                  Learn more
                </a>
              </li>
            </ul>
          </div>

          {/* Social Card */}
          <div
            id="social"
            className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
          >
            <svg
              className="icon w-12 h-12 text-blue-600 mb-4"
              role="presentation"
              aria-hidden="true"
            >
              <use href="/icons.svg#social-icon"></use>
            </svg>
            <h2 className="text-2xl font-bold mb-2">Connect with us</h2>
            <p className="text-gray-600 mb-4">Join the Vite community</p>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://github.com/vitejs/vite"
                  target="_blank"
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                >
                  <svg
                    className="button-icon w-5 h-5"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#github-icon"></use>
                  </svg>
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://chat.vite.dev/"
                  target="_blank"
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                >
                  <svg
                    className="button-icon w-5 h-5"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#discord-icon"></use>
                  </svg>
                  Discord
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/vite_js"
                  target="_blank"
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                >
                  <svg
                    className="button-icon w-5 h-5"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#x-icon"></use>
                  </svg>
                  X.com
                </a>
              </li>
              <li>
                <a
                  href="https://bsky.app/profile/vite.dev"
                  target="_blank"
                  className="flex items-center gap-2 text-gray-700 hover:text-gray-900 transition-colors"
                >
                  <svg
                    className="button-icon w-5 h-5"
                    role="presentation"
                    aria-hidden="true"
                  >
                    <use href="/icons.svg#bluesky-icon"></use>
                  </svg>
                  Bluesky
                </a>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="ticks h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent my-8"></div>
      <section id="spacer" className="h-16"></section>
    </div>
  );
}

export default App;
