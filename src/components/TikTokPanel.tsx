import { useState } from "preact/hooks";
import type { UrlStore } from "../lib/url-store";
import { CATEGORY } from "../lib/url-store";
import { useUrlStore } from "../hooks/useUrlStore";
import { tiktokConfig } from "../lib/interceptors/tiktok";
import { SiTiktok } from "react-icons/si";
import { Section, Row, Option, Button, Select } from "./ui";

type Format = "entries" | "bash" | "node";

interface Props {
  store: UrlStore;
}

export default function TikTokPanel({ store }: Props) {
  const imageCategory = store.getCategory(CATEGORY.IMAGES);
  const videoCategory = store.getCategory(CATEGORY.VIDEOS);
  const images = useUrlStore(store, imageCategory);
  const videos = useUrlStore(store, videoCategory);
  const [mode, setMode] = useState(tiktokConfig.mode);
  const [format, setFormat] = useState<Format>("entries");

  const handleModeChange = (e: Event) => {
    const next = (e.target as HTMLSelectElement).value as typeof tiktokConfig.mode;
    tiktokConfig.mode = next;
    setMode(next);
  };

  const active = mode === "images_only" ? images : videos;

  const handleExport = () => {
    const isImages = mode === "images_only";
    const category = isImages ? imageCategory : videoCategory;
    const base = isImages ? "tiktok-images" : "tiktok-videos";
    if (format === "bash") category.downloadBash(`${base}.sh`);
    else if (format === "node") category.downloadBashNode(`${base}.sh`);
    else category.download(`${base}.json`);
  };

  return (
    <Section icon={<SiTiktok className="text-brand-tiktok" size={16} />} title="TikTok">
      <Row
        label="Liked posts"
        badge={active.count}
        action={
          <Button onClick={handleExport} disabled={active.count === 0}>
            Export
          </Button>
        }
      >
        <Option label="Intercept mode" htmlFor="fd-tiktok-mode">
          <Select
            id="fd-tiktok-mode"
            value={mode}
            onChange={handleModeChange}
          >
            <option value="images_only">Images only</option>
            <option value="videos_only">Videos only</option>
          </Select>
        </Option>
        <Option label="Export As" htmlFor="fd-tiktok-format">
          <Select
            id="fd-tiktok-format"
            value={format}
            onChange={(e) => setFormat(e.currentTarget.value as Format)}
          >
            <option value="entries">Entries JSON</option>
            <option value="bash">Bash cURL</option>
            <option value="node">Bash Node.js</option>
          </Select>
        </Option>
      </Row>
    </Section>
  );
}
