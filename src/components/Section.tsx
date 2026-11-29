import {Box, type BoxProps, Paper, type PaperProps, Typography} from "@mui/material";

type SectionProps = {
	title?: string,
	paperProps?: PaperProps
} & BoxProps;

export function Section({
	                        children,
	                        title,
	                        paperProps,
	                        sx,
	                        ...props
                        }: SectionProps) {
	return (
		<Box {...props}
		     sx={[{
				 m: {
				     xs: 2,
				     sm: 4,
				     md: 8,
				     lg: 12,
			     },
		     }, ...(Array.isArray(sx) ? sx : [sx])
		]}>
			<Typography variant={"h4"}>
				{title}
			</Typography>
			<Paper {...paperProps}
			       sx={[
					   {
						  py: 2,
						   px: 4,
					   },
				       ...(Array.isArray(paperProps?.sx) ? paperProps.sx : [paperProps?.sx])
			       ]}>
				{children}
			</Paper>
		</Box>
	);
}