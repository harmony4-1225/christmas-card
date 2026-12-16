'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { cards } from './cards';
import CarolPlayer from './carol-player';
import { cardCarols, homeCarols } from './carols';

export default function Home() {
  const dialog = useRef(null);
  const opener = useRef(null);
  const homeMusic = useRef(null);
  const cardMusic = useRef(null);
  const [selected, setSelected] = useState(cards[0]);
  const [playing, setPlaying] = useState(false);
  const [snowing, setSnowing] = useState(true);

  function openCard(card, event) {
    opener.current = event.currentTarget;
    setSelected(card);
    setPlaying(Boolean(card.preview) && !window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    homeMusic.current.pause();
    dialog.current.showModal();
    cardMusic.current.start(cardCarols[card.id]);
  }

  function closeCard() {
    cardMusic.current.pause();
    setPlaying(false);
    opener.current?.focus();
  }

  return (
    <div className="winter-page">
      <div className="snowfall snowfall-page" aria-hidden="true" hidden={!snowing} />
      <header className="site-header" id="top">
        <div className="wrap header-content">
          <a className="wordmark" href="#top"><span aria-hidden="true">✦</span> 우리의 성탄 카드</a>
          <nav className="header-actions">
            <button className="snow-toggle" type="button" aria-pressed={snowing} onClick={() => setSnowing(!snowing)}>
              <span aria-hidden="true">❄</span> 눈 효과
            </button>
            <a className="header-link" href="#cards">카드 모음 <span aria-hidden="true">↘</span></a>
          </nav>
        </div>
      </header>

      <main>
        <section className="wrap hero" aria-labelledby="hero-title">
          <div className="snowfall snowfall-hero" aria-hidden="true" hidden={!snowing} />
          <div className="hero-copy">
            <p className="season"><span aria-hidden="true">✦</span> Merry Christmas</p>
            <h1 id="hero-title">기쁜 성탄을<br />맞아<span aria-hidden="true">.</span></h1>
            <p className="greeting">같이 웃던 날이 제일 좋더라.<br />내년에도 그런 날이 많았으면 좋겠어.</p>
            <a className="primary-link" href="#cards">성탄 카드 보기 <span aria-hidden="true">↓</span></a>
            <CarolPlayer ref={homeMusic} playlist={homeCarols} />
          </div>
          <button className="hero-art" type="button" onClick={(event) => openCard(cards[0], event)} aria-label="기쁜 성탄을 맞아 카드 크게 보기">
            <Image src={cards[0].image} alt={cards[0].alt} width={1199} height={1312} sizes="(max-width: 700px) calc(100vw - 82px), 495px" preload />
          </button>
        </section>

        <section className="wrap gallery" id="cards" aria-labelledby="gallery-title">
          <div className="gallery-heading">
            <h2 id="gallery-title">성탄 카드 모음</h2>
            <p>카드를 열면 캐럴이 재생됩니다. 원본도 저장할 수 있어요.</p>
          </div>
          <ul className="card-grid">
            {cards.map((card) => (
              <li key={card.id}>
                <button className="gallery-card" type="button" onClick={(event) => openCard(card, event)}>
                  <span className="card-image">
                    <Image src={card.preview || card.image} alt="" fill sizes="(max-width: 480px) calc(100vw - 32px), (max-width: 860px) 50vw, 270px" />
                    {card.preview && <span className="motion-label">움직이는 카드</span>}
                  </span>
                  <span className="card-caption"><span>{card.title}</span><span aria-hidden="true">↗</span></span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>

      <footer className="wrap footer"><a href="#top"><span aria-hidden="true">✦</span> 우리의 성탄 카드</a></footer>

      <dialog ref={dialog} className="viewer" aria-labelledby="viewer-title" onClose={closeCard}>
        <div className="viewer-heading">
          <h2 id="viewer-title">{selected.title}</h2>
          <form method="dialog"><button className="close-button" type="submit" aria-label="카드 닫기" autoFocus>×</button></form>
        </div>
        <Image
          className="viewer-image"
          src={selected.preview && !playing ? selected.preview : selected.image}
          alt={selected.alt}
          width={selected.width}
          height={selected.height}
          sizes="(max-width: 700px) 90vw, 640px"
          unoptimized={playing}
        />
        <p className="viewer-message">{selected.description}</p>
        <CarolPlayer ref={cardMusic} />
        <div className="viewer-actions">
          {selected.preview && <button type="button" className="secondary-button" onClick={() => setPlaying(!playing)}>{playing ? '애니메이션 멈추기' : '애니메이션 재생'}</button>}
          <a className="download-button" href={selected.image} download={`${selected.title}.${selected.preview ? 'gif' : 'png'}`}>카드 저장 <span aria-hidden="true">↓</span></a>
        </div>
      </dialog>
    </div>
  );
}
