'use client';

import { useState, useEffect, useRef } from 'react';
import Player from '@vimeo/player';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { Slider } from '@/components/ui/slider';

export function HeroSection() {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const playerRef = useRef<Player | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [volume, setVolume] = useState(0);

  useEffect(() => {
    if (iframeRef.current) {
      // O muted=1 é necessário para o autoplay funcionar na maioria dos browsers.
      // A API nos permitirá controlar o som depois.
      const player = new Player(iframeRef.current);
      playerRef.current = player;

      player.on('play', () => {
        setIsPlaying(true);
      });

      player.on('pause', () => {
        setIsPlaying(false);
      });
      
      player.on('volumechange', (data) => {
        setVolume(data.volume);
        setIsMuted(data.volume === 0);
      });
      
      // Sincroniza o estado inicial
      player.getPaused().then(paused => setIsPlaying(!paused));
      player.getVolume().then(vol => {
        setVolume(vol);
        if(vol > 0) {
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
        const newMutedState = !isMuted;
        playerRef.current.setMuted(newMutedState);
        setIsMuted(newMutedState);
        // If unmuting, and volume is 0, set to a default volume
        if (!newMutedState && volume === 0) {
             playerRef.current.setVolume(0.5);
        }
    }
  };
  
  const handleVolumeChange = (value: number[]) => {
      const newVolume = value[0];
       if (playerRef.current) {
            playerRef.current.setVolume(newVolume);
            setVolume(newVolume);
            setIsMuted(newVolume === 0);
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
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-between gap-4">
          <button
            onClick={handlePlayPause}
            className="text-white hover:text-primary transition-colors"
            aria-label={isPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}
          >
            {isPlaying ? <Pause size={28} /> : <Play size={28} />}
          </button>
          <div className="flex items-center gap-2 w-32">
              <button onClick={handleMuteToggle} className="text-white hover:text-primary transition-colors">
                  {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
              </button>
              <Slider
                  value={[volume]}
                  onValueChange={handleVolumeChange}
                  max={1}
                  step={0.05}
                  className="w-full"
                  aria-label="Controle de volume"
              />
          </div>
        </div>
      </div>
    </section>
  );
}
