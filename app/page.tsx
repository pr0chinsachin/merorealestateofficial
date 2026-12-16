import Dashboard from "./dashboard/page";
import "react-photo-view/dist/react-photo-view.css";
import { staticMetadata } from "./seo";

export const metadata = staticMetadata("/");

export const revalidate = 0;

export default function Home() {
  return (
    <>
      <Dashboard />
    </>
  );
}
