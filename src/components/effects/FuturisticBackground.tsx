export function FuturisticBackground() {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
      {/* Gradient Mesh Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-primary/5 to-secondary/5" />
      
      {/* Animated Grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="grid-background" />
      </div>
      
      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0">
        {/* Large Cube */}
        <div className="geometric-shape cube-1">
          <div className="cube-face front" />
          <div className="cube-face back" />
          <div className="cube-face right" />
          <div className="cube-face left" />
          <div className="cube-face top" />
          <div className="cube-face bottom" />
        </div>
        
        {/* Medium Cube */}
        <div className="geometric-shape cube-2">
          <div className="cube-face front" />
          <div className="cube-face back" />
          <div className="cube-face right" />
          <div className="cube-face left" />
          <div className="cube-face top" />
          <div className="cube-face bottom" />
        </div>
        
        {/* Small Cube */}
        <div className="geometric-shape cube-3">
          <div className="cube-face front" />
          <div className="cube-face back" />
          <div className="cube-face right" />
          <div className="cube-face left" />
          <div className="cube-face top" />
          <div className="cube-face bottom" />
        </div>
        
        {/* Floating Rings */}
        <div className="floating-ring ring-1" />
        <div className="floating-ring ring-2" />
        <div className="floating-ring ring-3" />
        
        {/* Glowing Orbs */}
        <div className="glowing-orb orb-1" />
        <div className="glowing-orb orb-2" />
        <div className="glowing-orb orb-3" />
        <div className="glowing-orb orb-4" />
      </div>
      
      {/* Particle Network */}
      <div className="absolute inset-0 opacity-30">
        <svg className="w-full h-full">
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="hsl(220, 90%, 65%)" stopOpacity="0.3" />
              <stop offset="100%" stopColor="hsl(280, 70%, 75%)" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          
          {/* Animated connecting lines */}
          <line className="particle-line line-1" x1="10%" y1="20%" x2="30%" y2="40%" stroke="url(#lineGradient)" strokeWidth="1" />
          <line className="particle-line line-2" x1="70%" y1="30%" x2="85%" y2="60%" stroke="url(#lineGradient)" strokeWidth="1" />
          <line className="particle-line line-3" x1="40%" y1="70%" x2="60%" y2="85%" stroke="url(#lineGradient)" strokeWidth="1" />
          <line className="particle-line line-4" x1="15%" y1="60%" x2="35%" y2="80%" stroke="url(#lineGradient)" strokeWidth="1" />
          <line className="particle-line line-5" x1="80%" y1="15%" x2="90%" y2="35%" stroke="url(#lineGradient)" strokeWidth="1" />
          
          {/* Particle dots */}
          <circle className="particle-dot dot-1" cx="10%" cy="20%" r="3" fill="hsl(220, 90%, 65%)" opacity="0.6" />
          <circle className="particle-dot dot-2" cx="30%" cy="40%" r="2" fill="hsl(280, 70%, 75%)" opacity="0.5" />
          <circle className="particle-dot dot-3" cx="70%" cy="30%" r="3" fill="hsl(180, 80%, 70%)" opacity="0.6" />
          <circle className="particle-dot dot-4" cx="85%" cy="60%" r="2" fill="hsl(220, 90%, 65%)" opacity="0.5" />
          <circle className="particle-dot dot-5" cx="40%" cy="70%" r="2" fill="hsl(280, 70%, 75%)" opacity="0.5" />
          <circle className="particle-dot dot-6" cx="60%" cy="85%" r="3" fill="hsl(180, 80%, 70%)" opacity="0.6" />
          <circle className="particle-dot dot-7" cx="15%" cy="60%" r="2" fill="hsl(220, 90%, 65%)" opacity="0.5" />
          <circle className="particle-dot dot-8" cx="35%" cy="80%" r="2" fill="hsl(280, 70%, 75%)" opacity="0.5" />
          <circle className="particle-dot dot-9" cx="80%" cy="15%" r="3" fill="hsl(180, 80%, 70%)" opacity="0.6" />
          <circle className="particle-dot dot-10" cx="90%" cy="35%" r="2" fill="hsl(220, 90%, 65%)" opacity="0.5" />
        </svg>
      </div>
      
      {/* Gradient Overlay for depth */}
      <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-background/40" />
    </div>
  );
}
