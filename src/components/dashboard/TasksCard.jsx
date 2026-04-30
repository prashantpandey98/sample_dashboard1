import { useState } from 'react';
import {
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Checkbox,
  IconButton,
  Typography,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DashboardCard from '../common/DashboardCard';
import { tasks as initialTasks } from '../../data/dummy';

const TasksCard = () => {
  const [tasks, setTasks] = useState(initialTasks);

  const handleToggle = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  return (
    <DashboardCard title="Tasks" subtitle="Backend Development">
      <List disablePadding>
        {tasks.map((task) => (
          <ListItem
            key={task.id}
            disableGutters
            secondaryAction={
              <IconButton edge="end" size="small" sx={{ color: 'rgba(255,255,255,0.4)', '&:hover': { color: '#fbc658' } }}>
                <EditIcon fontSize="small" />
              </IconButton>
            }
            sx={{
              borderBottom: '1px solid rgba(255,255,255,0.05)',
              '&:last-child': { borderBottom: 'none' },
              py: 1,
            }}
          >
            <ListItemIcon sx={{ minWidth: 36 }}>
              <Checkbox
                edge="start"
                checked={task.done}
                onChange={() => handleToggle(task.id)}
                sx={{
                  color: 'rgba(255,255,255,0.3)',
                  '&.Mui-checked': { color: '#00d4aa' },
                }}
              />
            </ListItemIcon>
            <ListItemText
              primary={
                <Typography
                  variant="body2"
                  sx={{
                    color: task.done ? 'rgba(255,255,255,0.4)' : 'white',
                    textDecoration: task.done ? 'line-through' : 'none',
                  }}
                >
                  {task.text}
                </Typography>
              }
            />
          </ListItem>
        ))}
      </List>
    </DashboardCard>
  );
};

export default TasksCard;
