import React from "react";
import type { AnimeSong, AnimeWork } from "../../lib/dataMapper";
import { ANIME_STATUS_LABEL, animeVtName, annictWorkUrl } from "../../lib/anime";
import { AnimeThumb } from "./AnimeCard";
import Modal from "./Modal";
import ExternalIcon from "./ExternalIcon";

/** 詳細の 1 行（値が無ければ出さない）。 */
const Row: React.FC<{ label: string; children?: React.ReactNode }> = ({ label, children }) =>
  children ? (
    <div className="grid grid-cols-[6.5rem_1fr] gap-4 py-3 sm:grid-cols-[8rem_1fr]">
      <dt className="text-[13px] tracking-wide" style={{ color: "var(--text-muted)" }}>
        {label}
      </dt>
      <dd className="text-[15px] leading-relaxed" style={{ color: "var(--text-body)" }}>
        {children}
      </dd>
    </div>
  ) : null;

/** 主題歌の行の中身: 1 曲 1 行で「曲名」＋アーティスト（副テキスト色）。曲が無ければ undefined（Row ごと出さない）。 */
const songList = (songs?: AnimeSong[]) =>
  songs && songs.length > 0 ? (
    <ul className="flex flex-col gap-1">
      {songs.map((s, i) => (
        // アーティストは途中で折り返さず、入らなければ次の行へ（間は空白にして、折り返した行の頭に空きを残さない）
        <li key={i}>
          「{s.title}」
          {s.artist && " "}
          {s.artist && (
            <span className="inline-block" style={{ color: "var(--text-secondary)" }}>
              {s.artist}
            </span>
          )}
        </li>
      ))}
    </ul>
  ) : undefined;

const ExternalLink: React.FC<{ href: string; children: React.ReactNode }> = ({ href, children }) => (
  <a href={href} target="_blank" rel="noopener noreferrer" className="link-quiet text-[15px]">
    {children} <ExternalIcon />
  </a>
);

/**
 * アニメの詳細ポップアップ。画像とタイトルは一覧のカードから View Transition でモーフする
 * （Works の一覧 → 詳細と同じ view-transition-class）。外枠（背景・パネル・閉じ方）は Modal と共通。
 */
const AnimeModal: React.FC<{ work: AnimeWork; onClose: () => void }> = ({ work, onClose }) => {
  const facts = [
    work.season,
    work.media,
    work.episodes ? `全${work.episodes}話` : undefined,
  ].filter(Boolean);
  const titleId = `anime-modal-title-${work.id}`;

  return (
    <Modal labelledBy={titleId} onClose={onClose}>
      <AnimeThumb sources={[work.image, work.avatar]} vtName={animeVtName("img", work.id)} eager />
      <div className="px-6 pb-8 pt-6 sm:px-8">
        <p className="text-[13px] tracking-wide" style={{ color: "var(--text-secondary)" }}>
          {ANIME_STATUS_LABEL[work.status]}
          {facts.length > 0 && <span aria-hidden className="mx-2">·</span>}
          {facts.join(" · ")}
        </p>
        <h2 id={titleId} className="mt-2 text-[21px] font-semibold leading-snug sm:text-[23px]">
          <span
            className="vt-anime-title"
            style={{ color: "var(--text-primary)", viewTransitionName: animeVtName("title", work.id) }}
          >
            {work.title}
          </span>
        </h2>

        <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2">
          {work.url && <ExternalLink href={work.url}>公式サイト</ExternalLink>}
          <ExternalLink href={annictWorkUrl(work.id)}>Annict</ExternalLink>
          {work.wikipediaUrl && <ExternalLink href={work.wikipediaUrl}>Wikipedia</ExternalLink>}
          {work.hashtag && (
            <ExternalLink href={`https://x.com/hashtag/${encodeURIComponent(work.hashtag)}`}>#{work.hashtag}</ExternalLink>
          )}
        </div>

        <dl className="mt-6 divide-y divide-white/[0.08]">
          <Row label="原作">{work.original}</Row>
          <Row label="監督">{work.director}</Row>
          <Row label="アニメーション制作">{work.studio}</Row>
          {/* 主題歌（anime-songs のシート）。届く前・シートに無い作品は行ごと出さない */}
          <Row label="OP">{songList(work.songs?.op)}</Row>
          <Row label="ED">{songList(work.songs?.ed)}</Row>
          <Row label="主題歌">{songList(work.songs?.theme)}</Row>
          <Row label="キャスト">
            {work.cast.length > 0 && (
              <ul className="flex flex-col gap-1">
                {work.cast.map((c, i) => (
                  <li key={i}>
                    {c.character && (
                      <span style={{ color: "var(--text-secondary)" }}>
                        {c.character}
                        <span aria-hidden className="mx-1.5">
                          ·
                        </span>
                      </span>
                    )}
                    {c.actor}
                  </li>
                ))}
              </ul>
            )}
          </Row>
          <Row label="Annict">
            {work.watchers ? `${work.watchers.toLocaleString("ja-JP")} 人が記録` : undefined}
          </Row>
        </dl>
      </div>
    </Modal>
  );
};

export default AnimeModal;
