import {useQuery} from "@tanstack/react-query";
import {MediaApi} from "../api/media.api.ts";


export const useSeries = () =>
	useQuery({
		queryKey: ['series'],
		queryFn: MediaApi.getSeries,
		staleTime: 5 * 60 * 1000, // 5 minutes
		refetchOnWindowFocus: false, // optional
	})
