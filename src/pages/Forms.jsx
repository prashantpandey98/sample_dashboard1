import Grid from '@mui/material/Grid';
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Radio,
  RadioGroup,
  FormLabel,
  Slider,
  Typography,
} from '@mui/material';
import PageHeader from '../components/common/PageHeader';
import DashboardCard from '../components/common/DashboardCard';
import Footer from '../components/common/Footer';
import { inputSx } from '../styles/shared';

const Forms = () => (
  <Box sx={{ width: '100%' }}>
    <PageHeader title="Forms" subtitle="Form elements and input components" />
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, md: 6 }}>
        <DashboardCard title="Contact Form" subtitle="Text Inputs">
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
            <TextField fullWidth label="Full Name" variant="outlined" size="small" sx={inputSx} />
            <TextField fullWidth label="Email Address" type="email" variant="outlined" size="small" sx={inputSx} />
            <TextField fullWidth label="Subject" variant="outlined" size="small" sx={inputSx} />
            <TextField fullWidth label="Message" multiline rows={4} variant="outlined" size="small" sx={inputSx} />
            <Button variant="contained" sx={{ bgcolor: '#fd2d94', '&:hover': { bgcolor: '#e0267f' }, alignSelf: 'flex-start' }}>
              Submit
            </Button>
          </Box>
        </DashboardCard>
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <DashboardCard title="Other Inputs" subtitle="Selection Controls">
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
            <FormControl fullWidth size="small" sx={inputSx}>
              <InputLabel sx={{ color: 'rgba(255,255,255,0.5)' }}>Department</InputLabel>
              <Select defaultValue="engineering" label="Department" sx={{ color: 'white' }}>
                <MenuItem value="engineering">Engineering</MenuItem>
                <MenuItem value="design">Design</MenuItem>
                <MenuItem value="marketing">Marketing</MenuItem>
                <MenuItem value="sales">Sales</MenuItem>
              </Select>
            </FormControl>
            <Box>
              <FormLabel sx={{ color: 'rgba(255,255,255,0.5)', mb: 1, display: 'block' }}>Priority</FormLabel>
              <RadioGroup row defaultValue="medium">
                {['Low', 'Medium', 'High'].map((v) => (
                  <FormControlLabel key={v} value={v.toLowerCase()} control={<Radio sx={{ color: 'rgba(255,255,255,0.3)', '&.Mui-checked': { color: '#00d4aa' } }} />} label={<Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>{v}</Typography>} />
                ))}
              </RadioGroup>
            </Box>
            <Box>
              <FormLabel sx={{ color: 'rgba(255,255,255,0.5)', mb: 1, display: 'block' }}>Features</FormLabel>
              {['Dark Mode', 'Notifications', 'Auto-save'].map((f) => (
                <FormControlLabel key={f} control={<Checkbox defaultChecked={f === 'Dark Mode'} sx={{ color: 'rgba(255,255,255,0.3)', '&.Mui-checked': { color: '#00d4aa' } }} />} label={<Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.7)' }}>{f}</Typography>} />
              ))}
            </Box>
            <Box>
              <FormLabel sx={{ color: 'rgba(255,255,255,0.5)', mb: 1, display: 'block' }}>Budget Range</FormLabel>
              <Slider defaultValue={60} sx={{ color: '#fd2d94' }} valueLabelDisplay="auto" />
            </Box>
          </Box>
        </DashboardCard>
      </Grid>
    </Grid>
    <Footer />
  </Box>
);

export default Forms;
