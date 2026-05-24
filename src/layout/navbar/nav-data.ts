export interface NavLinkProps {
    label: string;
    href: string;
    isExternal?: boolean;
}


export const NavConfig = {
    mainLinks: [
        { label: 'Our Story', href: '/about' },
        { label: 'Corporate', href: '/corporate' },
        { label: 'Private Label', href: '/private' },
    ] as NavLinkProps[],

    utilityLinks: [
        { label: 'Login', href: '/login' },
    ]  as NavLinkProps[],
};

