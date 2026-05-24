import './App.css'
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import ProductList from './components/layout/products/ProductList';

const App = () => {
  return (
    <>
      <Header />
      <ProductList />
      <Footer />
    </>
  )
}
export default App