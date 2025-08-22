import Layout from "./Layout.jsx";

import Dashboard from "./Dashboard";

import TechApp from "./TechApp";

import Billing from "./Billing";

import Schedule from "./Schedule";

import Jobs from "./Jobs";

import Customers from "./Customers";

import Quotes from "./Quotes";

import Invoices from "./Invoices";

import FieldMap from "./FieldMap";

import BusinessInsights from "./BusinessInsights";

import Communications from "./Communications";

import DispatchBoard from "./DispatchBoard";

import GPSTracking from "./GPSTracking";

import TechnicianScorecard from "./TechnicianScorecard";

import RouteOptimization from "./RouteOptimization";

import PayrollManagement from "./PayrollManagement";

import CustomizableReports from "./CustomizableReports";

import InventoryManagement from "./InventoryManagement";

import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

const PAGES = {
    
    Dashboard: Dashboard,
    
    TechApp: TechApp,
    
    Billing: Billing,
    
    Schedule: Schedule,
    
    Jobs: Jobs,
    
    Customers: Customers,
    
    Quotes: Quotes,
    
    Invoices: Invoices,
    
    FieldMap: FieldMap,
    
    BusinessInsights: BusinessInsights,
    
    Communications: Communications,
    
    DispatchBoard: DispatchBoard,
    
    GPSTracking: GPSTracking,
    
    TechnicianScorecard: TechnicianScorecard,
    
    RouteOptimization: RouteOptimization,
    
    PayrollManagement: PayrollManagement,
    
    CustomizableReports: CustomizableReports,
    
    InventoryManagement: InventoryManagement,
    
}

function _getCurrentPage(url) {
    if (url.endsWith('/')) {
        url = url.slice(0, -1);
    }
    let urlLastPart = url.split('/').pop();
    if (urlLastPart.includes('?')) {
        urlLastPart = urlLastPart.split('?')[0];
    }

    const pageName = Object.keys(PAGES).find(page => page.toLowerCase() === urlLastPart.toLowerCase());
    return pageName || Object.keys(PAGES)[0];
}

// Create a wrapper component that uses useLocation inside the Router context
function PagesContent() {
    const location = useLocation();
    const currentPage = _getCurrentPage(location.pathname);
    
    return (
        <Layout currentPageName={currentPage}>
            <Routes>            
                
                    <Route path="/" element={<Dashboard />} />
                
                
                <Route path="/Dashboard" element={<Dashboard />} />
                
                <Route path="/TechApp" element={<TechApp />} />
                
                <Route path="/Billing" element={<Billing />} />
                
                <Route path="/Schedule" element={<Schedule />} />
                
                <Route path="/Jobs" element={<Jobs />} />
                
                <Route path="/Customers" element={<Customers />} />
                
                <Route path="/Quotes" element={<Quotes />} />
                
                <Route path="/Invoices" element={<Invoices />} />
                
                <Route path="/FieldMap" element={<FieldMap />} />
                
                <Route path="/BusinessInsights" element={<BusinessInsights />} />
                
                <Route path="/Communications" element={<Communications />} />
                
                <Route path="/DispatchBoard" element={<DispatchBoard />} />
                
                <Route path="/GPSTracking" element={<GPSTracking />} />
                
                <Route path="/TechnicianScorecard" element={<TechnicianScorecard />} />
                
                <Route path="/RouteOptimization" element={<RouteOptimization />} />
                
                <Route path="/PayrollManagement" element={<PayrollManagement />} />
                
                <Route path="/CustomizableReports" element={<CustomizableReports />} />
                
                <Route path="/InventoryManagement" element={<InventoryManagement />} />
                
            </Routes>
        </Layout>
    );
}

export default function Pages() {
    return (
        <Router>
            <PagesContent />
        </Router>
    );
}