import type { Metadata } from "next";
import TeamAbout from "@/components/team/TeamAbout";
import TeamFacility from "@/components/team/TeamFacility";
import TeamHero from "@/components/team/TeamHero";
import TeamTeam from "@/components/team/TeamTeam";
import { getTeamData } from "@/lib/cms";
import { cmsPageMetadata } from "@/lib/seo";

export const revalidate = 600;

export function generateMetadata(): Promise<Metadata> {
  return cmsPageMetadata("rolunk", "/rolunk");
}

export default async function OurTeamPage() {
  const team = await getTeamData();

  return (
    <div>
      <TeamHero content={team.hero?.content.rendered} />
      <TeamAbout content={team.about} />
      <TeamTeam
        sectionTitle={team.teamSection}
        doctorsTitle={team.doctorsSection}
        doctorsList={team.doctors}
        colleaguesTitle={team.colleaguesSection}
        colleagues={team.colleagues}
        media={team.media}
      />
      <TeamFacility />
    </div>
  );
}
