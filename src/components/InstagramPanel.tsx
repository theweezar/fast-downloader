import { useState } from "preact/hooks";
import type { UrlStore } from "../lib/url-store";
import { CATEGORY } from "../lib/url-store";
import { useUrlStore } from "../hooks/useUrlStore";
import { SiInstagram } from "react-icons/si";
import { Section, Row, Option, Button, Select } from "./ui";

type Format = "entries" | "bash" | "node";

interface Props {
  store: UrlStore;
}

/** `/velvetsinx._/` -> `velvetsinx` (special characters removed). */
function profileNickName(): string {
  const first = location.pathname.split("/").filter(Boolean)[0] || "";
  return first.replace(/[^a-zA-Z0-9]/g, "") || "unknown";
}

/** Local time as `YYYYMMDD-HHmmss`, safe for file names. */
function currentTime(): string {
  const d = new Date();
  const p = (n: number) => String(n).padStart(2, "0");
  return (
    `${d.getFullYear()}${p(d.getMonth() + 1)}${p(d.getDate())}` +
    `-${p(d.getHours())}${p(d.getMinutes())}${p(d.getSeconds())}`
  );
}

function FormatOption({
  id,
  value,
  onChange,
}: {
  id: string;
  value: Format;
  onChange: (next: Format) => void;
}) {
  return (
    <Option label="Export As" htmlFor={id}>
      <Select
        id={id}
        value={value}
        onChange={(e) => onChange(e.currentTarget.value as Format)}
      >
        <option value="entries">Entries JSON</option>
        <option value="bash">Bash cURL</option>
        <option value="node">Bash Node.js</option>
      </Select>
    </Option>
  );
}

export default function InstagramPanel({ store }: Props) {
  const imageCategory = store.getCategory(CATEGORY.IMAGES);
  const postCategory = store.getCategory(CATEGORY.POSTS);
  const images = useUrlStore(store, imageCategory);
  const posts = useUrlStore(store, postCategory);
  const [imagesFormat, setImagesFormat] = useState<Format>("entries");
  const [postsFormat, setPostsFormat] = useState<Format>("entries");

  const handleExportImages = () => {
    const base = `instagram-profile-${profileNickName()}`;
    if (imagesFormat === "bash") imageCategory.downloadBash(`${base}.sh`);
    else if (imagesFormat === "node")
      imageCategory.downloadBashNode(`${base}.sh`);
    else imageCategory.download(`${base}.json`);
  };

  const handleExportPosts = () => {
    const base = `instagram-liked-posts-${currentTime()}`;
    if (postsFormat === "bash") postCategory.downloadBash(`${base}.sh`);
    else if (postsFormat === "node")
      // Post links are HTML pages, not images.
      postCategory.downloadBashNode(`${base}.sh`, "html");
    else postCategory.download(`${base}.json`);
  };

  return (
    <Section
      icon={<SiInstagram className="text-brand-instagram" size={16} />}
      title="Instagram"
    >
      <Row
        label="Saved / profile images"
        badge={images.count}
        action={
          <Button onClick={handleExportImages} disabled={images.count === 0}>
            Export
          </Button>
        }
      >
        <FormatOption
          id="fd-ig-images-format"
          value={imagesFormat}
          onChange={setImagesFormat}
        />
      </Row>

      <Row
        label="Liked post URLs"
        badge={posts.count}
        action={
          <Button onClick={handleExportPosts} disabled={posts.count === 0}>
            Export
          </Button>
        }
      >
        <FormatOption
          id="fd-ig-posts-format"
          value={postsFormat}
          onChange={setPostsFormat}
        />
      </Row>
    </Section>
  );
}
