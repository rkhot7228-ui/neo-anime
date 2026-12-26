import { useEffect, useRef } from 'react';
import { Download, Smartphone, X } from 'lucide-react';

interface InstallModalProps {
  open: boolean;
  onClose: () => void;
}

export function InstallModal({ open, onClose }: InstallModalProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="install-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      style={{ width: 'min(92vw, 480px)' }}
    >
      <div className="liquid-glass" style={{ borderRadius: 20, padding: 22 }}>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <h1 id="install-title" className="section-title">
            Install or Download NEO.ANIME
          </h1>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close install dialog"
            className="liquid-pill"
            style={{
              width: 34,
              height: 34,
              borderRadius: 10,
              color: 'var(--text-primary)',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
            }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12, fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
          <div className="liquid-glass-subtle" style={{ padding: 12, borderRadius: 12 }}>
            <div style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4, display: 'flex', alignItems: 'center', gap: 6 }}>
              <Smartphone size={15} color="var(--accent)" />
              Install as an App (PC, Android, iOS)
            </div>
            <ul style={{ margin: '4px 0 0', paddingLeft: 18, lineHeight: 1.55 }}>
              <li><strong>Chrome / Edge (PC):</strong> Click the install icon in the address bar (or <code>⋮ → Install NEO.ANIME</code>).</li>
              <li><strong>Android (Chrome):</strong> Tap <code>⋮ → Add to Home screen → Install</code>.</li>
              <li><strong>iPhone / iPad (Safari):</strong> Tap <strong>Share → Add to Home Screen</strong>.</li>
            </ul>
          </div>

          <a
            href="https://github.com/rkhot7228-ui/neo-anime/archive/refs/heads/main.zip"
            className="btn-accent"
            style={{
              height: 42,
              borderRadius: 11,
              textDecoration: 'none',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 8,
              fontSize: '0.86rem',
            }}
          >
            <Download size={16} />
            Download Full Source Code (ZIP)
          </a>
        </div>
      </div>
    </dialog>
  );
}
