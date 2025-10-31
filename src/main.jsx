import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import Root from './layout/Root.jsx';
import Home from './compunents/Home.jsx';
import FreeWebsite from './pages/FreeWebsite.jsx';
import DomainName from './pages/DomainName.jsx';
import WebsiteHosting from './pages/WebsiteHosting.jsx';
import EmailHosting from './pages/EmailHosting.jsx';
import Params from './pages/Params.jsx';
import Resources from './pages/Resources.jsx';

const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      {
       path:'/',
       Component:Home
      },
   {
    path:'/freewebsite',
    Component:FreeWebsite,
   },
   {
    path:'/domainname',
    Component:DomainName,
   },
   {
    path:'/websitehosting',
    Component:WebsiteHosting,
   },
   {
    path:'/emailhosting',
    Component:EmailHosting,
   },
   {
    path:'/params',
    Component:Params,
   },
   {
    path:'/resources',
    Component:Resources,
   },
]
}
]);
createRoot(document.getElementById('root')).render(
  <StrictMode>
      <RouterProvider router={router} />,
  </StrictMode>,
)
