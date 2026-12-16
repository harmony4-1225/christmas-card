'use client';

import { useImperativeHandle, useRef, useState } from 'react';
import CarolVideo from './carol-video';

function shuffledCarols(carols, previous) {
  const order = [...carols];
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }

  if (order[0] === previous) {
    const j = 1 + Math.floor(Math.random() * (order.length - 1));
    [order[0], order[j]] = [order[j], order[0]];
  }
  return order;
}

export default function CarolPlayer({ ref, playlist }) {
  const audio = useRef(null);
  const video = useRef(null);
  const activePlaylist = useRef(playlist);
  const remaining = useRef([]);
  const [track, setTrack] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);
  const hasVideo = Boolean(track && !track.file);

  function play() {
    const player = audio.current;
    setFailed(false);
    if (player.error) player.load();
    player.play().catch((error) => {
      if (error.name !== 'AbortError') setFailed(true);
    });
  }

  function nextTrack() {
    if (!remaining.current.length) remaining.current = shuffledCarols(activePlaylist.current, track);
    const next = remaining.current.shift();
    video.current?.pause();
    setTrack(next);
    setFailed(false);
    if (!next.file) {
      audio.current.pause();
      return;
    }
    audio.current.src = next.file;
    play();
  }

  useImperativeHandle(ref, () => ({
    start(carols) {
      activePlaylist.current = carols;
      remaining.current = shuffledCarols(carols);
      nextTrack();
    },
    pause() {
      audio.current.pause();
      if (hasVideo) {
        video.current?.pause();
        setTrack(null);
      }
    },
  }));

  function togglePlayback() {
    if (!track) {
      nextTrack();
    } else if (audio.current.paused) {
      play();
    } else {
      audio.current.pause();
    }
  }

  return (
    <div className="carol-player" role="group" aria-label="캐럴 재생기">
      <audio
        ref={audio}
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={nextTrack}
      />
      <div className="carol-controls">
        {!hasVideo && <button className="carol-button" type="button" onClick={togglePlayback}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '♪'}</span>
          {playing ? '캐럴 일시 정지' : '캐럴 듣기'}
        </button>}
        {track && <button className="carol-next" type="button" onClick={nextTrack}>다음 곡</button>}
      </div>
      <p className="carol-status" role="status">{failed ? '재생할 수 없어요. 다시 시도하거나 다음 곡을 눌러 주세요.' : track?.title}{track?.artist && ` · ${track.artist}`}</p>
      {hasVideo && <CarolVideo key={track.title} track={track} playerRef={video} onEnded={nextTrack} />}
    </div>
  );
}
