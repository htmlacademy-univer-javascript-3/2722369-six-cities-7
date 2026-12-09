import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import Spinner from '../spinner/spinner';
import { AuthorizationStatus } from '../../const';
import type { State } from '../../types/state';

type PrivateRouteProps = {
  children: JSX.Element;
};

function PrivateRoute({ children }: PrivateRouteProps): JSX.Element {
  const authorizationStatus = useSelector((state: State) => state.authorizationStatus);

  if (authorizationStatus === AuthorizationStatus.Unknown) {
    return <Spinner />;
  }

  return authorizationStatus === AuthorizationStatus.Auth ? children : <Navigate to="/login" />;
}

export default PrivateRoute;
