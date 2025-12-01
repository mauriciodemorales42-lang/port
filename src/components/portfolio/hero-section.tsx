'use client';

import { useState, useEffect, useRef } from 'react';
import Player from '@vimeo/player';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

export function HeroSection() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<Player | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0);

  useEffect(() => {
    if (iframeRef.current) {
      const player = new Player(iframeRef.current);
      playerRef.current = player;

      player.ready().then(() => {
        player.setVolume(0); // Start muted
        setIsMuted(true);
        player.play();
        setIsPlaying(true);
      });

      player.on('play', () => {
        setIsPlaying(true);
      });

      player.on('pause', () => {
        setIsPlaying(false);
      });

      player.on('volumechange', (data: { volume: number }) => {
        setVolume(data.volume);
        if (data.volume === 0) {
          setIsMuted(true);
        } else {
          setIsMuted(false);
        }
      });

      return () => {
        player.destroy();
      };
    }
  }, []);

  const handlePlayPause = () => {
    if (playerRef.current) {
      if (isPlaying) {
        playerRef.current.pause();
      } else {
        playerRef.current.play();
      }
    }
  };
  
  const handleMuteToggle = () => {
    if (playerRef.current) {
        if (isMuted) {
            playerRef.current.setVolume(0.5); // Unmute to a default volume
        } else {
            playerRef.current.setVolume(0);
        }
    }
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newVolume = parseFloat(e.target.value);
    if (playerRef.current) {
      playerRef.current.setVolume(newVolume);
    }
  };

  return (
    <section className="relative w-full group mb-12 md:mb-20">
      <div className="relative w-full aspect-video overflow-hidden">
        <iframe
          ref={iframeRef}
          src="https://player.vimeo.com/video/1142173783?autoplay=1&loop=1&muted=1&quality=1080p&controls=0&background=1"
          className="w-full h-full"
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          title="Vídeo de Apresentação"
        ></iframe>
        <div className="absolute bottom-0 left-0 right-0 bg-black/30 p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2">
          <button onClick={handlePlayPause} className="text-white hover:text-primary transition-colors p-1">
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <div className="flex items-center gap-2 flex-grow">
             <button onClick={handleMuteToggle} className="text-white hover:text-primary transition-colors p-1">
                {isMuted ? <VolumeX size={20} /> : <Volume2 size={20} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={handleVolumeChange}
              className="w-full h-1 bg-white/30 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
