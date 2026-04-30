import { useState } from 'react';
import {
  Card,
  CardContent,
  CardHeader,
  Box,
  Button,
  Typography,
} from '@mui/material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

const data = [
  { name: 'JAN', accounts: 100, purchases: 85, sessions: 95 },
  { name: 'FEB', accounts: 75, purchases: 72, sessions: 80 },
  { name: 'MAR', accounts: 90, purchases: 88, sessions: 92 },
  { name: 'APR', accounts: 70, purchases: 65, sessions: 70 },
  { name: 'MAY', accounts: 85, purchases: 78, sessions: 88 },
  { name: 'JUN', accounts: 60, purchases: 55, sessions: 62 },
  { name: 'JUL', accounts: 75, purchases: 70, sessions: 78 },
  { name: 'AUG', accounts: 60, purchases: 58, sessions: 65 },
  { name: 'SEP', accounts: 90, purchases: 82, sessions: 85 },
  { name: 'OCT', accounts: 80, purchases: 75, sessions: 78 },
  { name: 'NOV', accounts: 110, purchases: 100, sessions: 108 },
  { name: 'DEC', accounts: 95, purchases: 88, sessions: 92 },
];

const PerformanceChart = () => {
  const [activeTab, setActiveTab] = useState('accounts');

  const tabs = [
    { label: 'Accounts', value: 'accounts' },
    { label: 'Purchases', value: 'purchases' },
    { label: 'Sessions', value: 'sessions' },
  ];

  return (
    <Card
      sx={{
        bgcolor: '#27293d',
        color: 'white',
        borderRadius: 2,
        boxShadow: '0 0 20px rgba(0,0,0,0.2)',
        border: '1px solid rgba(255,255,255,0.05)',
        width: '100%',
      }}
    >
      <CardHeader
        title={
          <Box>
            <Typography variant="body2" sx={{ color: 'rgba(255,255,255,0.6)', mb: 0.5 }}>
              Total Shipments
            </Typography>
            <Typography variant="h4" sx={{ fontWeight: 300, fontSize: { xs: '1.8rem', md: '2.5rem' } }}>
              Performance
            </Typography>
          </Box>
        }
        action={
          <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
            {tabs.map((tab) => (
              <Button
                key={tab.value}
                onClick={() => setActiveTab(tab.value)}
                sx={{
                  color: activeTab === tab.value ? 'white' : 'rgba(255,255,255,0.6)',
                  borderBottom: activeTab === tab.value ? '2px solid #fd2d94' : 'none',
                  pb: 1,
                  textTransform: 'none',
                  fontSize: { xs: '0.85rem', md: '1rem' },
                  fontWeight: activeTab === tab.value ? 600 : 400,
                  minWidth: 'auto',
                  px: 1,
                  '&:hover': { color: 'white' },
                }}
              >
                {tab.label}
              </Button>
            ))}
          </Box>
        }
        sx={{
          pb: 2,
          flexDirection: { xs: 'column', sm: 'row' },
          alignItems: { xs: 'flex-start', sm: 'center' },
          '& .MuiCardHeader-action': {
            mt: { xs: 1, sm: 0 },
            mr: 0,
            alignSelf: { xs: 'flex-start', sm: 'center' },
          },
        }}
      />
      <CardContent sx={{ px: { xs: 1, md: 3 }, pb: 3 }}>
        <ResponsiveContainer width="100%" height={400}>
          <LineChart data={data} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
            <XAxis dataKey="name" stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
            <YAxis stroke="rgba(255,255,255,0.5)" tick={{ fontSize: 12 }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#27293d',
                border: '1px solid rgba(255,255,255,0.1)',
                borderRadius: 4,
              }}
              labelStyle={{ color: 'white' }}
            />
            <Line
              type="monotone"
              dataKey={activeTab}
              stroke="#00d4aa"
              dot={{ fill: '#00d4aa', r: 5 }}
              strokeWidth={3}
              isAnimationActive
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
};

export default PerformanceChart;
