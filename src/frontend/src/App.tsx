import { Toaster } from "@/components/ui/sonner";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import Layout from "./components/Layout";
import Alerts from "./pages/Alerts";
import Analytics from "./pages/Analytics";
import CropPlan from "./pages/CropPlan";
import Dashboard from "./pages/Dashboard";
import Fields from "./pages/Fields";
import SoilData from "./pages/SoilData";
import { useAppStore } from "./store/appStore";

type Page =
  | "dashboard"
  | "fields"
  | "soildata"
  | "cropplan"
  | "analytics"
  | "alerts";

const queryClient = new QueryClient();

function AppContent() {
  const [currentPage, setCurrentPage] = useState<Page>("dashboard");
  const store = useAppStore();

  const navigate = (page: string) => setCurrentPage(page as Page);

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={navigate}
      activeAlerts={store.stats.activeAlerts}
    >
      {currentPage === "dashboard" && (
        <Dashboard
          fields={store.fields}
          soilData={store.soilData}
          tasks={store.tasks}
          recommendations={store.recommendations}
          activities={store.activities}
          stats={store.stats}
          onNavigate={navigate}
        />
      )}
      {currentPage === "fields" && (
        <Fields
          fields={store.fields}
          onAddField={store.addField}
          onDeleteField={store.deleteField}
        />
      )}
      {currentPage === "soildata" && (
        <SoilData
          fields={store.fields}
          soilData={store.soilData}
          onAddSoilData={store.addSoilData}
        />
      )}
      {currentPage === "cropplan" && (
        <CropPlan
          fields={store.fields}
          recommendations={store.recommendations}
          onAddRecommendation={store.addRecommendation}
        />
      )}
      {currentPage === "analytics" && (
        <Analytics fields={store.fields} soilData={store.soilData} />
      )}
      {currentPage === "alerts" && (
        <Alerts
          fields={store.fields}
          alerts={store.alerts}
          onAddAlert={store.addAlert}
          onResolveAlert={store.resolveAlert}
        />
      )}
    </Layout>
  );
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppContent />
      <Toaster />
    </QueryClientProvider>
  );
}
