export default function Footer() {
  return (
    <footer className="relative border-t border-white/5 py-12">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid sm:grid-cols-3 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-fuchsia-500 via-purple-500 to-cyan-400 flex items-center justify-center">
                <span className="text-[8px] font-bold text-white">iG</span>
              </div>
              <span className="font-space text-sm font-semibold tracking-wider">
                iGALAXIA
              </span>
            </div>
            <p className="text-xs text-white/40 leading-relaxed max-w-xs">
              The premier college music festival — where music meets the cosmos.
            </p>
          </div>

          <div>
            <h4 className="text-[10px] font-space uppercase tracking-[0.3em] text-white/50 mb-4">
              Quick Links
            </h4>
            <div className="flex flex-col gap-2">
              {["Home", "Lineup", "Experience", "Gallery", "Register"].map(
                (link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="text-xs text-white/40 hover:text-white transition-colors"
                  >
                    {link}
                  </a>
                )
              )}
            </div>
          </div>

          <div>
            <h4 className="text-[10px] font-space uppercase tracking-[0.3em] text-white/50 mb-4">
              Contact
            </h4>
            <div className="flex flex-col gap-2 text-xs text-white/40">
              <span>IIT Campus, Cosmic Avenue</span>
              <span>hello@igalaxia.io</span>
              <span>+91 1800-IGALAXIA</span>
            </div>
          </div>
        </div>

        <div className="border-t border-white/5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-white/30 font-space tracking-wider">
            &copy; {new Date().getFullYear()} iGalaxia. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <span className="text-[10px] text-white/20 font-space tracking-wider">
              Made with ✦ for the cosmos
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
