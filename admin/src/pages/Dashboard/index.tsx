import { AdminDashboard } from "./AdminDashboard";
import TokenService, { Role } from "@sikaai/service/service-token";
import InstitutionDashboard from "./InstitutionDashboard";

const Dashboard = () => {
  const token = TokenService.getTokenDetails();

  return (
    <div>
      {token?.role === Role.Admin ? (
        <AdminDashboard />
      ) : (
        <InstitutionDashboard
          role={token?.role?.toString() ?? ""}
          id={token?.user_id?.toString() ?? ""}
        />
      )}
    </div>
  );
};

export default Dashboard;
