import {useQuery} from "@tanstack/react-query";
import {MediaApi} from "../api/media.api.ts";


export const useMovies = () =>
	useQuery({
		queryKey: ['movies'],
		queryFn: MediaApi.getMovies,
		staleTime: 5 * 60 * 1000, // 5 minutes
		refetchOnWindowFocus: false, // optional
	})