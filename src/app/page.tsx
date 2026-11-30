import { FooterSection } from "@/components/FooterSection";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { defaultMemberService } from "@/server/member-service";

export default async function HomePage() {
  const team = await defaultMemberService.getTeamOverview();

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar team={team} />
      <main className="flex-1">
        <HeroSection team={team} />
        <section
          id="team"
          aria-labelledby="team-heading"
          className="scroll-mt-20 py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <h2
              id="team-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl"
            >
              Đội ngũ thành viên
            </h2>
            <p className="mt-2 text-slate-600">
              Danh sách thành viên sẽ được tải động từ Backend API ở bước tiếp
              theo (#4).
            </p>
          </div>
        </section>
      </main>
      <FooterSection team={team} />
    </div>
  );
}
