import SERVER_URL from "../urlConfig/serverUrl";

export default function agentPhotoUrl(path?: string | null): string | null {
  const source = path?.trim().replace(/^~/, "").replace(/\\/g, "/");
  if (!source) return null;

  try {
    const base = new URL(SERVER_URL);
    const url = new URL(source, base);
    if (url.origin !== base.origin) return null;
    url.pathname = url.pathname.replace(/^\/agentprofileimages\//i, "/AgentProfileImages/");
    return url.href;
  } catch {
    return null;
  }
}
