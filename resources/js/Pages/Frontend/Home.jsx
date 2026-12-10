import Nav from "./Layout/Nav"
import Footer from "./Layout/Footer"
import HeroSlider from "../HeroSlider"
export default function HomePage(){
    return(
        <>
        <Nav/>
        <HeroSlider/>
        <h1>This is Home Page</h1>
        <Footer/>
        </>
    )
}