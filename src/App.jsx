import "./App.css"; 
import {
  BrowserRouter,
  Routes,
  Route
} from 'react-router';
import UserLayout from './layout/UserLayout.jsx';
import Home from './pages/user/Home.jsx';
import UmkmMarket from "./pages/user/UmkmMarket";


function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<UserLayout/>}>
          <Route 
          path="/"
          element={<Home />}
          />

          <Route 
          path="/umkmMarket"
          element={<UmkmMarket />}
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
