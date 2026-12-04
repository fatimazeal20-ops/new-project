import Navbar from "./components/Navbar";
import Categories from "./components/Categories";
import Banner from "./components/Banner";
import Products from "./components/Products";
import Footer from "./components/Footer";
import "./App.css";

function App(){
  return(
    <div>
      <Navbar/>
      <Categories/>
      <Banner/>
      <Products/>
      <Footer/>
    </div>
  )
}
export default App;