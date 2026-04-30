import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  LinearProgress,
  Typography,
  Box,
} from '@mui/material';
import DashboardCard from '../common/DashboardCard';
import { globalSales } from '../../data/dummy';
import { tableHeadSx, tableCellSx, tableRowHoverSx } from '../../styles/shared';

const GlobalSalesCard = () => (
  <DashboardCard title="Global Sales by Top Locations" subtitle="All Products — Shipped Items">
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell sx={tableHeadSx}>Country</TableCell>
            <TableCell sx={{ ...tableHeadSx, textAlign: 'right' }}>Sales</TableCell>
            <TableCell sx={{ ...tableHeadSx, textAlign: 'right' }}>Revenue</TableCell>
            <TableCell sx={tableHeadSx}>Share</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {globalSales.map((row) => (
            <TableRow key={row.country} sx={tableRowHoverSx}>
              <TableCell sx={tableCellSx}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                  <Typography sx={{ fontSize: '1.3rem' }}>{row.flag}</Typography>
                  <Typography variant="body2" sx={{ color: 'white' }}>{row.country}</Typography>
                </Box>
              </TableCell>
              <TableCell sx={{ ...tableCellSx, textAlign: 'right' }}>{row.sales.toLocaleString()}</TableCell>
              <TableCell sx={{ ...tableCellSx, textAlign: 'right' }}>{row.revenue}</TableCell>
              <TableCell sx={tableCellSx}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, minWidth: 120 }}>
                  <LinearProgress
                    variant="determinate"
                    value={row.percentage}
                    sx={{
                      flex: 1,
                      height: 6,
                      borderRadius: 3,
                      bgcolor: 'rgba(255,255,255,0.08)',
                      '& .MuiLinearProgress-bar': {
                        borderRadius: 3,
                        bgcolor: row.percentage > 20 ? '#00d4aa' : row.percentage > 10 ? '#fbc658' : '#fd2d94',
                      },
                    }}
                  />
                  <Typography variant="caption" sx={{ color: 'rgba(255,255,255,0.5)', minWidth: 36 }}>
                    {row.percentage}%
                  </Typography>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </DashboardCard>
);

export default GlobalSalesCard;
