import { ExternalLink, Rocket } from "lucide-react";

export const Footer = () => {
  const links = [
    { label: "DexScreener", url: "https://dexscreener.com/solana/61qqaLwCiTF6VHh3KQHKKyiqcLi9uP3f4Lk4EgybPzyn" },
    { label: "Community", url: "https://x.com/i/communities/1957177898710028762" },
    { label: "Solscan", url: "https://solscan.io/token/4v2UixooU7FE3xWcEvgaMuxt5exK3XCoEX5v3ry2pump" }
  ];

  return (
    <footer className="py-16 px-4 border-t border-space-purple/20">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo and Description */}
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-3 mb-4">
              <div className="w-12 h-12 flex items-center justify-center text-2xl font-black text-cosmic-glow bg-cosmic-gradient bg-clip-text text-transparent border border-space-purple/50 rounded-lg backdrop-blur-sm">
                X
              </div>
              <div>
                <h3 className="text-2xl font-bold text-cosmic-glow">$SPACES</h3>
                <p className="text-sm text-muted-foreground">To infinity and beyond</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground max-w-md">
              A community-driven cosmic token built on Solana, 
              connecting space dreamers and crypto enthusiasts worldwide.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-wrap gap-6">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-muted-foreground hover:text-space-purple transition-colors"
              >
                {link.label}
                <ExternalLink className="w-3 h-3" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-space-purple/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-muted-foreground text-center md:text-left">
              © 2024 $SPACES. Built by the community, for the community.
            </p>
            
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Rocket className="w-4 h-4 text-space-purple" />
              <span>Powered by Solana</span>
            </div>
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-xs text-muted-foreground">
              Contract: 4v2UixooU7FE3xWcEvgaMuxt5exK3XCoEX5v3ry2pump
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};