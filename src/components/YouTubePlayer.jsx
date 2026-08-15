import React, { useEffect, useRef } from 'react';

const YouTubePlayer = ({
  youtubeId,
  isPlaying,
  volume,
  seekTime,
  onPlayerReady,
  onStateChange,
  onTimeUpdate,
  onDurationChange,
  onError
}) => {
  const playerRef = useRef(null);
  const containerRef = useRef(null);
  const pollIntervalRef = useRef(null);
  const isPlayerReadyRef = useRef(false);
  const currentVideoIdRef = useRef(null);
  const isPlayingRef = useRef(isPlaying);

  // Keep isPlayingRef synced for callbacks
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  // Initialize YouTube IFrame API ONCE on mount
  useEffect(() => {
    let isSubscribed = true;

    const loadYouTubeAPI = () => {
      if (window.YT && window.YT.Player) {
        initPlayer();
        return;
      }

      if (!document.getElementById('youtube-iframe-api')) {
        const tag = document.createElement('script');
        tag.id = 'youtube-iframe-api';
        tag.src = 'https://www.youtube.com/iframe_api';
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
      }

      const previousOnReady = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (previousOnReady) previousOnReady();
        if (isSubscribed) {
          initPlayer();
        }
      };
    };

    const initPlayer = () => {
      if (playerRef.current || !containerRef.current) return;
      if (!youtubeId) return;

      console.log('[YouTube] Initializing player with video:', youtubeId);
      currentVideoIdRef.current = youtubeId;

      try {
        playerRef.current = new window.YT.Player(containerRef.current, {
          videoId: youtubeId,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            modestbranding: 1,
            rel: 0,
            origin: window.location.origin
          },
          events: {
            onReady: (event) => {
              if (!isSubscribed) return;
              console.log('[YouTube] Player onReady fired');
              isPlayerReadyRef.current = true;

              const duration = event.target.getDuration();
              if (onDurationChange && duration) {
                onDurationChange(duration);
              }
              if (volume !== undefined && event.target.setVolume) {
                event.target.setVolume(volume);
              }
              if (onPlayerReady) {
                onPlayerReady();
              }

              // If playback was requested before onReady completed, play now
              if (isPlayingRef.current && event.target.playVideo) {
                event.target.playVideo();
              }
            },
            onStateChange: (event) => {
              if (!isSubscribed) return;
              const state = event.data;

              // Log readable state name
              let stateName = 'UNKNOWN';
              if (window.YT && window.YT.PlayerState) {
                if (state === window.YT.PlayerState.PLAYING) stateName = 'PLAYING';
                else if (state === window.YT.PlayerState.PAUSED) stateName = 'PAUSED';
                else if (state === window.YT.PlayerState.BUFFERING) stateName = 'BUFFERING';
                else if (state === window.YT.PlayerState.ENDED) stateName = 'ENDED';
                else if (state === window.YT.PlayerState.CUED) stateName = 'CUED';
              }
              console.log(`[YouTube] Player state: ${stateName} (${state})`);

              // If CUED (5) and playback is requested, issue playVideo()
              if (state === 5 && isPlayingRef.current && event.target.playVideo) {
                console.log('[YouTube] State is CUED while isPlaying=true -> Triggering playVideo()');
                event.target.playVideo();
              }

              if (onStateChange) {
                onStateChange(state);
              }

              if (event.target.getDuration && onDurationChange) {
                const dur = event.target.getDuration();
                if (dur) onDurationChange(dur);
              }
            },
            onError: (event) => {
              if (!isSubscribed) return;
              console.log('[YouTube] Player error code:', event.data);
              let msg = 'Unable to play this track';
              if (event.data === 101 || event.data === 150 || event.data === 153) {
                msg = 'Track playback restricted by owner';
              } else if (event.data === 2 || event.data === 5) {
                msg = 'Invalid video parameter';
              }
              if (onError) onError(msg);
            }
          }
        });
      } catch (err) {
        console.error('[YouTube] Player initialization error:', err);
        if (onError) onError('Player initialization failed');
      }
    };

    loadYouTubeAPI();

    return () => {
      isSubscribed = false;
      isPlayerReadyRef.current = false;
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
      if (playerRef.current && playerRef.current.destroy) {
        try {
          playerRef.current.destroy();
        } catch (e) {
          // Ignore destruction errors on unmount
        }
        playerRef.current = null;
      }
    };
  }, []); // Run ONCE on mount

  // Handle YouTube Video ID changes using loadVideoById / cueVideoById
  useEffect(() => {
    if (!youtubeId) return;

    if (currentVideoIdRef.current === youtubeId && isPlayerReadyRef.current) {
      return;
    }

    currentVideoIdRef.current = youtubeId;
    console.log('[YouTube] Loading video:', youtubeId);

    const player = playerRef.current;
    if (player && isPlayerReadyRef.current) {
      try {
        if (onDurationChange) onDurationChange(0);
        if (onTimeUpdate) onTimeUpdate(0);

        if (isPlaying) {
          if (player.loadVideoById) {
            player.loadVideoById(youtubeId);
          }
        } else {
          if (player.cueVideoById) {
            player.cueVideoById(youtubeId);
          }
        }
      } catch (err) {
        console.error('[YouTube] Error changing video ID:', err);
      }
    }
  }, [youtubeId, isPlaying, onDurationChange, onTimeUpdate]);

  // Handle Play / Pause commands from props
  useEffect(() => {
    const player = playerRef.current;
    if (!player || !isPlayerReadyRef.current) return;

    try {
      const state = player.getPlayerState ? player.getPlayerState() : null;
      console.log('[YouTube] Syncing play/pause. isPlaying:', isPlaying, 'Current YT state:', state);

      if (isPlaying) {
        if (state !== 1 && state !== 3) {
          player.playVideo();
        }
      } else {
        if (state === 1 || state === 3) {
          player.pauseVideo();
        }
      }
    } catch (e) {
      console.error('[YouTube] Error syncing play/pause state:', e);
    }
  }, [isPlaying]);

  // Handle Seek commands from props
  useEffect(() => {
    if (seekTime === null || seekTime === undefined) return;
    const player = playerRef.current;
    if (player && isPlayerReadyRef.current && player.seekTo) {
      try {
        player.seekTo(seekTime, true);
        if (onTimeUpdate) onTimeUpdate(seekTime);
      } catch (e) {
        // Ignore API transient errors
      }
    }
  }, [seekTime, onTimeUpdate]);

  // Handle Volume changes
  useEffect(() => {
    const player = playerRef.current;
    if (player && isPlayerReadyRef.current && player.setVolume && volume !== undefined) {
      try {
        player.setVolume(volume);
      } catch (e) {
        // Ignore API transient errors
      }
    }
  }, [volume]);

  // Polling current time when playing
  useEffect(() => {
    if (isPlaying) {
      pollIntervalRef.current = setInterval(() => {
        const player = playerRef.current;
        if (player && isPlayerReadyRef.current && player.getCurrentTime) {
          try {
            const current = player.getCurrentTime();
            if (onTimeUpdate && typeof current === 'number') {
              onTimeUpdate(current);
            }
          } catch (e) {
            // Ignore API transient errors
          }
        }
      }, 300);
    } else {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    }

    return () => {
      if (pollIntervalRef.current) {
        clearInterval(pollIntervalRef.current);
      }
    };
  }, [isPlaying, onTimeUpdate]);

  return (
    <div className="absolute -top-[9999px] -left-[9999px] w-[200px] h-[200px] opacity-0 pointer-events-none overflow-hidden">
      <div ref={containerRef} className="w-full h-full" />
    </div>
  );
};

export default YouTubePlayer;
