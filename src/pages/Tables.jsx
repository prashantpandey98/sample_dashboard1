import { Box, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, IconButton, Chip } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';
import { employees } from '../data/dummy';
import { tableHeadSx, tableCellSx, tableRowHoverSx } from '../styles/shared';

const Tables = () => (
  <Box sx={{ width: '100%' }}>
    <PageHeader title="Tables" subtitle="Data tables with sorting and actions" />
    <DashboardCard title="Employee Directory" subtitle="All Members">
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell sx={tableHeadSx}>#</TableCell>
              <TableCell sx={tableHeadSx}>Name</TableCell>
              <TableCell sx={tableHeadSx}>Country</TableCell>
              <TableCell sx={tableHeadSx}>City</TableCell>
              <TableCell sx={{ ...tableHeadSx, textAlign: 'right' }}>Salary</TableCell>
              <TableCell sx={{ ...tableHeadSx, textAlign: 'center' }}>Status</TableCell>
              <TableCell sx={{ ...tableHeadSx, textAlign: 'center' }}>Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {employees.map((emp) => (
              <TableRow key={emp.id} sx={tableRowHoverSx}>
                <TableCell sx={tableCellSx}>{emp.id}</TableCell>
                <TableCell sx={{ ...tableCellSx, color: 'white', fontWeight: 500 }}>{emp.name}</TableCell>
                <TableCell sx={tableCellSx}>{emp.position}</TableCell>
                <TableCell sx={tableCellSx}>{emp.city}</TableCell>
                <TableCell sx={{ ...tableCellSx, textAlign: 'right' }}>{emp.salary}</TableCell>
                <TableCell sx={{ ...tableCellSx, textAlign: 'center' }}>
                  <Chip label={emp.id % 2 === 0 ? 'Active' : 'On Leave'} size="small" sx={{ bgcolor: emp.id % 2 === 0 ? 'rgba(0,212,170,0.15)' : 'rgba(251,198,88,0.15)', color: emp.id % 2 === 0 ? '#00d4aa' : '#fbc658', fontWeight: 600, fontSize: '0.75rem' }} />
                </TableCell>
                <TableCell sx={{ ...tableCellSx, textAlign: 'center' }}>
                  <IconButton size="small" sx={{ color: '#4286f4' }}><EditIcon fontSize="small" /></IconButton>
                  <IconButton size="small" sx={{ color: '#fd2d94' }}><DeleteIcon fontSize="small" /></IconButton>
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

export default Tables;
