import ImageWithFallback from '@/app/(components)/(elements)/ImageWithFallback';
import { parseHtml } from '@/core/utils/helper';
import { CrewsType } from '@/modules/crew/crewType';

export interface CrewTeamSectionConfig {
  team: string;
  title: string;
}

interface CrewTeamSectionsProps {
  members: CrewsType[];
  sections: CrewTeamSectionConfig[];
}

export default function CrewTeamSections({
  members,
  sections,
}: CrewTeamSectionsProps) {
  const membersByTeam = new Map<string, CrewsType[]>();

  members.forEach((member) => {
    const teamMembers = membersByTeam.get(member.team) ?? [];
    teamMembers.push(member);
    membersByTeam.set(member.team, teamMembers);
  });

  const visibleSections = sections.filter(
    (section) => (membersByTeam.get(section.team)?.length ?? 0) > 0,
  );

  return (
    <>
      {visibleSections.map((section, index) => (
        <section
          className={`three_info_section${index % 2 === 1 ? ' bg-dark' : ''}`}
          key={section.team}
        >
          <div className="crew_info_wrapper">
            <div className="h2_wrapper">
              <h2 className="[word-spacing:8px]">{section.title}</h2>
            </div>

            <div className="card_container">
              {(membersByTeam.get(section.team) ?? []).map((member) => (
                <div className="crew_card" key={member.id}>
                  <div className="image_overlay_wrapper relative">
                    <ImageWithFallback
                      width={100}
                      height={100}
                      quality={75}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      src={member.image as string}
                      alt={member.fname ?? 'Crew Image'}
                    />
                    <div className="overlay" />
                    <div className="overlay_container">
                      <h2 className="overlay_name">
                        {member.fname} {member.lname}
                      </h2>
                      <div className="position">
                        {parseHtml(member.description ?? '')}
                      </div>
                    </div>
                  </div>
                  <div className="person_info">
                    <h2 className="name">
                      {member.fname} {member.lname}
                    </h2>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}