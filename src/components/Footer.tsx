import { siteConfig } from "@/lib/config";

export function Footer() {
  return (
    <footer className="bg-primary-900 text-primary-100 py-16 px-6 text-center border-t border-primary-800">
      <div className="max-w-2xl mx-auto flex flex-col items-center">
        <h2 className="font-serif text-3xl md:text-5xl text-gold-400 mb-6">{siteConfig.couple.name}</h2>
        <p className="text-primary-100/80 leading-relaxed mb-8 max-w-lg text-balance">
          {siteConfig.footer.closing}
        </p>
        
        <div className="text-sm font-medium tracking-wide uppercase text-primary-300">
          <p className="mb-2">Hormat Kami,</p>
          <p className="mb-2">{siteConfig.footer.familyInfo}</p>
          <p className="mt-8 pt-8 border-t border-primary-800/50 text-xs text-primary-500/80">
            &copy; {new Date().getFullYear()} {siteConfig.couple.shortName} Wedding. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
