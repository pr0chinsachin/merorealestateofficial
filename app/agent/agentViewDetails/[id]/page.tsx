import { notFound } from "next/navigation";
import { cache } from "react";
import { agentPath, apiList, pageMetadata, plainDescription } from "@/app/seo";
import mediaUrl from "@/app/urlConfig/mediaUrl";
import Profile, { type AgentData } from "./profile-view";

type Props = { params: { id: string } };

const getAgent = cache(async (id: string) => {
  const agents = await apiList<AgentData>("Agent/AgentsList");
  const agent = agents.find((item) => item.id === id && item.status && !item.deleted);
  if (!agent?.agentName?.trim()) notFound();
  return agent;
});

export async function generateMetadata({ params }: Props) {
  const agent = await getAgent(params.id);
  const title = [agent.agentName, agent.designation].filter(Boolean).join(" – ");
  const description = plainDescription(agent.description) ||
    `Meet ${agent.agentName}, part of the Mero Real Estate team in South Australia.`;
  return pageMetadata(agentPath(agent.id), title, description, mediaUrl(agent.agentImgPath));
}

export default async function AgentPage({ params }: Props) {
  const agent = await getAgent(params.id);
  return <Profile key={agent.id} agent={agent} />;
}
