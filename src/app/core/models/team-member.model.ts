export interface TeamMember {
  id: string;
  slug: string;
  name: string;
  role: string;
  bio: string;
  photo: string;
  credentials: string[];
  specialisations: string[];
  socials: TeamMemberSocial[];
}

export interface TeamMemberSocial {
  platform: string;
  url: string;
  label: string;
}
