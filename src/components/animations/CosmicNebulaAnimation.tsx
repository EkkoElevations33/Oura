import React, { useEffect, useRef, useState, useMemo } from 'react';

// Animation parameters that can be customized
interface CosmicNebulaAnimationProps {
  // Visual settings
  colorScheme?: 'purple' | 'blue' | 'green' | 'custom';
  customColors?: string[]; // For custom color scheme
  
  // Performance settings
  complexity?: 'low' | 'medium' | 'high'; // Controls density of particles
  frameRate?: number; // Target frame rate (for performance throttling)
  
  // Motion settings
  speed?: 'slow' | 'medium' | 'fast';
  intensity?: 'subtle' | 'moderate' | 'intense';
  
  // Interaction settings
  interactiveStrength?: number; // How much mouse movement affects animation
  
  // Accessibility
  reducedMotion?: boolean; // Force reduced motion regardless of system preference
  
  // Animation timing
  animationDelay?: number; // Delay before animation starts
  
  // Container properties
  className?: string; // Additional classes for the container
  priority?: boolean; // If true, animation starts immediately
}

const CosmicNebulaAnimation: React.FC<CosmicNebulaAnimationProps> = ({
  colorScheme = 'purple',
  customColors,
  complexity = 'medium',
  frameRate = 60,
  speed = 'medium',
  intensity = 'moderate',
  interactiveStrength = 0.5,
  reducedMotion = false,
  animationDelay = 0,
  className = '',
  priority = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contextRef = useRef<CanvasRenderingContext2D | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);
  const isInitializedRef = useRef<boolean>(false);
  const [isVisible, setIsVisible] = useState(priority);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  
  // Color palettes based on color scheme
  const colorPalettes = useMemo(() => ({
    purple: [
      'rgba(147, 51, 234, 0.6)', // Deep purple
      'rgba(168, 85, 247, 0.5)', // Medium purple
      'rgba(192, 132, 252, 0.4)', // Light purple
      'rgba(99, 102, 241, 0.5)', // Indigo
      'rgba(236, 72, 153, 0.3)', // Pink
    ],
    blue: [
      'rgba(37, 99, 235, 0.6)', // Deep blue
      'rgba(59, 130, 246, 0.5)', // Medium blue
      'rgba(96, 165, 250, 0.4)', // Light blue
      'rgba(79, 70, 229, 0.5)', // Indigo
      'rgba(147, 51, 234, 0.3)', // Purple
    ],
    green: [
      'rgba(5, 150, 105, 0.6)', // Deep green
      'rgba(16, 185, 129, 0.5)', // Medium green
      'rgba(52, 211, 153, 0.4)', // Light green
      'rgba(14, 165, 233, 0.5)', // Sky blue
      'rgba(139, 92, 246, 0.3)', // Purple
    ],
  }), []);
  
  // Determine active color palette
  const activeColors = useMemo(() => {
    if (colorScheme === 'custom' && customColors && customColors.length > 0) {
      return customColors;
    }
    return colorPalettes[colorScheme];
  }, [colorScheme, customColors, colorPalettes]);
  
  // Particle configuration based on complexity
  const particleConfig = useMemo(() => {
    const configs = {
      low: { count: 40, sizeRange: [1, 3], opacityRange: [0.2, 0.4] },
      medium: { count: 70, sizeRange: [1, 4], opacityRange: [0.2, 0.5] },
      high: { count: 100, sizeRange: [1, 5], opacityRange: [0.2, 0.6] },
    };
    return configs[complexity];
  }, [complexity]);
  
  // Speed configuration
  const speedConfig = useMemo(() => {
    const configs = {
      slow: 0.5,
      medium: 1.0,
      fast: 2.0,
    };
    return configs[speed];
  }, [speed]);
  
  // Intensity configuration
  const intensityConfig = useMemo(() => {
    const configs = {
      subtle: { pulseRange: [0.7, 1.1], glowRadius: 1.5 },
      moderate: { pulseRange: [0.6, 1.2], glowRadius: 2 },
      intense: { pulseRange: [0.5, 1.3], glowRadius: 2.5 },
    };
    return configs[intensity];
  }, [intensity]);
  
  // Animation state object
  const animationState = useRef<{
    particles: Array<{
      x: number;
      y: number;
      size: number;
      baseSize: number;
      speedX: number;
      speedY: number;
      color: string;
      alpha: number;
      pulseSpeed: number;
      pulseDirection: number;
      glowRadius: number;
    }>;
    flowField: {
      cells: number[][];
      cellSize: number;
      time: number;
    } | null;
  }>({ 
    particles: [],
    flowField: null
  });
  
  // Function to create particles
  const createParticles = (width: number, height: number) => {
    const particles = [];
    
    // Ensure dimensions are valid
    if (width <= 0 || height <= 0) {
      animationState.current.particles = [];
      animationState.current.flowField = null;
      return;
    }
    
    // Create the flow field grid for particle movement
    const cellSize = 20; // Size of each flow field cell
    const cols = Math.max(1, Math.ceil(width / cellSize));
    const rows = Math.max(1, Math.ceil(height / cellSize));
    const cells = Array(cols).fill(0).map(() => Array(rows).fill(0));
    
    // Initialize flow field with random values
    for (let x = 0; x < cols; x++) {
      for (let y = 0; y < rows; y++) {
        cells[x][y] = Math.random() * Math.PI * 2;
      }
    }
    
    // Store the flow field
    animationState.current.flowField = {
      cells,
      cellSize,
      time: 0
    };
    
    // Create particles based on complexity
    for (let i = 0; i < particleConfig.count; i++) {
      const [minSize, maxSize] = particleConfig.sizeRange;
      const [minOpacity, maxOpacity] = particleConfig.opacityRange;
      const baseSize = minSize + Math.random() * (maxSize - minSize);
      
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: baseSize,
        baseSize,
        speedX: (Math.random() - 0.5) * 0.3 * speedConfig,
        speedY: (Math.random() - 0.5) * 0.3 * speedConfig,
        color: activeColors[Math.floor(Math.random() * activeColors.length)],
        alpha: minOpacity + Math.random() * (maxOpacity - minOpacity),
        pulseSpeed: Math.random() * 0.02 + 0.01,
        pulseDirection: Math.random() > 0.5 ? 1 : -1,
        glowRadius: intensityConfig.glowRadius
      });
    }
    
    // Store particles
    animationState.current.particles = particles;
  };
  
  // Set up intersection observer to detect when the canvas is in view
  useEffect(() => {
    if (priority) return; // Skip if priority is true, as we already set isVisible
    
    const options = {
      root: null,
      rootMargin: '0px',
      threshold: 0.1
    };
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      });
    }, options);
    
    if (canvasRef.current) {
      observer.observe(canvasRef.current);
    }
    
    return () => observer.disconnect();
  }, [priority]);
  
  // Check for reduced motion preference
  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches || reducedMotion);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches || reducedMotion);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [reducedMotion]);
  
  // Handle window resize
  useEffect(() => {
    const updateDimensions = () => {
      if (!canvasRef.current || !canvasRef.current.parentElement) return;

      const { width, height } = canvasRef.current.parentElement.getBoundingClientRect();
      setDimensions({ width, height });
      
      // If already initialized, resize canvas and recreate particles
      if (isInitializedRef.current) {
        const canvas = canvasRef.current;
        canvas.width = width;
        canvas.height = height;
        
        createParticles(width, height);
      }
    };
    
    // Initialize dimensions
    updateDimensions();
    
    // Add resize listener
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [particleConfig, activeColors, speedConfig, intensityConfig]);
  
  // Handle mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!canvasRef.current) return;
      
      const rect = canvasRef.current.getBoundingClientRect();
      setMousePosition({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);
  
  // Setup canvas and start animation
  useEffect(() => {
    if (!isVisible || dimensions.width === 0 || dimensions.height === 0) return;
    
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    // Setup canvas
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;
    
    contextRef.current = ctx;
    canvas.width = dimensions.width;
    canvas.height = dimensions.height;
    
    // Create particles if not already initialized
    if (!isInitializedRef.current) {
      createParticles(dimensions.width, dimensions.height);
      isInitializedRef.current = true;
    }
    
    // Animation function with frame rate control
    const frameInterval = 1000 / frameRate;
    
    const animate = (timestamp: number) => {
      // Frame rate control
      if (timestamp - lastTimeRef.current < frameInterval) {
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }
      lastTimeRef.current = timestamp;
      
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // For reduced motion, we'll draw static particles
      if (prefersReducedMotion) {
        drawStaticScene(ctx);
        animationFrameRef.current = requestAnimationFrame(animate);
        return;
      }
      
      // Update flow field time
      if (animationState.current.flowField) {
        animationState.current.flowField.time += 0.002 * speedConfig;
      }
      
      // Update and draw particles
      animationState.current.particles.forEach(particle => {
        // Get flow field influence if available
        if (animationState.current.flowField) {
          const { cells, cellSize } = animationState.current.flowField;
          const cellX = Math.floor(particle.x / cellSize);
          const cellY = Math.floor(particle.y / cellSize);
          
          if (cells && cells.length > 0 && cellX >= 0 && cellX < cells.length && cellY >= 0 && cells[cellX] && cellY < cells[cellX].length) {
            // Get angle from flow field
            const angle = cells[cellX][cellY] + animationState.current.flowField!.time;
            
            // Add slight force in flow direction
            particle.speedX += Math.cos(angle) * 0.01 * speedConfig;
            particle.speedY += Math.sin(angle) * 0.01 * speedConfig;
          }
        }
        
        // Basic movement
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // Apply friction to limit speed
        particle.speedX *= 0.98;
        particle.speedY *= 0.98;
        
        // Interactive behavior - gentle attraction to mouse when nearby
        const dx = mousePosition.x - particle.x;
        const dy = mousePosition.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 150) {
          const force = 0.2 * (1 - distance / 150) * interactiveStrength;
          particle.x += dx * force * 0.05;
          particle.y += dy * force * 0.05;
        }
        
        // Pulse size effect based on intensity
        const [minPulse, maxPulse] = intensityConfig.pulseRange;
        particle.size += particle.pulseDirection * particle.pulseSpeed;
        const pulseMin = particle.baseSize * minPulse;
        const pulseMax = particle.baseSize * maxPulse;
        
        if (particle.size > pulseMax) {
          particle.pulseDirection = -1;
        } else if (particle.size < pulseMin) {
          particle.pulseDirection = 1;
        }
        
        // Wrap around edges
        if (particle.x < -50) particle.x = canvas.width + 50;
        if (particle.x > canvas.width + 50) particle.x = -50;
        if (particle.y < -50) particle.y = canvas.height + 50;
        if (particle.y > canvas.height + 50) particle.y = -50;
        
        // Draw particle with enhanced style
        ctx.save();
        ctx.globalAlpha = particle.alpha;
        
        // Glowing effect
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * particle.glowRadius
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * particle.glowRadius, 0, Math.PI * 2);
        ctx.fill();
        
        // Solid center with a bit of transparency
        ctx.globalAlpha = particle.alpha * 0.7;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
      });
      
      // Continue animation loop
      animationFrameRef.current = requestAnimationFrame(animate);
    };
    
    // Draw simplified static version for reduced motion
    const drawStaticScene = (ctx: CanvasRenderingContext2D) => {
      animationState.current.particles.forEach(particle => {
        // No movement or pulsing for reduced motion
        ctx.save();
        ctx.globalAlpha = particle.alpha * 0.8; // Reduce alpha slightly
        
        // Less intense glow
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.baseSize * 1.5
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.baseSize * 1.5, 0, Math.PI * 2);
        ctx.fill();
        
        // Solid center
        ctx.globalAlpha = particle.alpha;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.baseSize, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.restore();
      });
    };
    
    // Start animation with delay if specified
    if (animationDelay > 0) {
      setTimeout(() => {
        animationFrameRef.current = requestAnimationFrame(animate);
      }, animationDelay);
    } else {
      animationFrameRef.current = requestAnimationFrame(animate);
    }
    
    // Cleanup
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [isVisible, dimensions, activeColors, particleConfig, speedConfig, 
      intensityConfig, interactiveStrength, prefersReducedMotion, 
      mousePosition, frameRate, animationDelay]);
  
  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 z-0 ${className}`}
      aria-hidden="true"
    />
  );
};

export default CosmicNebulaAnimation;