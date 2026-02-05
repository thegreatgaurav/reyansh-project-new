// app main code

import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import {
  Box,
  CssBaseline,
  ThemeProvider,
  createTheme,
  Typography,
} from "@mui/material";
import { AuthProvider } from "./context/AuthContext";
import { StepStatusProvider } from './context/StepStatusContext';

import Header from "./components/common/Header";
import Login from "./components/auth/Login";
import Dashboard from "./components/dashboard/Dashboard";
import ProfilePage from "./components/common/ProfilePage";
import SettingsPage from "./components/common/SettingsPage";
import HelpPage from "./components/common/HelpPage";
import SalesOrderIngestion from "./components/poIngestion/POIngestion";
import ClientManager from "./components/common/ClientManager";
import ProspectsClientManager from "./components/common/ProspectsClientManager";
import FlowManagement from "./components/flowManagement/FlowManagement";
import MyTasks from "./components/flowManagement/MyTasks";
import ComingSoon from "./components/common/ComingSoon";
import PrivateRoute from "./components/auth/PrivateRoute";
import StorageDebugger from "./components/dev/StorageDebugger";
import SheetInitializer from "./components/admin/SheetInitializer";
import SheetsTroubleshooting from "./components/admin/SheetsTroubleshooting";
import DispatchForm from "./components/dispatch/DispatchForm";
import DispatchManagement from "./components/dispatch/DispatchManagement";
import DispatchTest from "./components/dispatch/DispatchTest";
import ProductManagement from "./components/product/ProductManagement";
import Inventory from "./components/Inventory/Inventory";
import InventoryMainNavigation from "./components/Inventory/InventoryMainNavigation";
import StockSheetNavigation from "./components/Inventory/StockSheetNavigation";
import MaterialInwardNavigation from "./components/Inventory/MaterialInwardNavigation";
import MaterialIssueNavigation from "./components/Inventory/MaterialIssueNavigation";
import FinishedGoodsNavigation from "./components/Inventory/FinishedGoodsNavigation";
import FGMaterialInwardNavigation from "./components/Inventory/FGMaterialInwardNavigation";
import FGMaterialOutwardNavigation from "./components/Inventory/FGMaterialOutwardNavigation";
import FGToBilling from "./components/Inventory/FGToBilling";
import BillOfMaterialsNavigation from "./components/Inventory/BillOfMaterialsNavigation";
import KittingSheetNavigation from "./components/Inventory/KittingSheetNavigation";
import PurchaseFlow from "./components/purchaseFlow/PurchaseFlow";
import PurchaseFlowLayout from "./components/purchaseFlow/PurchaseFlowLayout";
import config from './config/config';
import RaiseIndent from './components/purchaseFlow/RaiseIndent';
// Sales Flow imports
import SalesFlow from "./components/salesFlow/SalesFlow";
import SalesFlowLayout from "./components/salesFlow/SalesFlowLayout";
// Client Orders import
import EnhancedClientOrderTakingSheet from "./components/clientOrders/EnhancedClientOrderTakingSheet";
import SalesFlowSubheader from "./components/salesFlow/SalesFlowSubheader";
import LogAndQualifyLeads from "./components/salesFlow/LogAndQualifyLeads";
import InitialCallAndRequirementGathering from "./components/salesFlow/InitialCallAndRequirementGathering";
import EvaluateHighValueProspects from './components/salesFlow/EvaluateHighValueProspects';
import CheckFeasibility from './components/salesFlow/CheckFeasibility';
import StandardsAndCompliance from './components/salesFlow/StandardsAndCompliance';
import SendQuotation from './components/salesFlow/SendQuotation';
import ApprovePaymentTerms from './components/salesFlow/ApprovePaymentTerms';
import SampleSubmission from './components/salesFlow/SampleSubmission';
import GetApprovalForSample from './components/salesFlow/GetApprovalForSample';
import ApproveStrategicDeals from './components/salesFlow/ApproveStrategicDeals';
import SalesFlowDetails from './components/salesFlow/SalesFlowDetails';
import ApproveIndent from './components/purchaseFlow/steps/ApproveIndent';
import VendorManagement from './components/purchaseFlow/steps/VendorManagement';
import FloatRFQ from './components/purchaseFlow/steps/FloatRFQ';
import FollowupQuotations from './components/purchaseFlow/steps/FollowupQuotations';
import ComparativeStatement from './components/purchaseFlow/steps/ComparativeStatement';
import ApproveQuotation from './components/purchaseFlow/steps/ApproveQuotation';
import RequestSample from "./components/purchaseFlow/steps/RequestSample";
import InspectSample from "./components/purchaseFlow/steps/InspectSample";
import PlacePO from './components/purchaseFlow/steps/PlacePO';
import FollowupDelivery from './components/purchaseFlow/steps/FollowupDelivery';
import RecieveAndInspectMaterial from './components/purchaseFlow/steps/RecieveAndInspectMaterial';
import MaterialApproval from './components/purchaseFlow/steps/MaterialApproval';
import DecisionOnRejection from './components/purchaseFlow/steps/DecisionOnRejection';
import ReturnRejectedMaterial from './components/purchaseFlow/steps/ReturnRejectedMaterial';
import ResendMaterial from './components/purchaseFlow/steps/ResendMaterial';
import GenerateGRN from './components/purchaseFlow/steps/GenerateGRN';
import FinalGRN from './components/purchaseFlow/steps/FinalGRN';
import SubmitInvoice from './components/purchaseFlow/steps/SubmitInvoice';
import SchedulePayment from './components/purchaseFlow/steps/SchedulePayment';
import ReleasePayment from './components/purchaseFlow/steps/ReleasePayment';
import Costing from './components/Costing/Costing';
import SortVendors from './components/purchaseFlow/steps/SortVendors';
import CableProductionModule from './components/cable/CableProductionModule';
import MoldingProductionModule from './components/molding/MoldingProductionModule';
import MoldingMainNavigation from './components/molding/MoldingMainNavigation';
import MoldingDashboardNavigation from './components/molding/MoldingDashboardNavigation';
import PowerCordMasterNavigation from './components/molding/PowerCordMasterNavigation';
import ProductionPlanningNavigation from './components/molding/ProductionPlanningNavigation';
import ProductionManagementNavigation from './components/molding/ProductionManagementNavigation';
import ClientDashboard from './components/clientDashboard/ClientDashboard';
import AdvancedEmployeeDashboard from './components/employeeDashboard/AdvancedEmployeeDashboard';
import DocumentLibrary from './components/DocumentLibrary/DocumentLibrary';
import CRMManagement from './components/crm/CRMManagement';

