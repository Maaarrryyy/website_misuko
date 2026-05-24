import type { ReactNode } from "react"
import { Navbar } from "./navbar/nav"
import { Footer } from "./footer/footer"


interface MainLayoutProps {
    children: ReactNode
}

export const MainLayout = ({ children}: MainLayoutProps) => {
    return(
        <>
        <Navbar />
        {children}
        <Footer />
        </>
    )
}