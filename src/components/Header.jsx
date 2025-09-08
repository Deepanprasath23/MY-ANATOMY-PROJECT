import { AppBar, Toolbar, InputBase, IconButton, Box, Typography } from '@mui/material';
import { Search as SearchIcon, Language as LanguageIcon } from '@mui/icons-material';
import { styled, alpha } from '@mui/material/styles';

const Search = styled('div')(({ theme }) => ({
  position: 'relative',
  borderRadius: theme.shape.borderRadius,
  backgroundColor: alpha(theme.palette.common.white, 0.15),
  '&:hover': {
    backgroundColor: alpha(theme.palette.common.white, 0.25),
  },
  marginRight: theme.spacing(2),
  marginLeft: 0,
  width: '100%',
  [theme.breakpoints.up('sm')]: {
    marginLeft: theme.spacing(3),
    width: 'auto',
  },
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
  padding: theme.spacing(0, 2),
  height: '100%',
  position: 'absolute',
  pointerEvents: 'none',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: 'inherit',
  width: '100%',
  '& .MuiInputBase-input': {
    padding: theme.spacing(1, 1, 1, 0),
    paddingLeft: `calc(1em + ${theme.spacing(4)})`,
    transition: theme.transitions.create('width'),
    width: '100%',
    [theme.breakpoints.up('md')]: {
      width: '20ch',
    },
  },
}));

const Brand = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(1.5),
  marginRight: theme.spacing(2),
}));

const LogoCircle = styled(Box)(({ theme }) => ({
  width: 32,
  height: 32,
  borderRadius: '50%',
  backgroundColor: alpha(theme.palette.common.white, 0.9),
  color: theme.palette.primary.main,
  display: 'grid',
  placeItems: 'center',
  fontWeight: 700,
  fontSize: '0.875rem',
}));

function Header() {
  return (
    <AppBar position="static">
      <Toolbar>
        <Brand>
          <LogoCircle>BR</LogoCircle>
          <Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700, lineHeight: 1.1 }}>
              BOOKS
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.9 }}>
              Books are the best way to learn
            </Typography>
          </Box>
        </Brand>
        <Search>
          <SearchIconWrapper>
            <SearchIcon />
          </SearchIconWrapper>
          <StyledInputBase
            placeholder="Search for stories"
            inputProps={{ 'aria-label': 'search' }}
          />
        </Search>
        <IconButton color="inherit" sx={{ ml: 'auto' }}>
          <LanguageIcon />
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Header;