// New factory intelligence theme – modern, calm, slate/indigo UI
const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#4F46E5", // Indigo 600
      light: "#818CF8",
      dark: "#3730A3",
      contrastText: "#F9FAFB",
    },
    secondary: {
      main: "#0EA5E9", // Sky 500
      light: "#38BDF8",
      dark: "#0369A1",
      contrastText: "#0F172A",
    },
    success: {
      main: "#16A34A",
      light: "#22C55E",
      dark: "#15803D",
      lighter: "#DCFCE7",
    },
    error: {
      main: "#DC2626",
      light: "#FCA5A5",
      dark: "#B91C1C",
      lighter: "#FEE2E2",
    },
    warning: {
      main: "#F59E0B",
      light: "#FBBF24",
      dark: "#B45309",
      lighter: "#FFFBEB",
    },
    info: {
      main: "#0EA5E9",
      light: "#38BDF8",
      dark: "#0369A1",
      lighter: "#E0F2FE",
    },
    background: {
      default: "#F3F4F6", // Gray 100
      paper: "#FFFFFF",
    },
    text: {
      primary: "#0F172A", // Slate 900
      secondary: "#475569", // Slate 600
      disabled: "#9CA3AF",
    },
    divider: "rgba(148, 163, 184, 0.4)",
    grey: {
      50: "#F9FAFB",
      100: "#F3F4F6",
      200: "#E5E7EB",
      300: "#D1D5DB",
      400: "#9CA3AF",
      500: "#6B7280",
      600: "#4B5563",
      700: "#374151",
      800: "#1F2937",
      900: "#0F172A",
    },
  },
  typography: {
    fontFamily: [
      "Inter",
      "-apple-system",
      "BlinkMacSystemFont",
      '"Segoe UI"',
      "Roboto",
      '"Helvetica Neue"',
      "Arial",
      "sans-serif",
    ].join(","),
    h1: {
      fontWeight: 700,
      fontSize: "2.5rem",
      lineHeight: 1.15,
      letterSpacing: "-0.03em",
    },
    h2: {
      fontWeight: 700,
      fontSize: "2rem",
      lineHeight: 1.2,
      letterSpacing: "-0.02em",
    },
    h3: {
      fontWeight: 600,
      fontSize: "1.75rem",
      lineHeight: 1.3,
    },
    h4: {
      fontWeight: 600,
      fontSize: "1.5rem",
      lineHeight: 1.35,
    },
    h5: {
      fontWeight: 600,
      fontSize: "1.25rem",
      lineHeight: 1.4,
    },
    h6: {
      fontWeight: 600,
      fontSize: "1rem",
      lineHeight: 1.4,
      letterSpacing: "0.02em",
    },
    body1: {
      fontSize: "0.95rem",
      lineHeight: 1.7,
    },
    body2: {
      fontSize: "0.875rem",
      lineHeight: 1.6,
    },
    button: {
      fontWeight: 600,
      fontSize: "0.9rem",
      letterSpacing: "0.04em",
      textTransform: "none",
    },
  },
  shape: {
    borderRadius: 10,
  },
  shadows: [
    "none",
    "0 1px 2px rgba(15,23,42,0.06)",
    "0 1px 3px rgba(15,23,42,0.08)",
    "0 2px 6px rgba(15,23,42,0.10)",
    "0 4px 10px rgba(15,23,42,0.10)",
    "0 8px 20px rgba(15,23,42,0.12)",
    ...Array(19).fill("0 0 0 rgba(0,0,0,0)"),
  ],
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          textTransform: "none",
          fontWeight: 600,
          fontSize: "0.9rem",
          padding: "9px 20px",
          boxShadow: "none",
          transition: "all 0.18s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            boxShadow: "0 8px 16px rgba(79,70,229,0.20)",
            transform: "translateY(-1px)",
          },
          "&:active": {
            transform: "translateY(0)",
            boxShadow: "0 2px 6px rgba(15,23,42,0.18)",
          },
        },
        contained: {
          "&:hover": {
            boxShadow: "0 8px 18px rgba(79,70,229,0.28)",
          },
        },
        outlined: {
          borderWidth: "1.5px",
          "&:hover": {
            borderWidth: "1.5px",
            backgroundColor: "rgba(79,70,229,0.04)",
          },
        },
        text: {
          "&:hover": {
            backgroundColor: "rgba(15,23,42,0.04)",
          },
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: "1px solid rgba(148,163,184,0.25)",
          background:
            "radial-gradient(circle at top left, rgba(249,250,251,0.95), rgba(241,245,249,0.96))",
        },
        elevation1: {
          boxShadow: "0 10px 30px rgba(15,23,42,0.12)",
        },
        elevation2: {
          boxShadow: "0 18px 45px rgba(15,23,42,0.16)",
        },
        elevation3: {
          boxShadow: "0 26px 60px rgba(15,23,42,0.20)",
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 18,
          border: "1px solid rgba(148,163,184,0.3)",
          boxShadow: "0 18px 45px rgba(15,23,42,0.12)",
          backdropFilter: "blur(16px)",
          transition: "all 0.22s cubic-bezier(0.4, 0, 0.2, 1)",
          background:
            "linear-gradient(145deg, rgba(255,255,255,0.96), rgba(248,250,252,0.98))",
          "&:hover": {
            boxShadow: "0 24px 70px rgba(15,23,42,0.18)",
            transform: "translateY(-3px)",
          },
        },
      },
    },
    MuiTableCell: {
      styleOverrides: {
        root: {
          borderBottom: "1px solid rgba(148,163,184,0.35)",
          padding: "14px 16px",
          fontSize: "0.9375rem",
        },
        head: {
          fontWeight: 600,
          backgroundColor: "#EEF2FF",
          color: "#3730A3",
          fontSize: "0.8rem",
          textTransform: "uppercase",
          letterSpacing: "0.08em",
        },
      },
    },
    MuiTableRow: {
      styleOverrides: {
        root: {
          "&:hover": {
            backgroundColor: "rgba(79,70,229,0.04)",
          },
          "&.Mui-selected": {
            backgroundColor: "rgba(79,70,229,0.08)",
            "&:hover": {
              backgroundColor: "rgba(79,70,229,0.13)",
            },
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          fontWeight: 500,
          fontSize: "0.75rem",
          height: "26px",
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          "& .MuiOutlinedInput-root": {
            borderRadius: 12,
            "&:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "#4F46E5",
              borderWidth: "1.5px",
            },
            "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
              borderColor: "#4F46E5",
              borderWidth: "2px",
            },
          },
        },
      },
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: "none",
          fontWeight: 500,
          fontSize: "0.9rem",
          minHeight: "44px",
          "&.Mui-selected": {
            fontWeight: 600,
          },
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: 999,
          transition: "all 0.18s cubic-bezier(0.4, 0, 0.2, 1)",
          "&:hover": {
            backgroundColor: "rgba(15,23,42,0.06)",
            transform: "scale(1.04)",
          },
        },
      },
    },
  },
});

