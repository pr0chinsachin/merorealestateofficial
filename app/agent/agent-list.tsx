"use client";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import BASE_URL from "../urlConfig/urlConfig";
import mediaUrl from "../urlConfig/mediaUrl";
import Link from "next/link";
import { Spinner } from "flowbite-react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import logo from "../../public/logo.png";
import { ArrowRightIcon } from "@heroicons/react/24/outline";
import useCarouselFocus from "../use-carousel-focus";
import styles from "./team.module.css";

export interface AgentDetails {
  id: string;
  agentName: string;
  designation: string;
  agentImgPath: string | null;
}

const Agent = ({ initialAgents }: { initialAgents?: AgentDetails[] } = {}) => {
  const carouselRef = useCarouselFocus();
  const [agentDetails, setAgentDetails] = useState<AgentDetails[]>(() => initialAgents?.map((agent) => ({ ...agent, agentImgPath: mediaUrl(agent.agentImgPath) })) ?? []);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(!initialAgents);
  useEffect(() => {
    if (!initialAgents) fetchData();
  }, [initialAgents]);

  const fetchData = async () => {
    try {
      const response = await fetch(`${BASE_URL}/Agent/AgentsList`);
      if (response.ok) {
        const data: (AgentDetails & { status: boolean; deleted: boolean })[] = await response.json();
        setAgentDetails(data.filter((agent) => agent.status && !agent.deleted).map((agent) => ({
          ...agent,
          agentImgPath: mediaUrl(agent.agentImgPath),
        })));
        setIsLoading(false);
        setError(null);
      } else {
        setError("Failed to fetch data");
      }
    } catch (error) {
      console.error("Error:", error);
      setError("Error: Unable to fetch Agent data from server");
    }
  };

  return (
    <div ref={carouselRef} className={styles.background}>
      <div className={styles.team}>
        <h2>Meet Our Team</h2>
        <p className={styles.subtitle}>Our real estate professionals</p>
        {error ? (
          <p role="status">{error}</p>
        ) : isLoading ? (
          <Spinner size="lg" aria-label="Loading agents" />
        ) : agentDetails.length === 0 ? (
          <p role="status">No agents are available right now.</p>
        ) : (
          <div className={styles.cards}>
            <Slider
              infinite={false}
              dots
              slidesToShow={Math.min(3, agentDetails.length)}
              responsive={[
                { breakpoint: 800, settings: { slidesToShow: Math.min(2, agentDetails.length) } },
                { breakpoint: 540, settings: { slidesToShow: 1 } },
              ]}
            >
              {agentDetails.map((agent) => (
                <div key={agent.id} className={styles.slide}>
                  <article className={styles.agent}>
                    <Link href={`/agent/agentViewDetails/${agent.id}`} className={styles.profile}>
                      <div className={styles.portrait}>
                        <Image
                          src={agent.agentImgPath ? agent.agentImgPath : logo}
                          className={agent.agentImgPath ? styles.photo : styles.placeholder}
                          alt=""
                          fill
                          sizes="(min-width: 800px) 33vw, (min-width: 540px) 50vw, 100vw"
                          unoptimized={Boolean(agent.agentImgPath)}
                        />
                      </div>
                      <div className={styles.namePanel}>
                        <h3>{agent.agentName}</h3>
                        <p>{agent.designation}</p>
                        <span className={styles.details}>View details <ArrowRightIcon aria-hidden="true" /></span>
                      </div>
                    </Link>
                  </article>
                </div>
              ))}
            </Slider>
          </div>
        )}
      </div>
    </div>
  );
};

export default Agent;
