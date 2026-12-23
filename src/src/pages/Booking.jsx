import { Navigate } from 'react-router-dom';
import { usePath } from '../paths';

// Pas de page dédiée : renvoie au formulaire de la page Expéditions
export default function Booking() {
  const path = usePath();
  return <Navigate to={`${path('expeditions')}#reserver`} replace />;
}
