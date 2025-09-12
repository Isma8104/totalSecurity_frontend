import { Paper } from '@mui/material';
import { makeStyles } from 'tss-react/mui';
import backgroundImage from '../resources/images/log-in.png'; // Asegúrate que esta ruta es correcta

const useStyles = makeStyles()((theme) => ({
  root: {
    display: 'flex',
    height: '100%',
    // Eliminamos las propiedades de fondo de aquí, ya que el sidebar y el paper las manejarán
    // backgroundSize: 'cover', // <-- ELIMINAR
    // backgroundPosition: 'center', // <-- ELIMINAR
  },
  sidebar: {
    backgroundImage: `url(${backgroundImage})`, // Tu imagen ya está aquí
    backgroundSize: 'cover',      // <--- ¡AÑADE ESTAS DOS LÍNEAS!
    backgroundPosition: 'center', // <--- ¡AÑADE ESTAS DOS LÍNEAS!
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    // background: theme.palette.primary.main, // Esto sigue comentado para que se vea la imagen
    paddingBottom: theme.spacing(5),
    width: 1000, // Tu ancho fijo
    [theme.breakpoints.down('lg')]: {
      width: 280, // Ancho fijo para tablets
    },
    [theme.breakpoints.down('sm')]: {
      width: '0px',
    },
  },
  paper: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
    boxShadow: '-2px 0px 16px rgba(0, 0, 0, 0.25)',
    // La línea que causaba el problema ha sido eliminada.
  },
  form: {
    maxWidth: theme.spacing(55),
    padding: theme.spacing(5),
    width: '100%',
  },
}));

const LoginLayout = ({ children }) => {
  const { classes } = useStyles();

  return (
    <main className={classes.root}>
      <div className={classes.sidebar}>
        {/* Aquí puedes poner un logo o contenido si quieres */}
      </div>
      <Paper className={classes.paper}>
        <form className={classes.form}>
          {children}
        </form>
      </Paper>
    </main>
  );
};

export default LoginLayout;