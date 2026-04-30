export const tableHeadSx = {
  color: '#fbc658',
  borderBottom: '1px solid rgba(255,255,255,0.1)',
  fontWeight: 600,
  fontSize: '0.75rem',
  textTransform: 'uppercase',
};

export const tableCellSx = {
  color: 'rgba(255,255,255,0.7)',
  borderBottom: '1px solid rgba(255,255,255,0.05)',
};

export const tableRowHoverSx = {
  '&:hover': { bgcolor: 'rgba(255,255,255,0.03)' },
};

export const inputSx = {
  '& .MuiOutlinedInput-root': {
    color: 'white',
    '& fieldset': { borderColor: 'rgba(255,255,255,0.15)' },
    '&:hover fieldset': { borderColor: 'rgba(255,255,255,0.3)' },
  },
  '& .MuiInputLabel-root': { color: 'rgba(255,255,255,0.5)' },
};
