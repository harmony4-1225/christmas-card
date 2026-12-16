'use client';

import { useEffect, useEffectEvent, useRef, useState } from 'react';

let youtubeApi;

function loadYouTubeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (!youtubeApi) {
    youtubeApi = new Promise((resolve, reject) => {
      window.onYouTubeIframeAPIReady = () => resolve(window.YT);
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.onerror = () => {
        script.remove();
        youtubeApi = undefined;
        reject(new Error('YouTube player API unavailable'));
      };
      document.head.append(script);
    });
  }
  return youtubeApi;
}

export default function CarolVideo({ track, playerRef, onEnded }) {
  const container = useRef(null);
  const advance = useEffectEvent(onEnded);
  const [unavailable, setUnavailable] = useState(false);
  const [manualPlay, setManualPlay] = useState(false);
  const provider = track.vimeoId ? 'Vimeo' : 'YouTube';
  const watchUrl = track.vimeoId ? `https://vimeo.com/${track.vimeoId}` : `https://www.youtube.com/watch?v=${track.youtubeId}`;

  useEffect(() => {
    const host = container.current;
    const iframe = document.createElement('iframe');
    const url = track.vimeoId
      ? new URL(`https://player.vimeo.com/video/${track.vimeoId}?dnt=1&playsinline=1`)
      : new URL(`https://www.youtube-nocookie.com/embed/${track.youtubeId}`);
    if (track.youtubeId) {
      url.search = new URLSearchParams({ enablejsapi: '1', origin: window.location.origin, playsinline: '1', rel: '0' }).toString();
    }
    iframe.src = url.href;
    iframe.title = `${track.title} · ${track.artist} — ${provider}`;
    iframe.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    iframe.referrerPolicy = 'strict-origin-when-cross-origin';
    host.append(iframe);

    let disposed = false;
    let controls;
    let visibility;

    function whenVisible(play) {
      if (disposed) return;
      visibility = new IntersectionObserver(([entry]) => {
        if (!disposed && entry.intersectionRatio >= 0.6) {
          visibility.disconnect();
          play();
        }
      }, { threshold: 0.6 });
      visibility.observe(iframe);
    }

    async function setupPlayer() {
      if (track.vimeoId) {
        const { default: VimeoPlayer } = await import('@vimeo/player');
        if (disposed) return;
        const player = new VimeoPlayer(iframe);
        controls = {
          pause: () => { player.pause().catch(() => {}); },
          destroy: () => { player.destroy().catch(() => {}); },
        };
        playerRef.current = controls;
        player.on('play', () => { if (!disposed) setManualPlay(false); });
        player.on('ended', () => { if (!disposed) advance(); });
        player.on('error', ({ method }) => {
          if (!disposed && method !== 'play') setUnavailable(true);
        });
        await player.ready();
        whenVisible(async () => {
          try {
            if (await player.getPaused() && !disposed) await player.play();
          } catch {
            if (!disposed) setManualPlay(true);
          }
        });
        return;
      }

      const api = await loadYouTubeApi();
      if (disposed) return;
      const player = new api.Player(iframe, {
        events: {
          onReady({ target }) {
            whenVisible(() => {
              const state = target.getPlayerState();
              if (state === api.PlayerState.UNSTARTED || state === api.PlayerState.CUED) {
                target.playVideo();
              }
            });
          },
          onStateChange({ data }) {
            if (disposed) return;
            if (data === api.PlayerState.PLAYING) setManualPlay(false);
            if (data === api.PlayerState.ENDED) advance();
          },
          onAutoplayBlocked() {
            if (!disposed) setManualPlay(true);
          },
          onError() {
            if (!disposed) setUnavailable(true);
          },
        },
      });
      controls = { pause: () => player.pauseVideo?.(), destroy: () => player.destroy() };
      playerRef.current = controls;
    }

    setupPlayer().catch(() => {
      if (!disposed) setManualPlay(true);
    });

    return () => {
      disposed = true;
      visibility?.disconnect();
      if (playerRef.current === controls) playerRef.current = null;
      controls?.destroy();
      iframe.remove();
    };
  }, [track, playerRef, provider]);

  return (
    <div className="carol-video">
      <div className="carol-video-frame" ref={container} />
      {manualPlay && !unavailable && <p>재생이 자동으로 시작되지 않으면 영상의 재생 버튼을 눌러 주세요.</p>}
      {unavailable && <p>이 영상은 여기서 재생할 수 없어요. {provider}에서 듣거나 다음 곡으로 넘어가세요.</p>}
      <a href={watchUrl} target="_blank" rel="noreferrer">{provider}에서 듣기 ↗</a>
    </div>
  );
}
