import { useState } from "preact/hooks";
import {
  startAutoScroll,
  stopAutoScroll,
  isAutoScrolling,
} from "../lib/auto-scroll";
import type { Platform } from "../lib/platform";
import { Section, Button } from "./ui";

interface Props {
  platform: Platform;
}

export default function AutoScrollControls({ platform }: Props) {
  const [scrolling, setScrolling] = useState(isAutoScrolling());

  const handleStart = () => {
    const selector =
      platform === "instagram" &&
      location.pathname.includes("your_activity/interactions/likes")
        ? '[data-bloks-name="bk.components.Collection"]'
        : undefined;
    startAutoScroll(selector);
    setScrolling(true);
  };

  const handleStop = () => {
    stopAutoScroll();
    setScrolling(false);
  };

  return (
    <Section title="Auto Scroll">
      <div className="flex gap-2">
        <Button
          tone="success"
          onClick={handleStart}
          disabled={scrolling}
          className="flex-1"
        >
          Start
        </Button>
        <Button
          tone="danger"
          onClick={handleStop}
          disabled={!scrolling}
          className="flex-1"
        >
          Stop
        </Button>
      </div>
    </Section>
  );
}
