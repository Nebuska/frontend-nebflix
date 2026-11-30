import type {Media} from "../types/Media.ts";
import {api} from "./Axios.ts";


export const MediaApi = {
	async getMovies(): Promise<Media[]> {
		const {data} = await api.get<Media[]>("/media/movies");
		return data;
	},
	async getSeries(): Promise<Media[]> {
		const {data} = await api.get<Media[]>("/media/series");
		return data;
	}
}