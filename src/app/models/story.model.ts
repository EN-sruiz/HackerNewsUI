export interface StoryModel {
    by: string;
    descendants: number | null;
    id: number | null;
    kids: (number | null)[];
    score: number | null;
    time: number | null;
    title: string;
    type: string;
    url: string;
}