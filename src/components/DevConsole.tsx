import { useState } from "react";
import type { Game } from "../state/useGame";
import { YEARS } from "../types";
import type { Selections } from "../types";
import Modal from "./Modal";

interface Props {
  game: Game;
}

/**
 * 调试控制台：仅在 hostname=localhost 时显示。默认收起为一个小图标，
 * 点击展开面板；支持"预览微信弹窗"和"随机快进到结果页"。
 */
export default function DevConsole({ game }: Props) {
  const [open, setOpen] = useState(false);
  const [showWechatDemo, setShowWechatDemo] = useState(false);

  if (typeof window === "undefined") return null;
  if (window.location.hostname !== "localhost") return null;

  const jumpToResult = () => {
    const selections: Selections = {};
    for (const y of YEARS) {
      const list = game.songs[String(y)];
      if (!list || list.length === 0) continue;
      selections[y] = Math.floor(Math.random() * list.length);
    }
    game.debugSetState({
      screen: "result",
      currentYear: YEARS[0],
      selections,
      circleName: "江城子",
    });
    setOpen(false);
  };

  return (
    <>
      <div className="dev-console" aria-label="调试控制台">
        {open ? (
          <div className="dev-panel">
            <div className="dev-panel-head">
              <span className="dev-panel-title">调试</span>
              <button
                className="dev-close"
                onClick={() => setOpen(false)}
                aria-label="关闭"
              >
                ×
              </button>
            </div>
            <button
              className="dev-btn"
              onClick={() => {
                setShowWechatDemo(true);
                setOpen(false);
              }}
            >
              显示微信弹窗
            </button>
            <button className="dev-btn" onClick={jumpToResult}>
              快进到结果页
            </button>
          </div>
        ) : (
          <button
            className="dev-toggle"
            onClick={() => setOpen(true)}
            aria-label="打开调试控制台"
          >
            ⚙
          </button>
        )}
      </div>
      <Modal
        open={showWechatDemo}
        actions={
          <button
            className="btn-cinnabar"
            onClick={() => setShowWechatDemo(false)}
          >
            继续
          </button>
        }
      >
        <p className="modal-text">微信内打开无法保存分享图</p>
        <p className="modal-text">是否继续</p>
      </Modal>
    </>
  );
}
