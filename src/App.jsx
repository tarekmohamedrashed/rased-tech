import './App.scss';
import "bootstrap/dist/css/bootstrap.min.css";
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import Layout from './shared/Layout'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Products from './pages/Products'
import Career from './pages/Career'
import Contact from './pages/Contact'
import Notfound from './pages/Notfound'
import {
  // FaChevronUp, 
  FaWhatsapp } from "react-icons/fa";
import SmartHome from './pages/Services/Smart-home';
import Network from './pages/Services/Networking';
import Charge from './pages/Services/Charge-station';
import Vacuum from './pages/Services/Central-vacuum';

function App() {
  
  // const scrollToUp = () => {
  //   window.scrollTo(0,0)
  // }

  let routers = createBrowserRouter([
    { path: '/' , element: <Layout /> , children: [

      { index: true , element: <Home /> },
      { path: 'home' , element: <Home /> },
      { path: 'about' , element: <About /> },
      { path: 'services' , element: <Services /> },
      { path: 'smart-home' , element: <SmartHome /> },
      { path: 'central-vacuum' , element: <Vacuum /> },
      { path: 'networking' , element: <Network /> },
      { path: 'charge-station' , element: <Charge /> },
      { path: 'products' , element: <Products /> },
      { path: 'career' , element: <Career /> },
      { path: 'contact' , element: <Contact /> },
      { path: '*' , element: <Notfound /> }
    ]}
  ])

return (
  <>
    {/* <a id="topBtn" className="start-0" onClick={scrollToUp}>
      <FaChevronUp />
    </a> */}
    <a id="whatsAppBtn" href="https://wa.me/+966555637032" target='_blank' rel="noopener noreferrer" className="end-0">
      <FaWhatsapp />
    </a>
    <RouterProvider router={routers} />
  </>
)
}

export default App
