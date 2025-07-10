import { styled } from '@mui/material/styles';
import { AppBar, Drawer, Toolbar } from '@mui/material';

const drawerWidth = 240;

const StyledAppBar = styled(AppBar)(({ theme }) => ({
  zIndex: theme.zIndex.drawer + 1,
  backgroundColor: '#CCEAF4',
  color: 'black',
}));

const StyledDrawer = styled(Drawer)(({ theme }) => ({
  width: drawerWidth,
  backgroundColor: '#333',
  color: 'white',
  borderRight: '1px solid #444',
}));

export default function Sidebar() {
  // Component code here
}
