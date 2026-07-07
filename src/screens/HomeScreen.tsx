import { useState } from "react";
import Modal from "../components/Modal";
import { isWechatBrowser } from "../lib/isWechat";

interface Props {
  onStart: () => void;
}
export default function HomeScreen({ onStart }: Props) {
  const [showWechatTip, setShowWechatTip] = useState(false);

  const handleStart = () => {
    if (isWechatBrowser()) {
      setShowWechatTip(true);
      return;
    }
    onStart();
  };

  return (
    <div className="screen home">
      <img
        className="home-title"
        src="/assets/home-title.png"
        alt="我的古风十年"
      />
      <p className="subtitle ornamented">选出当年最爱</p>
      <button className="btn-cinnabar" onClick={handleStart}>
        开始
      </button>
      <Modal
        open={showWechatTip}
        actions={
          <button
            className="btn-cinnabar"
            onClick={() => {
              setShowWechatTip(false);
              onStart();
            }}
          >
            继续
          </button>
        }
      >
        <p className="modal-text">微信内打开无法保存分享图</p>
        <p className="modal-text">是否继续</p>
      </Modal>
    </div>
  );
}
