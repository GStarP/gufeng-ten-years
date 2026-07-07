import { useRef, useState } from "react";
import type { Game } from "../state/useGame";
import { YEARS } from "../types";
import CoverImage from "../components/CoverImage";
import Modal from "../components/Modal";
import QrCode from "../components/QrCode";
import { exportElementImage } from "../lib/exportElementImage";

interface Props {
  game: Game;
}
export default function ResultScreen({ game }: Props) {
  const { state, songs } = game;
  const scrollRef = useRef<HTMLDivElement>(null);
  const [saving, setSaving] = useState(false);

  const onSave = () => {
    if (!scrollRef.current) return;
    void exportElementImage(scrollRef.current, "gufeng-ten-years.png", {
      onLoading: () => setSaving(true),
      onDone: () => setSaving(false),
    }).catch(() => {});
  };

  return (
    <div className="app-frame result-layout">
      <div className="scroll result-poster" ref={scrollRef}>
        <div className="head">
          <div className="circlename">{state.circleName}</div>
          <img className="de" src="/assets/de-badge.png" alt="的" />
          <div className="sub">古风十年</div>
        </div>
        <img
          className="result-divider"
          src="/assets/result-divider.png"
          alt="分隔线"
        />
        <div className="blocks">
          {YEARS.map((y) => {
            const idx = state.selections[y];
            const song =
              idx !== undefined ? songs[String(y)]?.[idx] : undefined;
            if (!song) return null;
            return (
              <div className="block" key={y}>
                <CoverImage
                  src={song.cover}
                  alt={`${song.title} 封面`}
                  className="cover"
                />
                <div className="yr">{y}</div>
                <div className="vr" aria-hidden="true" />
                <div className="meta">
                  <div className="t">{song.title}</div>
                  <div className="a">{song.artist}</div>
                </div>
              </div>
            );
          })}
        </div>
        <div className="qr-row">
          <span className="txt">分享我的古风十年</span>
          <QrCode text={window.location.href} />
        </div>
      </div>
      <div className="result-bar">
        <button
          className="bar-btn"
          onClick={() => window.location.reload()}
          disabled={saving}
        >
          重新开始
        </button>
        <button
          className="bar-btn primary"
          onClick={onSave}
          disabled={saving}
        >
          保存图片
        </button>
      </div>
      <Modal open={saving}>
        <p className="modal-text">生成中…</p>
      </Modal>
    </div>
  );
}
