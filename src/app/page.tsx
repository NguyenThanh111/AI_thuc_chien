import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { TeamMembersSection } from "@/components/TeamMembersSection";
import { defaultMemberService } from "@/server/member-service";

export default async function HomePage() {
  const team = await defaultMemberService.getTeamOverview();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar team={team} />
      <main className="flex-1">
        <HeroSection team={team} />
        <TeamMembersSection />
      </main>
      <FooterSection team={team} />
    </div>
  );
}
