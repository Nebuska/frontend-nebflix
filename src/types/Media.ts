export type Media = {
	id: string;
	name: string;
	description: string;
	type: MediaType;
	genres: string[];
	year: string; // "YYYY" or "YYYY-YYYY"
	poster: string; //url
	background: string; //url
	logo: string; //url
}

export type MediaType = "movie" | "series" | "other";