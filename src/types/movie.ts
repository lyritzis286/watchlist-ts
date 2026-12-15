export interface Movie {
    id: number;
    title: string;
    year: number;
    genre: string;
    watched: boolean;
}
export type Filter = "all" | "watched" | "toWatch";