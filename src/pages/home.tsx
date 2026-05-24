import { Products } from "../sections/bestsellers"
import { Hero } from "../sections/hero"
import { Stories } from "../sections/stories"


export const Home = () => {
    return (
        <main>
        <Hero />
        <Stories />
        <Products />
        </main>
    );
};