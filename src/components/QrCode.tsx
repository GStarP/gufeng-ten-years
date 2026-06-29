import { useEffect, useRef } from "react";
import QRCode from "qrcode";

interface Props {
  text: string;
  size?: number;
}
export default function QrCode({ text, size = 64 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (ref.current)
      QRCode.toCanvas(ref.current, text, { width: size, margin: 1 }).catch(
        () => {},
      );
  }, [text, size]);
  return <canvas ref={ref} role="img" aria-label="二维码" />;
}
