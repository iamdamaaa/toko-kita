import "./App.css";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router";
import UserLayout from "./layout/UserLayout.jsx";
import Home from "./pages/user/Home.jsx";
import UmkmMarket from "./pages/user/UmkmMarket";
import LoginUmkmMarket from "@/components/user/umkmmarket/LoginUmkmMarket.jsx";
import NotFound from "./pages/user/NotFound";
import SignIn from "./pages/user/SignIn";
import Register from "./pages/user/Register";
import Dashboard from "./pages/user/Dashborad";

// isi Feature
import MarketingAcquisitionGrowth from "./pages/user/feature/MarketingAcquisitionGrowth";
import SalesCRM from "./pages/user/feature/SalesCRM";
import OperationProductivity from "./pages/user/feature/OperationProductivity";
import FinanceAccounting from "./pages/user/feature/FinanceAccounting";
import HumanResourceInformationSystem from "./pages/user/feature/HumanResourceInformationSystem";
import BusinessIntelligeceAI from "./pages/user/feature/BusinessIntelligenceAI";
import CusomAndEnterpriseService from "./pages/user/feature/CustomAndService";

// Komponen Penjaga (Guard): login sebelum masuk Dashboard
function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");
  const username = localStorage.getItem("username");
  const location = useLocation();
  if (!token) {
    return <Navigate to="/umkm-market/login" replace />
  }
  return children;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<UserLayout />}>
          <Route 
          path="/" 
          element={<Home />} 
          />

          <Route 
          path="/umkmMarket" 
          element={<UmkmMarket />} 
          />

          <Route
            path="/umkm-market/login"
            element={<LoginUmkmMarket redirectTo="/dashboard" />}
          />

          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          />

          <Route
            path="/feature/marketing-acquisition-growth"
            element={<MarketingAcquisitionGrowth />}
          />

          <Route path="/feature/sales-CRM" 
          element={<SalesCRM />} 
          />
          
          <Route
            path="/feature/operation-productivity"
            element={<OperationProductivity />}
          />

          <Route
            path="/feature/finance-accounting"
            element={<FinanceAccounting />}
          />

          <Route
            path="/feature/human-resource-information-system"
            element={<HumanResourceInformationSystem />}
          />

          <Route
            path="/feature/business-intelligence-ai"
            element={<BusinessIntelligeceAI />}
          />

          <Route
            path="/feature/custom-and-enterprise-service"
            element={<CusomAndEnterpriseService />}
          />

          <Route 
          path="/sign-in" 
          element={<SignIn />} 
          />

          <Route 
          path="/register" 
          element={<Register />} 
          />

          <Route 
          path="*" 
          element={<NotFound />} 
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;