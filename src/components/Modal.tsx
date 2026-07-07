import type { ReactNode } from "react";

interface Props {
  open: boolean;
  children: ReactNode;
  /** 底部按钮区。传入则显示，不传则为纯提示态（如 loading）。 */
  actions?: ReactNode;
}

export default function Modal({ open, children, actions }: Props) {
  if (!open) return null;
  return (
    <div className="modal-mask" role="dialog" aria-modal="true">
      <div className="modal-card">
        <div className="modal-body">{children}</div>
        {actions ? <div className="modal-actions">{actions}</div> : null}
      </div>
    </div>
  );
}
