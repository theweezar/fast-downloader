import type { UrlStore } from "../lib/url-store";
import { CATEGORY } from "../lib/url-store";
import { useUrlStore } from "../hooks/useUrlStore";
import { SiInstagram } from "react-icons/si";
import { Section, Row, Button } from "./ui";

interface Props {
  store: UrlStore;
}

export default function InstagramPanel({ store }: Props) {
  const imageCategory = store.getCategory(CATEGORY.IMAGES);
  const postCategory = store.getCategory(CATEGORY.POSTS);
  const images = useUrlStore(store, imageCategory);
  const posts = useUrlStore(store, postCategory);

  return (
    <Section
      icon={<SiInstagram className="text-brand-instagram" size={16} />}
      title="Instagram"
    >
      <Row
        label="Saved / profile images"
        badge={images.count}
        action={
          <Button
            onClick={() => imageCategory.download("instagram-profile.json")}
            disabled={images.count === 0}
          >
            Export
          </Button>
        }
      />

      <Row
        label="Liked post URLs"
        badge={posts.count}
        action={
          <Button
            onClick={() => postCategory.download("instagram-liked-posts.json")}
            disabled={posts.count === 0}
          >
            Export
          </Button>
        }
      />
    </Section>
  );
}
