import { useEffect } from "preact/hooks";
import type { Platform } from "../lib/platform";
import type { UrlStore } from "../lib/url-store";
import type { GlobalState } from "../lib/global-state";
import type { FacebookState } from "../types";
import { IoClose } from "react-icons/io5";
import AutoScrollControls from "./AutoScrollControls";
import FacebookPanel from "./FacebookPanel";
import InstagramPanel from "./InstagramPanel";
import TwitterPanel from "./TwitterPanel";
import TikTokPanel from "./TikTokPanel";

interface Props {
  platform: Platform;
  store: UrlStore;
  globalState: GlobalState<FacebookState>;
  open: boolean;
  onClose: () => void;
}

export default function Panel({
  platform,
  store,
  globalState,
  open,
  onClose,
}: Props) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  // Inline styles for blur/transform: they must not depend on Tailwind's
  // @property-based variables, which don't register inside a shadow root.
  return (
    <>
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          backdropFilter: "blur(6px)",
          WebkitBackdropFilter: "blur(6px)",
        }}
        className={`fixed inset-0 bg-backdrop transition-opacity duration-300 z-[2147483646] ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        role="dialog"
        aria-label="Fast Downloader"
        aria-hidden={!open}
        inert={!open}
        style={{
          top: "50%",
          maxHeight: "calc(100vh - 1.5rem)",
          transform: open
            ? "translate(0, -50%)"
            : "translate(calc(100% + 1rem), -50%)",
        }}
        className="fixed right-3 flex w-[360px] max-w-[calc(100vw-1.5rem)] flex-col overflow-hidden rounded-2xl border border-drawer-border bg-drawer font-sans text-body transition-transform duration-300 ease-out z-[2147483647]"
      >
        <header className="flex shrink-0 items-center justify-between px-5 py-4">
          <h1 className="text-lg font-bold tracking-tight text-title">
            Fast Downloader
          </h1>
          <button
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 items-center justify-center rounded-xl text-subtle transition-colors duration-200 hover:bg-icon-hover hover:text-body cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            <IoClose size={18} />
          </button>
        </header>

        <div className="min-h-0 flex-1 space-y-3 overflow-y-auto px-5 pb-6">
          <AutoScrollControls platform={platform} />

          {platform === "facebook" && (
            <FacebookPanel store={store} globalState={globalState} />
          )}
          {platform === "instagram" && <InstagramPanel store={store} />}
          {platform === "twitter" && <TwitterPanel store={store} />}
          {platform === "tiktok" && <TikTokPanel store={store} />}
        </div>
      </div>
    </>
  );
}
