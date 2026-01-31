import { useState, useEffect, useRef, useCallback } from 'react';
import { AppState, AppStateStatus } from 'react-native';
import { SessionStatus } from '../types';
import { minutesToSeconds } from '../utils/time';

interface UseTimerReturn {
  timeRemaining: number;
  isRunning: boolean;
  isPaused: boolean;
  status: SessionStatus;
  progress: number;
  start: () => void;
  pause: () => void;
  resume: () => void;
  stop: () => void;
  reset: () => void;
  setDuration: (minutes: number) => void;
}

export const useTimer = (initialDurationMinutes: number = 25): UseTimerReturn => {
  const [duration, setDurationState] = useState(minutesToSeconds(initialDurationMinutes));
  const [timeRemaining, setTimeRemaining] = useState(duration);
  const [status, setStatus] = useState<SessionStatus>('idle');
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const backgroundTimeRef = useRef<number>(0);
  const pausedTimeRef = useRef<number>(0);

  const isRunning = status === 'running';
  const isPaused = status === 'paused';
  const progress = duration > 0 ? ((duration - timeRemaining) / duration) : 0;

  // Handle app state changes (background/foreground)
  useEffect(() => {
    const subscription = AppState.addEventListener('change', (nextAppState: AppStateStatus) => {
      if (nextAppState === 'background' && isRunning) {
        backgroundTimeRef.current = Date.now();
      } else if (nextAppState === 'active' && isRunning && backgroundTimeRef.current > 0) {
        const timeElapsed = Math.floor((Date.now() - backgroundTimeRef.current) / 1000);
        setTimeRemaining((prev) => Math.max(0, prev - timeElapsed));
        backgroundTimeRef.current = 0;
      }
    });

    return () => {
      subscription.remove();
    };
  }, [isRunning]);

  const start = useCallback(() => {
    if (status === 'idle') {
      setStatus('running');
      setTimeRemaining(duration);
    }
  }, [status, duration]);

  const pause = useCallback(() => {
    if (status === 'running') {
      setStatus('paused');
      pausedTimeRef.current = Date.now();
    }
  }, [status]);

  const resume = useCallback(() => {
    if (status === 'paused') {
      setStatus('running');
      pausedTimeRef.current = 0;
    }
  }, [status]);

  const stop = useCallback(() => {
    setStatus('completed');
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const reset = useCallback(() => {
    setStatus('idle');
    setTimeRemaining(duration);
    pausedTimeRef.current = 0;
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, [duration]);

  const setDuration = useCallback((minutes: number) => {
    const seconds = minutesToSeconds(minutes);
    setDurationState(seconds);
    if (status === 'idle') {
      setTimeRemaining(seconds);
    }
  }, [status]);

  // Timer countdown effect
  useEffect(() => {
    if (status === 'running') {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((prev) => {
          if (prev <= 1) {
            stop();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [status, stop]);

  return {
    timeRemaining,
    isRunning,
    isPaused,
    status,
    progress,
    start,
    pause,
    resume,
    stop,
    reset,
    setDuration,
  };
};
