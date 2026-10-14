import Link from "next/link";
import Image from "next/image";

const serviceTypeIcons = {
  Audience: "audience-3d.png",
  Engagement: "engagement-3d.png",
  "Views & plays": "views-plays-3d.png",
};

export default function PlatformServiceCard({
  service,
  platformName,
  platformKey,
}) {
  return (
    <article className="platform-service-card" role="listitem">
      <div className="platform-service-card-top">
        <span className="platform-service-category">{service.type}</span>
        <Image
          className="platform-service-type-icon"
          src={`/assets/subservice-icons/${serviceTypeIcons[service.type]}`}
          width={56}
          height={56}
          alt=""
          aria-hidden="true"
          quality={90}
          loading="eager"
        />
      </div>
      <h3 className="platform-service-name">{service.name}</h3>
      <p className="platform-service-description">{service.description}</p>
      <div className="platform-service-rate">
        <div className="platform-service-rate-copy">Example rate</div>
        <div className="platform-service-rate-value-wrap">
          <strong className="platform-service-rate-value">
            ${service.rate.toFixed(2)}
          </strong>
          <span className="platform-service-rate-unit">per 1,000</span>
        </div>
      </div>
      <Link
        className="platform-service-link"
        href={`/services/catalog/?platform=${encodeURIComponent(platformKey)}`}
        aria-label={`Browse the ${platformName} service catalog`}
      >
        <span>Browse catalog</span>
        <span className="platform-service-link-arrow">↗</span>
      </Link>
    </article>
  );
}
