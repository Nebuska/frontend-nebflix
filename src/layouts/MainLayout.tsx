import {Outlet} from "react-router";
import {Grid} from "@mui/material";
import {Sidebar} from "../components/Sidebar.tsx";

export function MainLayout() {
	return (
		<Grid className="layout" sx={{alignItems: "stretch"}} container>
			<Sidebar/>
			<Grid size={"grow"} className="page-content">
				<Outlet/>
			</Grid>
		</Grid>
	);
}