// Private Route component
const PrivateRouteComponent = ({ children }) => {
  return <PrivateRoute>{children}</PrivateRoute>;
};

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <StepStatusProvider>
          <BrowserRouter>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                minHeight: "100vh",
              }}
            >
              <Header />
              <Box component="main" sx={{ flex: 1, py: 2 }}>
                <Routes>
                  <Route path="/login" element={<Login />} />

                  <Route path="/dashboard" element={
                    <PrivateRouteComponent>
                      <Dashboard />
                    </PrivateRouteComponent>
                  } />
                  <Route path="/profile" element={
                    <PrivateRouteComponent>
                      <ProfilePage />
                    </PrivateRouteComponent>
                  } />
                  <Route path="/settings" element={
                    <PrivateRouteComponent>
                      <SettingsPage />
                    </PrivateRouteComponent>
                  } />
                  <Route path="/help" element={
                    <PrivateRouteComponent>
                      <HelpPage />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/clients" element={
                    <PrivateRouteComponent>
                      <ClientManager />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/prospects-clients" element={
                    <PrivateRouteComponent>
                      <ProspectsClientManager />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/client-dashboard" element={
                    <PrivateRouteComponent>
                      <ClientDashboard />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/products" element={
                    <PrivateRouteComponent>
                      <ProductManagement />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/client-orders" element={
                    <PrivateRouteComponent>
                      <EnhancedClientOrderTakingSheet />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/po-ingestion" element={
                    <PrivateRouteComponent>
                      <SalesOrderIngestion />
                    </PrivateRouteComponent>
                  } />
                  
                  <Route path="/flow-management" element={
                    <PrivateRouteComponent>
                      <FlowManagement />
                    </PrivateRouteComponent>
                  } />
                  
                  <Route path="/my-tasks" element={
                    <PrivateRouteComponent>
                      <ComingSoon 
                        title="My Tasks"
                        subtitle="Task Management Feature Coming Soon"
                        description="We're building a comprehensive task management system that will help you track and manage all your assigned tasks in one place. This feature will include task prioritization, status tracking, due dates, and much more!"
                        showBackButton={true}
                        showNotifyButton={false}
                      />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/cable-production" element={
                    <PrivateRouteComponent>
                      <Navigate to="/cable-production/dashboard" replace />
                    </PrivateRouteComponent>
                  } />
                  <Route path="/cable-production/dashboard" element={
                    <PrivateRouteComponent>
                      <CableProductionModule />
                    </PrivateRouteComponent>
                  } />
                  <Route path="/cable-production/production-planning" element={
                    <PrivateRouteComponent>
                      <CableProductionModule />
                    </PrivateRouteComponent>
                  } />
                  <Route path="/cable-production/machine-scheduling" element={
                    <PrivateRouteComponent>
                      <CableProductionModule />
                    </PrivateRouteComponent>
                  } />

                  {/* Old Molding Route (kept for backward compatibility) */}
                  <Route path="/molding-production" element={
                    <PrivateRouteComponent>
                      <MoldingProductionModule />
                    </PrivateRouteComponent>
                  } />

                  {/* New Molding Routes Structure */}
                  <Route path="/molding" element={
                    <PrivateRouteComponent>
                      <MoldingMainNavigation />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/molding/dashboard" element={
                    <PrivateRouteComponent>
                      <MoldingDashboardNavigation />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/molding/power-cord-master" element={
                    <PrivateRouteComponent>
                      <PowerCordMasterNavigation />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/molding/production-planning" element={
                    <PrivateRouteComponent>
                      <ProductionPlanningNavigation />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/molding/production-management" element={
                    <PrivateRouteComponent>
                      <ProductionManagementNavigation />
                    </PrivateRouteComponent>
                  } />

                  <Route path="/purchase-flow" element={
                    <PrivateRouteComponent>
                      <StepStatusProvider>
                        <PurchaseFlowLayout />
                      </StepStatusProvider>
                    </PrivateRouteComponent>
                  }>
                    <Route index element={<PurchaseFlow />} />
                    <Route path="raise-indent" element={<RaiseIndent />} />
                    <Route path="approve-indent" element={<ApproveIndent />} />
                    <Route path="float-rfq" element={<FloatRFQ />} />
                    <Route path="followup-quotations" element={<FollowupQuotations />} />
                    <Route path="comparative-statement" element={<ComparativeStatement />} />
                    <Route path="approve-quotation" element={<ApproveQuotation />} />
                    <Route path="request-sample" element={<RequestSample />} />
                    <Route path="inspect-sample" element={<InspectSample />} />
                    <Route path="place-po" element={<PlacePO />} />
                    <Route path="followup-delivery" element={<FollowupDelivery />} />
                    <Route path="recieve-inspect-material" element={<RecieveAndInspectMaterial />} />
                    <Route path="material-approval" element={<MaterialApproval />} />
                    <Route path="decision-on-rejection" element={<DecisionOnRejection />} />
                    <Route path="return-rejected-material" element={<ReturnRejectedMaterial />} />
                    <Route path="resend-material" element={<ResendMaterial />} />
                    <Route path="generate-grn" element={<GenerateGRN />} />
                    <Route path="final-grn" element={<FinalGRN />} />
                    <Route path="submit-invoice" element={<SubmitInvoice />} />
                    <Route path="schedule-payment" element={<SchedulePayment />} />
                    <Route path="release-payment" element={<ReleasePayment />} />
                    <Route path="sort-vendors" element={<SortVendors />} />
                  </Route>

                  <Route
                    path="/vendor-management"
                    element={
                      <PrivateRouteComponent>
                        <VendorManagement />
                      </PrivateRouteComponent>
                    }
                  />

                  <Route
                    path="/inventory"
                    element={
                      <PrivateRouteComponent>
                        <InventoryMainNavigation />
                      </PrivateRouteComponent>
                    } />

                  {/* Separate Inventory Module Routes */}
                  <Route
                    path="/inventory/stock-sheet"
                    element={
                      <PrivateRouteComponent>
                        <StockSheetNavigation />
                      </PrivateRouteComponent>
                    } />

                  <Route
                    path="/inventory/stock-sheet/material-inward"
                    element={
                      <PrivateRouteComponent>
                        <MaterialInwardNavigation />
                      </PrivateRouteComponent>
                    } />

                  <Route
                    path="/inventory/stock-sheet/material-outward"
                    element={
                      <PrivateRouteComponent>
                        <MaterialIssueNavigation />
                      </PrivateRouteComponent>
                    } />

                  <Route
                    path="/inventory/stock-sheet/fg-material-inward"
                    element={
                      <PrivateRouteComponent>
                        <FGMaterialInwardNavigation />
                      </PrivateRouteComponent>
                    } />

                  <Route
                    path="/inventory/stock-sheet/fg-material-outward"
                    element={
                      <PrivateRouteComponent>
                        <FGMaterialOutwardNavigation />
                      </PrivateRouteComponent>
                    } />

                  <Route
                    path="/inventory/finished-goods"
                    element={
                      <PrivateRouteComponent>
                        <FinishedGoodsNavigation />
                      </PrivateRouteComponent>
                    } />

                  <Route
                    path="/inventory/bill-of-materials"
                    element={
                      <PrivateRouteComponent>
                        <BillOfMaterialsNavigation />
                      </PrivateRouteComponent>
                    } />

                  <Route
                    path="/inventory/bill-of-materials/kitting-sheet"
                    element={
                      <PrivateRouteComponent>
                        <KittingSheetNavigation />
                      </PrivateRouteComponent>
                    } />

                  <Route
                    path="/inventory/kitting-sheet"
                    element={
                      <PrivateRouteComponent>
                        <KittingSheetNavigation />
                      </PrivateRouteComponent>
                    } />

                  <Route
                    path="/inventory/fg-to-billing"
                    element={
                      <PrivateRouteComponent>
                        <FGToBilling />
                      </PrivateRouteComponent>
                    } />

                  {/* Legacy Inventory Route (for backward compatibility) */}
                  <Route
                    path="/inventory/legacy"
                    element={
                      <PrivateRouteComponent>
                        <Inventory />
                      </PrivateRouteComponent>
                    } />

                  {/* Sales Flow Routes */}
                  <Route path="/sales-flow" element={
                    <PrivateRouteComponent>
                      <SalesFlowLayout />
                    </PrivateRouteComponent>
                  }>
                    <Route index element={<SalesFlow />} />
                    <Route path="log-and-qualify-leads" element={<LogAndQualifyLeads />} />
                    <Route path="initial-call" element={<InitialCallAndRequirementGathering />} />
                    <Route path="evaluate-high-value-prospects" element={<EvaluateHighValueProspects />} />
                    <Route path="check-feasibility" element={<CheckFeasibility />} />
                    <Route path="confirm-standards" element={<StandardsAndCompliance />} />
                    <Route path="send-quotation" element={<SendQuotation />} />
                    <Route path="approve-payment-terms" element={<ApprovePaymentTerms />} />
                    <Route path="sample-submission" element={<SampleSubmission />} />
                    <Route path="get-approval-for-sample" element={<GetApprovalForSample />} />
                    <Route path="approve-strategic-deals" element={<ApproveStrategicDeals />} />
                    <Route path="order-booking" element={
                      <Box sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h4">Order Booking</Typography>
                        <Typography variant="body1" sx={{ mt: 2 }}>This step is under development.</Typography>
                      </Box>
                    } />
                    <Route path="details" element={<SalesFlowDetails />} />
                    {/* Legacy routes for backward compatibility */}
                    <Route path="create-lead" element={<LogAndQualifyLeads />} />
                  </Route>
                  
                  <Route path="/sales-flow/plan-manufacturing" element={
                    <PrivateRouteComponent>
                      <Box sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h4">Plan & Execute Manufacturing</Typography>
                        <Typography variant="body1" sx={{ mt: 2 }}>This step is under development.</Typography>
                      </Box>
                    </PrivateRouteComponent>
                  } />
                  
                  <Route path="/sales-flow/pack-dispatch" element={
                    <PrivateRouteComponent>
                      <Box sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h4">Pack & Dispatch Material</Typography>
                        <Typography variant="body1" sx={{ mt: 2 }}>This step is under development.</Typography>
                      </Box>
                    </PrivateRouteComponent>
                  } />
                  
                  <Route path="/sales-flow/generate-invoice" element={
                    <PrivateRouteComponent>
                      <Box sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h4">Generate Invoice</Typography>
                        <Typography variant="body1" sx={{ mt: 2 }}>This step is under development.</Typography>
                      </Box>
                    </PrivateRouteComponent>
                  } />
                  
                  <Route path="/sales-flow/update-client" element={
                    <PrivateRouteComponent>
                      <Box sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h4">Update Client on Dispatch</Typography>
                        <Typography variant="body1" sx={{ mt: 2 }}>This step is under development.</Typography>
                      </Box>
                    </PrivateRouteComponent>
                  } />
                  
                  <Route path="/sales-flow/follow-up-feedback" element={
                    <PrivateRouteComponent>
                      <Box sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h4">Follow up for Feedback & Repeat Order</Typography>
                        <Typography variant="body1" sx={{ mt: 2 }}>This step is under development.</Typography>
                      </Box>
                    </PrivateRouteComponent>
                  } />
                  
                  <Route path="/sales-flow/follow-up-payment" element={
                    <PrivateRouteComponent>
                      <Box sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h4">Follow-up on Balance Payment</Typography>
                        <Typography variant="body1" sx={{ mt: 2 }}>This step is under development.</Typography>
                      </Box>
                    </PrivateRouteComponent>
                  } />
                  
                  <Route path="/sales-flow/view-details" element={
                    <PrivateRouteComponent>
                      <Box sx={{ p: 3, textAlign: 'center' }}>
                        <Typography variant="h4">Sales Flow Details</Typography>
                        <Typography variant="body1" sx={{ mt: 2 }}>This view is under development.</Typography>
                      </Box>
                    </PrivateRouteComponent>
                  } />

                  <Route
                    path="/setup-sheets"
                    element={
                      <PrivateRouteComponent>
                        <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
                          <Typography variant="h4" sx={{ mb: 3 }}>
                            Google Sheets Setup
                          </Typography>
                          <SheetInitializer />
                        </Box>
                      </PrivateRouteComponent>
                    }
                  />

                  <Route
                    path="/troubleshoot-sheets"
                    element={
                      <PrivateRouteComponent>
                        <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
                          <Typography variant="h4" sx={{ mb: 3 }}>
                            Troubleshoot Google Sheets
                          </Typography>
                          <SheetsTroubleshooting />
                        </Box>
                      </PrivateRouteComponent>
                    }
                  />

                  {config.useLocalStorage && (
                    <Route
                      path="/storage-debug"
                      element={
                        <PrivateRouteComponent>
                          <Box sx={{ maxWidth: 1200, mx: "auto", px: 2 }}>
                            <Typography variant="h4" sx={{ mb: 3 }}>
                              Document Storage Debugger
                            </Typography>
                            <StorageDebugger />
                          </Box>
                        </PrivateRouteComponent>
                      }
                    />
                  )}

                  <Route
                    path="/dispatch"
                    element={
                      <PrivateRouteComponent>
                        <DispatchForm />
                      </PrivateRouteComponent>
                    }
                  />

                  <Route
                    path="/dispatch-management"
                    element={
                      <PrivateRouteComponent>
                        <DispatchManagement />
                      </PrivateRouteComponent>
                    }
                  />

                  <Route
                    path="/dispatch-test"
                    element={
                      <PrivateRouteComponent>
                        <DispatchTest />
                      </PrivateRouteComponent>
                    }
                  />

                  <Route
                    path="/costing"
                    element={
                      <PrivateRouteComponent>
                        <Costing />
                      </PrivateRouteComponent>
                    }
                  />

                  <Route
                    path="/client-dashboard"
                    element={
                      <PrivateRouteComponent>
                        <ClientDashboard />
                      </PrivateRouteComponent>
                    }
                  />

                  <Route
                    path="/employee-dashboard"
                    element={
                      <PrivateRouteComponent>
                        <AdvancedEmployeeDashboard />
                      </PrivateRouteComponent>
                    }
                  />

                  <Route
                    path="/document-library"
                    element={
                      <PrivateRouteComponent>
                        <DocumentLibrary />
                      </PrivateRouteComponent>
                    }
                  />

                  <Route
                    path="/crm"
                    element={
                      <PrivateRouteComponent>
                        <CRMManagement />
                      </PrivateRouteComponent>
                    }
                  />

                  <Route path="/" element={<Navigate to="/login" replace />} />
                  <Route path="*" element={<Navigate to="/login" replace />} />
                </Routes>
              </Box>
              <Box
                component="footer"
                sx={{ py: 2, px: 3, mt: "auto", backgroundColor: "#f5f5f5" }}
              >
                <Typography variant="body2" color="text.secondary" align="center">
                  Reyansh Factory Operations Monitoring System &copy;{" "}
                  {new Date().getFullYear()}
                </Typography>
              </Box>
            </Box>
          </BrowserRouter>
        </StepStatusProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
