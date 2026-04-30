import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Box,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import DashboardCard from '../common/DashboardCard';
import { employees } from '../../data/dummy';
import { tableHeadSx, tableCellSx, tableRowHoverSx } from '../../styles/shared';

const ManagementTable = () => (
  <DashboardCard title="Management" subtitle="Team Members">
    <TableContainer>
      <Table size="small">
        <TableHead>
          <TableRow>
            <TableCell sx={tableHeadSx}>Name</TableCell>
            <TableCell sx={tableHeadSx}>Country</TableCell>
            <TableCell sx={tableHeadSx}>City</TableCell>
            <TableCell sx={{ ...tableHeadSx, textAlign: 'right' }}>Salary</TableCell>
            <TableCell sx={{ ...tableHeadSx, textAlign: 'center' }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {employees.map((emp) => (
            <TableRow key={emp.id} sx={tableRowHoverSx}>
              <TableCell sx={tableCellSx}>{emp.name}</TableCell>
              <TableCell sx={tableCellSx}>{emp.position}</TableCell>
              <TableCell sx={tableCellSx}>{emp.city}</TableCell>
              <TableCell sx={{ ...tableCellSx, textAlign: 'right' }}>{emp.salary}</TableCell>
              <TableCell sx={{ ...tableCellSx, textAlign: 'center' }}>
                <Box sx={{ display: 'flex', justifyContent: 'center', gap: 0.5 }}>
                  <IconButton size="small" sx={{ color: '#4286f4' }}><EditIcon fontSize="small" /></IconButton>
                  <IconButton size="small" sx={{ color: '#fd2d94' }}><DeleteIcon fontSize="small" /></IconButton>
                </Box>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  </DashboardCard>
);

export default ManagementTable;
