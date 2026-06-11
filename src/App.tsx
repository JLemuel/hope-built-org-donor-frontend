import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteHeader } from "@/components/site-header.tsx";
import { SiteFooter } from "@/components/site-footer.tsx";
import { DonorProfilePage } from "@/pages/donor-profile.tsx";
import { OrganizationPage } from "@/pages/organization.tsx";

export default function App() {
  return (
    <BrowserRouter>
      <SiteHeader />
      <Routes>
        <Route path="/" element={<DonorProfilePage />} />
        <Route path="/empty" element={<DonorProfilePage empty />} />
        <Route path="/organization" element={<OrganizationPage />} />
      </Routes>
      <SiteFooter />
    </BrowserRouter>
  );
}
