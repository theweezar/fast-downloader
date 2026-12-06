import { useState } from "preact/hooks";
import type { UrlStore } from "../lib/url-store";
import {
  CATEGORY,
  downloadEntries,
  downloadBashScript,
  downloadBashNodeScript,
} from "../lib/url-store";
import { useUrlStore } from "../hooks/useUrlStore";
import {
  isReelPage,
  isStoriesPage,
  normalizeFacebookSource,
  extractFacebookVideoUrls,
  extractFacebookStoryThumbnailUrls,
} from "../lib/facebook-helpers";
import { mkEntry } from "../lib/interceptors/facebook";
import type { GlobalState } from "../lib/global-state";
import type { FacebookState } from "../types";
import { useGlobalState } from "../hooks/useGlobalState";
import { SiFacebook } from "react-icons/si";
import { Section, Row, Option, Button, Select } from "./ui";

type Format = "entries" | "bash" | "node";
type Resource = "both" | "image" | "video";

interface Props {
  store: UrlStore;
  globalState: GlobalState<FacebookState>;
}

export default function FacebookPanel({ store, globalState }: Props) {
  const images = store.getCategory(CATEGORY.IMAGES);
  const { count } = useUrlStore(store, images);
  const { snapshot } = useGlobalState(globalState);
  const [imagesFormat, setImagesFormat] = useState<Format>("entries");
  const [resourceFormat, setResourceFormat] = useState<Format>("entries");
  const [resource, setResource] = useState<Resource>("both");
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);
  const showDownloadResource = isReelPage() || isStoriesPage();
  const enableDownloadButton = !!(isReelPage() || (isStoriesPage() && snapshot.facebookStoryUrl));
  const downloadButtonTitle = enableDownloadButton
    ? `Start to download ${isStoriesPage() ? snapshot.facebookStoryUrl : location.href}`
    : 'Disabled';

  const handleDownloadImages = () => {
    const name =
      location.pathname.split("/").filter(Boolean).shift() || "facebook";
    if (imagesFormat === "bash") images.downloadBash(`${name}.sh`);
    else if (imagesFormat === "node") images.downloadBashNode(`${name}.sh`);
    else images.download(`${name}.json`);
  };

  const handleDownloadResource = async () => {
    const url = (isStoriesPage() ? snapshot.facebookStoryUrl : location.href) as string;
    const bucketId = snapshot.facebookStoryBucketId || "unknown";
    setDownloadStatus("Loading...");
    try {
      const response = await fetch(url, {
        headers: {
          accept:
            "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
          "cache-control": "max-age=0",
        },
        credentials: "include",
      });
      const html = await response.text();
      const normalized = normalizeFacebookSource(html);
      const videoUrls =
        resource === "image" ? [] : extractFacebookVideoUrls(normalized);
      const storyUrls =
        resource === "video" ? [] : extractFacebookStoryThumbnailUrls(html);
      const all = [...videoUrls, ...storyUrls];

      console.log("Video:", videoUrls.length);
      console.log("Story thumbnail:", storyUrls.length);

      if (all.length > 0) {
        const entries: Record<string, string> = Object.assign(
          {},
          ...all
            .map((u) => mkEntry(u, bucketId))
            .filter((e): e is Record<string, string> => e !== null)
        );
        const base = `facebook-reel-${bucketId}`;
        if (resourceFormat === "bash") downloadBashScript(entries, `${base}.sh`);
        else if (resourceFormat === "node")
          downloadBashNodeScript(entries, `${base}.sh`);
        else downloadEntries(entries, `${base}.json`);
        setDownloadStatus("Done!");
      } else {
        setDownloadStatus("Not found");
      }
    } catch {
      setDownloadStatus("Error");
    }
    setTimeout(() => setDownloadStatus(null), 2000);
  };

  return (
    <Section
      icon={<SiFacebook className="text-brand-facebook" size={16} />}
      title="Facebook"
    >
      <Row
        label="Profile Images"
        badge={count}
        action={
          <Button onClick={handleDownloadImages} disabled={count === 0}>
            Export
          </Button>
        }
      >
        <Option label="Export As" htmlFor="fd-fb-images-format">
          <Select
            id="fd-fb-images-format"
            value={imagesFormat}
            onChange={(e) => setImagesFormat(e.currentTarget.value as Format)}
          >
            <option value="entries">Entries JSON</option>
            <option value="bash">Bash cURL</option>
            <option value="node">Bash Node.js</option>
          </Select>
        </Option>
      </Row>

      {showDownloadResource && (
        <Row
          label="Reel / story"
          action={
            <Button
              onClick={handleDownloadResource}
              disabled={!enableDownloadButton}
              title={downloadButtonTitle}
            >
              {downloadStatus || "Download"}
            </Button>
          }
        >
          <Option label="Export As" htmlFor="fd-fb-resource-format">
            <Select
              id="fd-fb-resource-format"
              value={resourceFormat}
              onChange={(e) => setResourceFormat(e.currentTarget.value as Format)}
            >
              <option value="entries">Entries JSON</option>
              <option value="bash">Bash cURL</option>
              <option value="node">Bash Node.js</option>
            </Select>
          </Option>
          <Option label="Resource" htmlFor="fd-fb-resource">
            <Select
              id="fd-fb-resource"
              value={resource}
              onChange={(e) => setResource(e.currentTarget.value as Resource)}
            >
              <option value="both">Both</option>
              <option value="image">Image</option>
              <option value="video">Video</option>
            </Select>
          </Option>
        </Row>
      )}
    </Section>
  );
}
