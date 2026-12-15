import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Main from './main';
import Login from './pages/login';
import Favorites from './pages/favorites';
import Offer from './pages/offer';
import NotFound from './pages/not-found';
import PrivateRoute from './component/private-route/private-route';

function App(): JSX.Element {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Main />} />
        <Route path="/login" element={<Login />} />
        <Route
          path="/favorites"
          element={
            <PrivateRoute>
              <Favorites />
            </PrivateRoute>
          }
        />
        <Route path="/offer/:id" element={<Offer />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
