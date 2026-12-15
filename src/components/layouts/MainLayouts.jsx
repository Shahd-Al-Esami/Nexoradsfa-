import Navbar from './Navbar'
import Footer from './Footer'

const MainLayouts = ({children}) => {
  return <>
    <Navbar/>
    <main>
        {children}
    </main>
    <Footer/>
  </>
  
}

export default MainLayouts
