"use client";

import type { CSSProperties } from "react";
import "./kelir.css";
import type { Wedding } from "../data";
import { Reveal } from "../Reveal";
import { A } from "./ImageScene";
import type { ScenePhase } from "./Scenes";

/* ═══════════════════════════════════════════════════════════════
   Tema "Kelir Lawas" — lukisan lama nuansa mauve / dusty rose.
   Ciri khas SAKAWITARA: gunungan besar diputar terpilin seperti
   dalang, baru setelah itu nama mempelai muncul di dalamnya.
   ═══════════════════════════════════════════════════════════════ */

function Img({ src, className, style, flip }: { src: string; className?: string; style?: CSSProperties; flip?: boolean }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={`${A}/${src}.webp`} alt="" draggable={false} className={className} style={{ ...style, ...(flip ? { transform: "scaleX(-1)" } : null) }} />
  );
}

const CARD: CSSProperties = { backgroundImage: `url(${A}/kl-kartu.webp)` };

/** Foto di dalam bingkai berbentuk gunungan (foto dipotong mengikuti bentuk bingkai). */
export function GununganPhoto({ src, className = "" }: { src: string | null; className?: string }) {
  const mask = `url(${A}/kl-bingkai-mask.webp)`;
  return (
    <div className={`kl-gphoto ${className}`}>
      {src && (
        <div className="kl-gphoto-in" style={{ WebkitMaskImage: mask, maskImage: mask }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="" />
        </div>
      )}
      <Img src="kl-bingkai" className="kl-gphoto-frame" />
    </div>
  );
}

/* ───────────── Scene latar (tetap di belakang seluruh undangan) ───────────── */
export function SceneKelir() {
  return (
    <div className="kl">
      <div className="kl-cam">
        <Img src="kl-langit" className="kl-sky" />
        <div className="kl-stage">
          <div className="kl-atap">
            <Img src="kl-atap" />
          </div>
          <div className="kl-gk kl-gk-l">
            <Img src="kl-gunungan-kecil" />
          </div>
          <div className="kl-gk kl-gk-r">
            <Img src="kl-gunungan-kecil" />
          </div>
        </div>
        <div className="kl-tree kl-tree-l">
          <Img src="kl-pohon" />
        </div>
        <div className="kl-tree kl-tree-r">
          <Img src="kl-pohon" flip />
        </div>
        <div className="kl-semak">
          <Img src="kl-semak" />
        </div>
        <div className="kl-doves">
          <Img src="kl-merpati" />
        </div>
      </div>
      <span className="kl-haze" />
    </div>
  );
}

/* ───────────── Cover ───────────── */
export function CoverKelir({ wedding, guest, phase, onOpen }: { wedding: Wedding; guest: string; phase: ScenePhase; onOpen: () => void }) {
  return (
    <div className={`sc-cover cover-photo cover-kelir is-${phase}`}>
      <div className="cs-sky" style={{ backgroundImage: `url(${A}/kl-langit.webp)` }} />
      <div className="kc-tree kc-tree-l">
        <Img src="kl-pohon" />
      </div>
      <div className="kc-tree kc-tree-r">
        <Img src="kl-pohon" flip />
      </div>
      <div className="kc-semak">
        <Img src="kl-semak" />
      </div>
      <div className="sc-cover-body kc-body">
        <span className="kc-kicker">Pernikahan</span>
        <GununganPhoto src={wedding.photos.cover} className="kc-photo" />
        <h1 className="kc-names">
          {wedding.groom.nick} <i>&amp;</i> {wedding.bride.nick}
        </h1>
        <div className="sc-guest">
          <span>Kepada Yth. Bapak/Ibu/Saudara/i</span>
          <strong>{guest}</strong>
          <em>*Mohon maaf apabila ada kesalahan penulisan nama/gelar</em>
        </div>
        <button type="button" className="sc-open" onClick={onOpen}>
          <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden>
            <path fill="currentColor" d="M20 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2Zm0 4-8 5-8-5V6l8 5 8-5v2Z" />
          </svg>
          <span className="lbl">Buka Undangan</span>
        </button>
      </div>
    </div>
  );
}

/* ───────────── Judul: gunungan besar diputar terpilin, lalu nama ───────────── */
const STRIPS = 18;
export function KelirTitle({ wedding }: { wedding: Wedding }) {
  const url = `url(${A}/kl-gunungan.webp)`;
  return (
    <section id="sx-home" className="sx-title kl-title">
      <div className="kl-big">
        {Array.from({ length: STRIPS }).map((_, i) => {
          const face = { backgroundImage: url, backgroundSize: `100% ${STRIPS * 100}%`, backgroundPosition: `0 ${(i / (STRIPS - 1)) * 100}%` };
          return (
            <div key={i} className="kl-strip" style={{ top: `${(i / STRIPS) * 100}%`, ["--lag" as string]: `${(STRIPS - 1 - i) * 45}ms` }}>
              <i className="kl-f" style={face} />
              <i className="kl-b" style={face} />
            </div>
          );
        })}
        <div className="kl-big-text">
          <span className="kt-a">Pernikahan</span>
          <span className="kt-b">{wedding.groom.nick}</span>
          <span className="kt-c">&amp;</span>
          <span className="kt-d">{wedding.bride.nick}</span>
          <span className="kt-e">{wedding.dateLabel}</span>
        </div>
      </div>
    </section>
  );
}

/* ───────────── Ayat di dalam gapura lengkung ───────────── */
export function KelirArch() {
  return (
    <section className="sx-sec kl-arch-sec">
      <Reveal variant="up">
        <div className="kl-arch">
          <Img src="kl-gapura" className="kl-arch-img" />
          <div className="kl-arch-text">
            <p>
              “Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.”
            </p>
            <span>QS. Ar-Rum : 21</span>
          </div>
        </div>
      </Reveal>
      <div className="kl-wayang">
        <Img src="kl-wayang" />
      </div>
      <div className="kl-bird">
        <Img src="kl-cendrawasih" />
      </div>
    </section>
  );
}

/* ───────────── Kartu mempelai + rusa ───────────── */
export function KelirCouple({ wedding }: { wedding: Wedding }) {
  const p = (t: string) => {
    const i = t.indexOf(" dari ");
    return i < 0 ? ["", t] : [t.slice(0, i + 5), t.slice(i + 6)];
  };
  const [gl, gp] = p(wedding.groom.parents);
  const [bl, bp] = p(wedding.bride.parents);
  return (
    <section id="sx-mempelai" className="sx-sec kl-couple-sec">
      <Reveal variant="up">
        <div className="kl-card" style={CARD}>
          <p className="kl-salam">Assalamu&apos;alaikum Warahmatullahi Wabarakatuh</p>
          <p className="kl-lead">
            Maha Suci Allah yang telah menciptakan makhluk-Nya berpasang-pasangan. Dengan memohon rahmat dan ridho-Nya, kami bermaksud menyelenggarakan pernikahan putra-putri kami:
          </p>
          <GununganPhoto src={wedding.photos.groom} className="kl-pp" />
          <h3 className="kl-name">{wedding.groom.full}</h3>
          <p className="kl-par">
            {gl}
            <br />
            <b>{gp}</b>
          </p>
          <span className="kl-dengan">dengan</span>
          <GununganPhoto src={wedding.photos.bride} className="kl-pp" />
          <h3 className="kl-name">{wedding.bride.full}</h3>
          <p className="kl-par">
            {bl}
            <br />
            <b>{bp}</b>
          </p>
        </div>
      </Reveal>
      <div className="kl-rusa">
        <Img src="kl-rusa" />
      </div>
    </section>
  );
}

/* ───────────── Selingan: pertunjukan wayang ───────────── */
export function KelirInterlude() {
  return (
    <section className="sx-sec kl-inter">
      <div className="kl-inter-doves">
        <Img src="kl-merpati" />
      </div>
      <Reveal variant="zoom">
        <Img src="kl-kelir" className="kl-kelir" />
      </Reveal>
      <Reveal variant="up" delay={200}>
        <p className="kl-inter-text">Ngunduh berkah, nyawiji ing tresna</p>
      </Reveal>
    </section>
  );
}

/* ───────────── Kartu acara + penari ───────────── */
export function KelirEvents({ wedding }: { wedding: Wedding }) {
  const [day, rest] = wedding.dateLabel.split(", ");
  return (
    <section id="sx-acara" className="sx-sec kl-event-sec">
      {wedding.events.map((ev, i) => (
        <Reveal key={ev.title} variant="up" delay={i * 120}>
          <div className="kl-card kl-ev" style={CARD}>
            <h3 className="kl-ev-t">{ev.title}</h3>
            <span className="kl-ev-day">{day}</span>
            <span className="kl-ev-date">{rest}</span>
            <span className="kl-ev-lbl">Waktu</span>
            <span className="kl-ev-v">{ev.time}</span>
            <span className="kl-ev-lbl">Tempat Acara</span>
            <span className="kl-ev-v">
              <b>{ev.place}</b>
            </span>
            <span className="kl-ev-addr">{ev.address}</span>
            <a className="pill" href={ev.maps} target="_blank" rel="noreferrer">
              Google Maps
            </a>
          </div>
        </Reveal>
      ))}
      <div className="kl-penari">
        <Img src="kl-penari" />
      </div>
    </section>
  );
}

/* ───────────── Penutup: foto di bingkai gunungan ───────────── */
export function KelirClosing({ wedding }: { wedding: Wedding }) {
  return (
    <section className="sx-sec kl-close">
      <Reveal variant="zoom">
        <GununganPhoto src={wedding.photos.closing} className="kl-close-photo" />
      </Reveal>
      <Reveal variant="up" delay={150}>
        <div className="kl-close-text">
          <p>Merupakan suatu kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.</p>
          <p>Wassalamu&apos;alaikum Warahmatullahi Wabarakatuh</p>
          <span>Kami yang berbahagia</span>
          <strong>
            {wedding.groom.nick} &amp; {wedding.bride.nick}
          </strong>
        </div>
      </Reveal>
      <div className="kl-close-gk kl-close-gk-l">
        <Img src="kl-gunungan-kecil" />
      </div>
      <div className="kl-close-gk kl-close-gk-r">
        <Img src="kl-gunungan-kecil" />
      </div>
      <footer className="sx-foot">SAKAWITARA · Wedding &amp; Creative</footer>
    </section>
  );
}
