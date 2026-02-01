import { ReactNode } from "react";

import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import AnnouncementBar from "@/components/announcement-bar";

interface Props {
  children: ReactNode;
}

const MainLayout = ({ children }: Props) => (
  <div className="flex min-h-screen flex-col bg-white">
    <AnnouncementBar />
    <Navbar />
    <main className="flex-1">{children}</main>
    <Footer />
  </div>
);

export default MainLayout;
