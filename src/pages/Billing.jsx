import Grid from '@mui/material/Grid';
import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, Typography } from '@mui/material';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';
import { billingData } from '../data/dummy';
import { tableHeadSx, tableCellSx, tableRowHoverSx } from '../styles/shared';

const summaryItems = [
  { label: 'Current Plan', value: 'Pro — $49/mo', color: '#00d4aa' },
  { label: 'Next Billing', value: 'Jun 15, 2024', color: '#fbc658' },
  { label: 'Total Spent', value: '$205.00', color: '#fd2d94' },
];

const Billing = () => (
  <Box sx={{ width: '100%' }}>
    <PageHeader title="Billing" subtitle="Manage your invoices and payment history" />
    <Grid container spacing={3} sx={{ mb: 3 }}>
      {summaryItems.map((item) => (
        <Grid size={{ xs: 12, sm: 4 }} key={item.label}>
          <DashboardCard>
            <Typography variant="overline" sx={{ color: 'rgba(255,255,255,0.5)' }}>{item.label}</Typography>
            <Typography variant="h5" sx={{ fontWeight: 600, color: item.color, mt: 0.5 }}>{item.value}</Typography>
          </DashboardCard>
        </Grid>
      ))}
    </Grid>
    <DashboardCard title="Invoices" subtitle="Payment History">
      <TableContainer>
        <Table size="small">
          <TableHead>
            <TableRow>
              <TableCell sx={tableHeadSx}>Invoice</TableCell>
              <TableCell sx={tableHeadSx}>Date</TableCell>
              <TableCell sx={tableHeadSx}>Description</TableCell>
              <TableCell sx={{ ...tableHeadSx, textAlign: 'right' }}>Amount</TableCell>
              <TableCell sx={{ ...tableHeadSx, textAlign: 'center' }}>Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {billingData.map((inv) => (
              <TableRow key={inv.id} sx={tableRowHoverSx}>
                <TableCell sx={tableCellSx}>{inv.id}</TableCell>
                <TableCell sx={tableCellSx}>{inv.date}</TableCell>
                <TableCell sx={tableCellSx}>{inv.description}</TableCell>
                <TableCell sx={{ ...tableCellSx, textAlign: 'right' }}>{inv.amount}</TableCell>
                <TableCell sx={{ ...tableCellSx, textAlign: 'center' }}>
                  <Chip
                    label={inv.status}
                    size="small"
                    sx={{
                      bgcolor: inv.status === 'Paid' ? 'rgba(0,212,170,0.15)' : 'rgba(251,198,88,0.15)',
                      color: inv.status === 'Paid' ? '#00d4aa' : '#fbc658',
                      fontWeight: 600,
                      fontSize: '0.75rem',
                    }}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </DashboardCard>
    <Footer />
  </Box>
);

export default Billing;
