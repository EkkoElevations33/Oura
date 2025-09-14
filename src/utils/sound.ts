/**
 * Sound effects utility for e-commerce experience
 * Handles loading, playing, and managing audio effects
 */

// Sound cache for better performance
const soundCache: Record<string, HTMLAudioElement> = {};

// Sound URLs
const SOUNDS = {
  // Money/purchase-related sounds
  PURCHASE: 'https://assets.mixkit.co/active_storage/sfx/2051/2051-preview.mp3',
  CASH: 'https://assets.mixkit.co/active_storage/sfx/888/888-preview.mp3',
  COIN: 'https://assets.mixkit.co/active_storage/sfx/1991/1991-preview.mp3',
  SUCCESS: 'https://assets.mixkit.co/active_storage/sfx/2018/2018-preview.mp3',
  
  // UI sounds
  CLICK: 'https://assets.mixkit.co/active_storage/sfx/1705/1705-preview.mp3',
  HOVER: 'https://assets.mixkit.co/active_storage/sfx/2618/2618-preview.mp3',
  POPUP: 'https://assets.mixkit.co/active_storage/sfx/2354/2354-preview.mp3',
  SPARKLE: 'https://assets.mixkit.co/active_storage/sfx/2019/2019-preview.mp3',
  WHOOSH: 'https://assets.mixkit.co/active_storage/sfx/2024/2024-preview.mp3',
};

/**
 * Preload a sound file into memory
 * @param soundKey Key of the sound to preload from SOUNDS object
 * @returns Promise that resolves when sound is loaded
 */
export const preloadSound = (soundKey: keyof typeof SOUNDS): Promise<void> => {
  return new Promise((resolve, reject) => {
    try {
      if (soundCache[soundKey]) {
        resolve();
        return;
      }
      
      const audio = new Audio();
      audio.src = SOUNDS[soundKey];
      
      audio.addEventListener('canplaythrough', () => {
        soundCache[soundKey] = audio;
        resolve();
      }, { once: true });
      
      audio.addEventListener('error', (error) => {
        console.error(`Error loading sound ${soundKey}:`, error);
        reject(error);
      });
      
      // Start loading
      audio.load();
    } catch (error) {
      console.error('Error in preloadSound:', error);
      reject(error);
    }
  });
};

/**
 * Preload multiple sounds for better user experience
 * @param soundKeys Array of sound keys to preload
 * @returns Promise that resolves when all sounds are loaded
 */
export const preloadSounds = async (soundKeys: Array<keyof typeof SOUNDS>): Promise<void> => {
  try {
    await Promise.all(soundKeys.map(key => preloadSound(key)));
    console.log('All sounds preloaded successfully');
  } catch (error) {
    console.error('Error preloading sounds:', error);
  }
};

/**
 * Check if the browser supports the Web Audio API
 * @returns Boolean indicating if audio is supported
 */
export const isAudioSupported = (): boolean => {
  return typeof Audio !== 'undefined' && 
         typeof window !== 'undefined' && 
         !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Play a sound effect
 * @param soundKey Key of the sound to play from SOUNDS object
 * @param volume Volume of the sound (0-1)
 * @param loop Whether to loop the sound
 * @returns The Audio element (useful for controlling playback later)
 */
export const playSound = (
  soundKey: keyof typeof SOUNDS, 
  volume = 0.5, 
  loop = false
): HTMLAudioElement | null => {
  try {
    // Check if sound is supported
    if (!isAudioSupported()) {
      return null;
    }
    
    // Get cached sound or create new audio element
    let audio = soundCache[soundKey];
    if (!audio) {
      audio = new Audio(SOUNDS[soundKey]);
      soundCache[soundKey] = audio;
    } else {
      // Reset the audio if it was already played
      audio.currentTime = 0;
    }
    
    // Configure audio settings
    audio.volume = volume;
    audio.loop = loop;
    
    // Play the sound
    const playPromise = audio.play();
    
    // Handle play promise (to avoid the uncaught promise error in some browsers)
    if (playPromise !== undefined) {
      playPromise.catch((error) => {
        console.warn(`Sound playback was prevented: ${error}`);
      });
    }
    
    return audio;
  } catch (error) {
    console.error(`Error playing sound ${soundKey}:`, error);
    return null;
  }
};

/**
 * Stop a currently playing sound
 * @param soundKey Key of the sound to stop
 */
export const stopSound = (soundKey: keyof typeof SOUNDS): void => {
  const audio = soundCache[soundKey];
  if (audio) {
    audio.pause();
    audio.currentTime = 0;
  }
};

export default { SOUNDS, playSound, stopSound, preloadSound, preloadSounds };