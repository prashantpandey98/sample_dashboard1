import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import PerformanceChart from "../components/PerformanceChart";
import StatCard from "../components/StatCard";
import TasksCard from "../components/dashboard/TasksCard";
import ManagementTable from "../components/dashboard/ManagementTable";
import GlobalSalesCard from "../components/dashboard/GlobalSalesCard";
import Footer from "../components/common/Footer";
import StorageIcon from "@mui/icons-material/Storage";
import PeopleIcon from "@mui/icons-material/People";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";

const Dashboard = () => (
  <Box sx={{ width: "100%" }}>
    {/* Performance Chart */}
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid size={12}>
        <PerformanceChart />
      </Grid>
    </Grid>

    {/* Stat Cards */}
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <StatCard
          icon={StorageIcon}
          title="Capacity"
          value="150GB"
          change="↑ 3.5% more"
          updateLabel="Update Now"
          bgColor="rgba(253, 45, 148, 0.2)"
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <StatCard
          icon={ShoppingCartIcon}
          title="Revenue"
          value="$1,345"
          change="↑ 2.1% more"
          updateLabel="View Details"
          bgColor="rgba(0, 212, 170, 0.2)"
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <StatCard
          icon={TrendingUpIcon}
          title="Growth"
          value="23%"
          change="↑ 5.2% more"
          updateLabel="Check Now"
          bgColor="rgba(66, 134, 244, 0.2)"
        />
      </Grid>
      <Grid size={{ xs: 12, sm: 6, md: 3 }}>
        <StatCard
          icon={PeopleIcon}
          title="Followers"
          value="+45K"
          change="↑ 1.8% more"
          updateLabel="See All"
          bgColor="rgba(251, 198, 88, 0.2)"
        />
      </Grid>
    </Grid>

    {/* Tasks + Management Table */}
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid size={{ xs: 12, md: 6 }}>
        <TasksCard />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <ManagementTable />
      </Grid>
    </Grid>

    {/* Global Sales */}
    <Grid container spacing={3} sx={{ mb: 3 }}>
      <Grid size={12}>
        <GlobalSalesCard />
      </Grid>
    </Grid>

    <Footer />
  </Box>
);

export default Dashboard;
