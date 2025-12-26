export type NavLink = {
	label: string;
	href: string;
	className?: string;
	ariaLabel?: string;
};

export type FooterLink = {
	label: string;
	href: string;
	ariaLabel?: string;
};

export type CtaLink = {
	label: string;
	href: string;
};

export type FeatureItem = {
	title: string;
	description: string;
	badge?: string;
};

export type PanelItem = {
	title: string;
	description: string;
};
