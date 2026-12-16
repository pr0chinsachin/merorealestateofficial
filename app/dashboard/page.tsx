import Image from "next/image";
import { ArrowRightIcon, CheckCircleIcon } from "@heroicons/react/24/outline";
import founder from "./founder-portrait.webp";
import CarouselImage, { type ImageData } from "./carouselImage/carouselImage";
import Agent, { type AgentDetails } from "../agent/agent-list";
import ServiceLists, { type ServiceData } from "../services/servicelists";
import Listings from "../product/listings";
import type { Listing } from "../product/propertyCard";
import { apiList } from "../seo";
import Search from "../search/search";
import styles from "./home.module.css";

export const revalidate = 0;

export default async function Dashboard() {
  const [listings, agents, services, slides] = await Promise.all([
    apiList<Listing>("Product/ProductList")
      .then((rows) => rows.filter((row) => row.status).map(({
        id, productName, price, thumbnailImgPath, roomCount, bathRoomCount, parkingCount, propertyStatusValue, status, updatedDate,
      }) => ({
        id, productName, price, thumbnailImgPath, roomCount, bathRoomCount, parkingCount, propertyStatusValue, status, updatedDate,
      })))
      .catch(() => undefined),
    apiList<AgentDetails & { status: boolean; deleted: boolean }>("Agent/AgentsList")
      .then((rows) => rows.filter((row) => row.status && !row.deleted)
        .map(({ id, agentName, designation, agentImgPath }) => ({ id, agentName, designation, agentImgPath })))
      .catch(() => undefined),
    apiList<ServiceData>("MenuCategory/CategoryList").then((rows) => rows.filter((row) => row.status)).catch(() => undefined),
    apiList<ImageData>("Caruosel/CaruoselList").catch(() => undefined),
  ]);

  const available = listings?.filter(({ propertyStatusValue }) => ["Buy", "Rent"].includes(propertyStatusValue));
  const completed = listings?.filter(({ propertyStatusValue }) => ["Sold", "Leased", "UnderManagement"].includes(propertyStatusValue));

  return (
    <div className={styles.home}>
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroInner}>
          <div className={styles.portrait}>
            <Image
              src={founder}
              alt="Pushpa Maharjan, Principal Director"
              fill
              unoptimized
              priority
              sizes="(min-width: 1024px) 28vw, 40vw"
            />
          </div>
          <div className={styles.intro}>
            <p className={styles.eyebrow}>Welcome to Mero Real Estate</p>
            <h1 id="home-title">Find your <em>dream house</em></h1>
            <p className={styles.tagline}>Buy, rent or invest with confidence.</p>
            <ul className={styles.benefits}>
              {["Professional service", "Transparent process", "Dedicated support"].map((benefit) => (
                <li key={benefit}><CheckCircleIcon aria-hidden="true" />{benefit}</li>
              ))}
            </ul>
            <a className={styles.cta} href="#available-properties">
              Explore properties <ArrowRightIcon aria-hidden="true" />
            </a>
          </div>
          <div className={styles.showcase}>
            <CarouselImage initialSlides={slides} />
          </div>
        </div>
      </section>

      <section className={styles.search} aria-label="Find a property">
        <Search />
      </section>

      <section aria-label="Our services">
        <ServiceLists initialServices={services} />
      </section>

      <section id="available-properties" className={styles.available} aria-label="Buy and rent">
        <Listings available initialListings={available} />
      </section>

      <section className={styles.completed} aria-label="Sold and leased">
        <Listings initialListings={completed} />
      </section>

      <section className={styles.team} aria-label="Meet our team">
        <Agent initialAgents={agents} />
      </section>
    </div>
  );
}
