import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState } from
'react';
import { PREVIEW_SECONDS, beats as catalogue } from '../data/beats';
import { Beat } from '../types/beat';

interface AudioContextValue {
  currentTrack: Beat | null;
  isPlaying: boolean;
  isLoading: boolean;
  hasError: boolean;
  /** Seconds elapsed inside the demo preview. */
  progress: number;
  /** Length of the playable demo in seconds (capped at PREVIEW_SECONDS). */
  duration: number;
  volume: number;
  isMuted: boolean;
  playTrack: (beat: Beat, queue?: Beat[]) => void;
  togglePlay: (beat?: Beat) => void;
  next: () => void;
  previous: () => void;
  seek: (seconds: number) => void;
  changeVolume: (value: number) => void;
  toggleMute: () => void;
  stop: () => void;
}

const AudioPlayerContext = createContext<AudioContextValue | null>(null);

export function AudioProvider({ children }: {children: React.ReactNode;}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [queue, setQueue] = useState<Beat[]>(catalogue);
  const [currentTrackId, setCurrentTrackId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [progress, setProgress] = useState(0);
  const [duration, setDuration] = useState(PREVIEW_SECONDS);
  const [volume, setVolume] = useState(0.8);
  const [isMuted, setIsMuted] = useState(false);

  const currentTrack = useMemo(
    () => queue.find((beat) => beat.id === currentTrackId) ?? catalogue.find((beat) => beat.id === currentTrackId) ?? null,
    [queue, currentTrackId]
  );

  /* Create the single audio element once. */
  useEffect(() => {
    const audio = new Audio();
    audio.preload = 'metadata';
    audioRef.current = audio;

    const handleTime = () => {
      if (audio.currentTime >= PREVIEW_SECONDS) {
        audio.pause();
        audio.currentTime = 0;
        setProgress(0);
        setIsPlaying(false);
        return;
      }
      setProgress(audio.currentTime);
    };
    const handleMeta = () => {
      setDuration(Math.min(PREVIEW_SECONDS, audio.duration || PREVIEW_SECONDS));
      setIsLoading(false);
    };
    const handleEnded = () => {
      setIsPlaying(false);
      setProgress(0);
    };
    const handleError = () => {
      setHasError(true);
      setIsLoading(false);
      setIsPlaying(false);
    };
    const handleWaiting = () => setIsLoading(true);
    const handlePlaying = () => {
      setIsLoading(false);
      setHasError(false);
    };

    audio.addEventListener('timeupdate', handleTime);
    audio.addEventListener('loadedmetadata', handleMeta);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);
    audio.addEventListener('waiting', handleWaiting);
    audio.addEventListener('playing', handlePlaying);

    return () => {
      audio.removeEventListener('timeupdate', handleTime);
      audio.removeEventListener('loadedmetadata', handleMeta);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('waiting', handleWaiting);
      audio.removeEventListener('playing', handlePlaying);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  /* Keep the element's volume in sync. */
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.muted = isMuted;
  }, [volume, isMuted]);

  const startPlayback = useCallback((beat: Beat) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.src !== beat.audioUrl) {
      audio.src = beat.audioUrl;
      audio.currentTime = 0;
      setProgress(0);
      setDuration(PREVIEW_SECONDS);
      setIsLoading(true);
      setHasError(false);
    }
    void audio.
    play().
    then(() => setIsPlaying(true)).
    catch(() => {
      setIsPlaying(false);
      setHasError(true);
      setIsLoading(false);
    });
  }, []);

  const playTrack = useCallback(
    (beat: Beat, nextQueue?: Beat[]) => {
      if (nextQueue && nextQueue.length > 0) setQueue(nextQueue);
      setCurrentTrackId(beat.id);
      startPlayback(beat);
    },
    [startPlayback]
  );

  const togglePlay = useCallback(
    (beat?: Beat) => {
      const audio = audioRef.current;
      if (!audio) return;
      const target = beat ?? currentTrack;
      if (!target) return;

      if (target.id !== currentTrackId) {
        playTrack(target);
        return;
      }
      if (audio.paused) {
        startPlayback(target);
      } else {
        audio.pause();
        setIsPlaying(false);
      }
    },
    [currentTrack, currentTrackId, playTrack, startPlayback]
  );

  const step = useCallback(
    (direction: 1 | -1) => {
      if (queue.length === 0) return;
      const index = queue.findIndex((beat) => beat.id === currentTrackId);
      const nextIndex = index === -1 ? 0 : (index + direction + queue.length) % queue.length;
      playTrack(queue[nextIndex]);
    },
    [currentTrackId, playTrack, queue]
  );

  const next = useCallback(() => step(1), [step]);
  const previous = useCallback(() => {
    const audio = audioRef.current;
    if (audio && audio.currentTime > 3) {
      audio.currentTime = 0;
      setProgress(0);
      return;
    }
    step(-1);
  }, [step]);

  const seek = useCallback(
    (seconds: number) => {
      const audio = audioRef.current;
      if (!audio) return;
      const clamped = Math.min(duration, Math.max(0, seconds));
      audio.currentTime = clamped;
      setProgress(clamped);
    },
    [duration]
  );

  const changeVolume = useCallback((value: number) => {
    const clamped = Math.min(1, Math.max(0, value));
    setVolume(clamped);
    if (clamped > 0) setIsMuted(false);
  }, []);

  const toggleMute = useCallback(() => setIsMuted((prev) => !prev), []);

  const stop = useCallback(() => {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setIsPlaying(false);
    setProgress(0);
    setCurrentTrackId(null);
  }, []);

  const value: AudioContextValue = {
    currentTrack,
    isPlaying,
    isLoading,
    hasError,
    progress,
    duration,
    volume,
    isMuted,
    playTrack,
    togglePlay,
    next,
    previous,
    seek,
    changeVolume,
    toggleMute,
    stop
  };

  return <AudioPlayerContext.Provider value={value}>{children}</AudioPlayerContext.Provider>;
}

export function useAudio(): AudioContextValue {
  const context = useContext(AudioPlayerContext);
  if (!context) throw new Error('useAudio must be used within an AudioProvider');
  return context;
}