import { BrowserRouter, Routes, Route, Link, Outlet, NavLink, useParams } from 'react-router-dom';
import './App.css'

const navLinkStyles = ({ isActive }) => ({
  color: isActive ? '#007bff' : '#333',
  textDecoration: isActive ? 'none' : 'underline', // 수정: 소문자 't' 사용
  fontWeight: isActive ? 'bold' : 'normal',
  padding: '5px 10px'
})

function Home() {
  return <h1>Home Page</h1>
}
function About() {
  return <h1>About Page</h1>
}
function Contact() {
  return <h1>Contact Page</h1>
}

function Products() {
  return (
    <div>
      <h1>Products Page</h1>
      <nav style={{ marginBottom: '20px' }}>
        <Link to="/products/car">Cars</Link> | {"  "}
        <Link to="/products/bike">Bikes</Link>
      </nav>
      <Outlet></Outlet>
    </div>
  )
}

function CarProducts() {
  return (
    <div>
      <h2>Cars</h2>
      <ul>
        <li>Audi</li>
        <li>BMW</li>
        <li>Volvo</li>
      </ul>
    </div>
  )
}

function BikeProducts() {
  return (
    <div>
      <h2>Bikes</h2>
      <ul>
        <li>Yamaha</li>
        <li>Suzuki</li>
        <li>Honda</li>
      </ul>
    </div>
  )
}

function Info() {
  const { firstname } = useParams() // 수정: ':firstname'과 일치하도록 변경
  return (
    <div>
      <h1>Hello, {firstname}</h1>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <nav>
        <NavLink to='/' style={navLinkStyles}>Home |{" "}</NavLink>
        <NavLink to='/about' style={navLinkStyles}>About |{" "}</NavLink>
        <NavLink to='/contact' style={navLinkStyles}>Contact|{" "}</NavLink>
        <NavLink to='/products' style={navLinkStyles}>Products |{" "}</NavLink>

        <Link to="/customer/Emil">Emil |{" "}</Link>
        <Link to="/customer/Tobias">Tobias |{" "}</Link>
        <Link to="/customer/Linus">Linus</Link>
      </nav>
      <Routes>
        <Route path='/' element={<Home />}></Route>
        <Route path='/about' element={<About />}></Route>
        <Route path='/contact' element={<Contact />}></Route>
        <Route path='/products' element={<Products />}>
          <Route path='car' element={<CarProducts />}></Route>
          <Route path='bike' element={<BikeProducts />}></Route>
        </Route>
        <Route path='/customer/:firstname' element={<Info />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App