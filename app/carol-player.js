'use client';

import { useRef, useState } from 'react';

const carols = [
  { title: '징글벨', file: '/carols/jingle-bells.wav' },
  { title: '고요한 밤 거룩한 밤', file: '/carols/silent-night.wav' },
  { title: 'Deck the Halls', file: '/carols/deck-the-halls.wav' },
];

function shuffledCarols(previous) {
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

export default function CarolPlayer() {
  const audio = useRef(null);
  const remaining = useRef([]);
  const [track, setTrack] = useState(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  function play() {
    setFailed(false);
    audio.current.play().catch((error) => {
      if (error.name !== 'AbortError') setFailed(true);
    });
  }

  function nextTrack() {
    if (!remaining.current.length) remaining.current = shuffledCarols(track);
    const next = remaining.current.shift();
    setTrack(next);
    audio.current.src = next.file;
    play();
  }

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
        <button className="carol-button" type="button" onClick={togglePlayback}>
          <span aria-hidden="true">{playing ? 'Ⅱ' : '♪'}</span>
          {playing ? '캐럴 일시 정지' : '캐럴 듣기'}
        </button>
        {track && <button className="carol-next" type="button" onClick={nextTrack}>다음 곡</button>}
      </div>
      <p className="carol-status" role="status">{failed ? '재생할 수 없어요. 다시 시도하거나 다음 곡을 눌러 주세요.' : track?.title}</p>
    </div>
  );
}
