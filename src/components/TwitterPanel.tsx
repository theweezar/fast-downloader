import { useState } from "preact/hooks";
import type { UrlStore } from "../lib/url-store";
import { CATEGORY } from "../lib/url-store";
import { useUrlStore } from "../hooks/useUrlStore";
import { twitterConfig } from "../lib/interceptors/twitter";
import { SiX } from "react-icons/si";
import { Section, Row, Option, Button, Select } from "./ui";

type Format = "entries" | "bash" | "node";

interface Props {
  store: UrlStore;
}

export default function TwitterPanel({ store }: Props) {
  const imageCategory = store.getCategory(CATEGORY.IMAGES);
  const { count } = useUrlStore(store, imageCategory);
  const [mode, setMode] = useState(twitterConfig.mode);
  const [format, setFormat] = useState<Format>("entries");

  const handleModeChange = (e: Event) => {
    const next = (e.target as HTMLSelectElement).value as typeof twitterConfig.mode;
    twitterConfig.mode = next;
    setMode(next);
  };

  const handleExport = () => {
    if (format === "bash") imageCategory.downloadBash("twitter-download.sh");
    else if (format === "node")
      imageCategory.downloadBashNode("twitter-download.sh");
    else imageCategory.download("twitter.json");
  };

  return (
    <Section icon={<SiX className="text-brand-x" size={16} />} title="X / Twitter">
      <Row
        label="Download entries"
        badge={count}
        action={
          <Button onClick={handleExport} disabled={count === 0}>
            Export
          </Button>
        }
      >
        <Option label="Download mode" htmlFor="fd-twitter-mode">
          <Select
            id="fd-twitter-mode"
            value={mode}
            onChange={handleModeChange}
          >
            <option value="both">Both</option>
            <option value="legacy">Legacy</option>
            <option value="quoted">Quoted</option>
          </Select>
        </Option>
        <Option label="Export As" htmlFor="fd-twitter-format">
          <Select
            id="fd-twitter-format"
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
