import React from 'react'
import './App.css'   
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from './components/layout';
import Home from './modules/home';
import Shop from './modules/shop';
import Blog from './modules/blog';
import Pages from './modules/pages';
import Fashion from './modules/fashion';
import Contact from './modules/contact';
import { store } from './config/redux/store';
import { Provider } from 'react-redux';
function App() {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          path:"/",
          element: <Home />
        },
        {
          path: "shop",
          element: <Shop/>
        },
        {
          path: "blog",
          element: <Blog/>
        },
        {
          path: "pages",
          element: <Pages/>
        },
        {
          path: "fashion",
          element: <Fashion/>
        },
        {
          path: "contact",
          element: <Contact/>
        },
      ],
    },
  ]);
  
  return (
    <>
    <Provider store={store}>
    <RouterProvider router={router} />
    </Provider>
    </>
  )
}

export default App
