import { Send, ArrowRight } from "lucide-react";

const NewsletterBanner = () => {
  return (
    <section className="w-full px-5 py-5 md:px-8">
      <div className="relative mx-auto flex max-w-[1450px] flex-col overflow-hidden rounded-2xl bg-gradient-to-r from-blue-950 via-blue-900 to-blue-700 px-5 py-5 shadow-md md:flex-row md:items-center md:justify-between md:px-8 md:py-4">
        <div className="absolute -right-10 -top-16 h-32 w-32 rounded-full bg-blue-400/20 blur-2xl" />
        <div className="absolute -bottom-16 right-1/4 h-32 w-32 rounded-full bg-cyan-400/20 blur-2xl" />

        <div className="relative z-10 flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-sm">
            <Send size={21} fill="currentColor" />
          </div>

          <div>
            <h2 className="text-base font-extrabold text-white md:text-lg">
              Ready to Explore the World?
            </h2>

            <p className="text-[10px] text-blue-100 md:text-xs">
              Get travel inspiration, deals & destination tips in your inbox.
            </p>
          </div>
        </div>

        <div className="relative z-10 mt-4 flex w-full max-w-[500px] items-center gap-2 md:mt-0">
          <div className="flex flex-1 items-center rounded-full bg-white px-4 py-2 shadow-sm">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
            />
          </div>

          <button className="flex shrink-0 items-center gap-1 rounded-full bg-orange-500 px-4 py-2 text-xs font-bold text-white shadow-sm transition hover:bg-orange-600">
            Subscribe
            <ArrowRight size={13} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default NewsletterBanner;
