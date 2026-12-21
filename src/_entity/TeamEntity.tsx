export interface TeamInterface {
    id: number;
    initials: string;
    name: string;
    title: string;
    role: string;
    bio: React.ReactNode;
    image: string;
}


export const TeamEntity: TeamInterface = {
    id: 1,
    initials: "",
    name: "",
    title: '',
    role: '',
    bio: <></>,
    image: '',
}