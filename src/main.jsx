import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
// import App from './App.jsx'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Root from './Component/Mother/Root/Root';
import Error from './Component/Error_page/Error';
import Home from './Component/Home/Home';
import Doctors from './Component/Doctors/Doctors';
import Appotment from './Component/Appotment/Appotment';
import Presentlist from './Component/List_of_present/Presentlist';
import Addmisstionfrom from './Component/Add-misstion-from/Addmisstionfrom';
import Login from './Component/authentication/Login';
import Signup from './Component/authentication/Signup';
import Nurses from './Component/Nurse/Nurses';
import Ambulince from './Component/Ambulence/Ambulince';
import Presentlistdetils from './Component/List_of_present/Presentlistdetils';
import Doctordetilss from './Component/Doctors/Doctordetilss';



const router = createBrowserRouter([
  {
    path: "/",
    element: <Root></Root>,
    errorElement: <Error></Error>,
    children: [
      {
        path: "/",
        element: <Home></Home>
      },
      {
        path: "/doctors",
        element: <Doctors></Doctors>
      },
      {
        path: "/doctors/:id",
        element: <Doctordetilss></Doctordetilss>,
        loader: ({ params }) => fetch(`http://localhost:3000/doctors/${params.id}`)

      },
      {
        path: "/apotments",
        element: <Appotment></Appotment>
      },
      {
        path: "/list-of-present",
        element: <Presentlist></Presentlist>
      },
      {
        path: "/list-of-present/:id",
        element: <Presentlistdetils></Presentlistdetils>,
        loader: ({ params }) => fetch(`http://localhost:3000/appotment/${params.id}`)

      },
      {
        path: "/nurse",
        element: <Nurses></Nurses>
      },
      {
        path: "/ambulance",
        element: <Ambulince></Ambulince>
      },
      

    ]
  },
  {
    path: "/login",
    element: <Login></Login>
  },
  {
    path: "/signup",
    element: <Signup></Signup>

  },
]);

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
