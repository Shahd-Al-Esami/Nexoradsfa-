import Navbar from './Navbar'
import Footer from './Footer'
import { Outlet } from "react-router-dom";
const MainLayouts = () => {
  return <>
   <div>
    <Navbar />
    <main>
      <Outlet /> {/* the router renders Home, About, etc. here */}
    </main>
    <Footer />
  </div>
  
  </>
  
}

export default MainLayouts
