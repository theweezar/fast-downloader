import { useState } from "react";
import type { UrlStore } from "../lib/url-store";
import { CATEGORY } from "../lib/url-store";
import { useUrlStore } from "../hooks/useUrlStore";
import { tiktokConfig } from "../lib/interceptors/tiktok";
import { SiTiktok } from "react-icons/si";
import { Section, Row, Option, Button, Select } from "./ui";

interface Props {
  store: UrlStore;
}

export default function TikTokPanel({ store }: Props) {
  const imageCategory = store.getCategory(CATEGORY.IMAGES);
  const videoCategory = store.getCategory(CATEGORY.VIDEOS);
  const images = useUrlStore(store, imageCategory);
  const videos = useUrlStore(store, videoCategory);
  const [mode, setMode] = useState(tiktokConfig.mode);

  const handleModeChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const next = e.target.value as typeof tiktokConfig.mode;
    tiktokConfig.mode = next;
    setMode(next);
  };

  const active = mode === "images_only" ? images : videos;

  return (
    <Section icon={<SiTiktok className="text-brand-tiktok" size={16} />} title="TikTok">
      <Row
        label={mode === "images_only" ? "Images" : "Videos"}
        badge={active.count}
        action={
          <Button
            onClick={() =>
              (mode === "images_only" ? imageCategory : videoCategory).download(
                mode === "images_only"
                  ? "tiktok-images.json"
                  : "tiktok-videos.json"
              )
            }
            disabled={active.count === 0}
          >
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
      </Row>
    </Section>
  );
}
