import { useUser } from "@clerk/clerk-react";
import { ArrowRightIcon, SparklesIcon, ZapIcon } from "lucide-react";

function WelcomeSection({ onCreateSession }) {
  const { user } = useUser();

  return (
    <div className="relative overflow-hidden bg-base-100/50 border-b border-base-300">
      {/* Decorative Background Glow */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
        <div className="absolute top-1/2 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-3xl opacity-30" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 py-12 md:py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 md:gap-0">
          {/* Left Side: Text */}
          <div className="flex-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-4 mb-3">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary/20 to-secondary/20 border border-primary/20 flex items-center justify-center shadow-lg shadow-primary/5">
                <SparklesIcon className="w-7 h-7 text-primary" />
              </div>
              <h1 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent leading-tight">
                Welcome back, {user?.firstName || "Coder"}!
              </h1>
            </div>
            <p className="text-lg md:text-xl text-base-content/60 md:ml-16 font-medium">
              Ready to write some code today?
            </p>
          </div>

          {/* Right Side: CTA Button */}
          <button
            onClick={onCreateSession}
            className="group relative px-8 py-4 bg-gradient-to-r from-primary to-secondary rounded-2xl transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-primary/20 active:scale-[0.98]"
          >
            <div className="absolute inset-0 bg-white/20 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative flex items-center gap-3 text-primary-content font-bold text-lg">
              <div className="p-1 bg-white/20 rounded-lg">
                <ZapIcon className="w-5 h-5 fill-current" />
              </div>
              <span>Create Session</span>
              <ArrowRightIcon className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

export default WelcomeSection;
