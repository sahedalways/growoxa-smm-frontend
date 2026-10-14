import Image from "next/image";
import styles from "../app/about/about.module.css";

export default function AboutStoryVisual() {
  return (
    <figure className={styles.storyVisual} data-story-visual>
      <Image
        src="/assets/pulsegrow-about-story.png"
        width={1000}
        height={800}
        alt="An illustrated path connects simple tools and milestones to a phone, representing how an idea becomes a clearer experience."
        sizes="(max-width: 1023px) 100vw, 600px"
        className={styles.storyArtwork}
      />
    </figure>
  );
}
