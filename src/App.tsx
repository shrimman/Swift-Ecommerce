import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from "./layout/Publiclayout";
import Home from "./Pages/Home";
import AddProduct from "./Pages/AddProduct";
import EditProduct from './Pages/EditProduct';

function App() {
  return (
    <Router>
      <Routes>

        <Route path="/" element={
          <Layout>
            <Home />
          </Layout>
        } />

        <Route path="/addproduct" element={
          <Layout>
            <AddProduct />
          </Layout>
        } />

        <Route path="/editproduct" element={
          <Layout>
            <EditProduct />
          </Layout>
        } />

      </Routes>
    </Router >
  )
}

export default App