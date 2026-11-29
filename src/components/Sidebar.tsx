import {Box, Button, type ButtonProps, Divider, Drawer, Toolbar} from "@mui/material";
import {useState} from "react";
import {
	AddCircleOutlineRounded, BookmarkBorder,
	History,
	Home, HubOutlined,
	LiveTv,
	LocalMovies, Login, Logout,
	Menu, PeopleOutlined,
	PlayCircleOutlined, PreviewOutlined,
	Public, Settings, StarBorder
} from "@mui/icons-material";
import {useNavigate} from "react-router";


const MenuButtonProps : ButtonProps = {
	sx: {
		width: "100%",
		justifyContent: "flex-start",
		px: "27px",
		py: "7px",
		whiteSpace: "nowrap",
		fontSize: "20px",
		"& .MuiButton-startIcon .MuiSvgIcon-root": {
			fontSize: "32px",
		}
	}
}


export function Sidebar() {
	//const [open, setOpen] = useState(true);
	const [small, setSmall] = useState(false);
	const auth = false
	
	
	const navigate = useNavigate();
	
	return (
		<Drawer variant={"permanent"}
		        sx={{
					"--sidebar-width": small ? "80px" : "210px",
			        width: "var(--sidebar-width)",
			        transition: "--sidebar-width 0.8s ease, width 0.8s ease",
			        height: "100vh",
			        "& .MuiDrawer-paper": {
						width: "var(--sidebar-width)",
				        transition: "width 0.8s ease",
				        borderRight: "3px solid #30313a",
			        }
		        }}>
			<Toolbar disableGutters>
				<Button startIcon={<Menu />} {...MenuButtonProps}
				        onClick={() => setSmall(!small)}
				>
					{!small && "Nebflix"}
				</Button>
			</Toolbar>
			
			<Divider variant={"fullWidth"}/>
			
			{
				[
					[
						{text: "Home", icon: <Home/>, path: "/"},
						{text: "Discover", icon: <Public/>, path: "/discover"},
						{text: "Movies", icon: <LocalMovies/>, path: "/movies"},
						{text: "TV Shows", icon: <LiveTv/>, path: "/series"},
					],
					[
						{text: "Recent", icon: <History/>, path: "/recent"},
						{text: "Continue", icon: <PlayCircleOutlined/>, path: "/continue"},
						{text: "Start New", icon: <AddCircleOutlineRounded/>, path: "new"},
					],
					[
						{text: "Favorites", icon: <StarBorder/>, path: "/favorites"},
						{text: "Watch List", icon: <BookmarkBorder/>, path: "/lists"},
					],
					[
						{text: "Friends", icon: <PeopleOutlined/>, path: "/friends"},
						{text: "Mix", icon: <HubOutlined/>, path: "/mix"},
						{text: "Seek", icon: <PreviewOutlined/>, path: "/seek"},
					
					]
				].map((category) => (
					<>
						{category.map((item) => (
							<Button startIcon={item.icon} {...MenuButtonProps}
							        onClick={() => navigate(item.path)}>
								{!small && item.text}
							</Button>
						))}
						<Divider variant={"middle"}/>
					</>
				))
			}
			<Box sx={{flexGrow: 1}}/>
			
			<Divider variant={"middle"}/>
			
			<Button startIcon={<Settings/>} {...MenuButtonProps}
			        onClick={() => navigate("/settings")}
			>
				{!small && "Settings"}
			</Button>
			
			{auth ? (
				<Button startIcon={<Logout/>} variant={"outlined"} {...MenuButtonProps}
				        onClick={() => navigate("/logout")}>
					{!small && "Logout"}
				
				</Button>
			) : (
				<Button startIcon={<Login/>} variant={"outlined"} {...MenuButtonProps}
				        onClick={() => navigate("/login")}>
					{!small && "Login"}
				</Button>
			)}
		</Drawer>
	);
}