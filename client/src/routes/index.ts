import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Register from '../pages/Singin'
import Login from '../pages/Login'
import SubjectsPage from '../pages/SubjectsPage'
import ProtectedRoute from '../components/ProtectedRoute'
import HomePage from '../pages/HomePage'

export const router = createBrowserRouter([
    {
        path: "/",
        element: React.createElement(Login),
    },
    {
        path: "/signin",
        element: React.createElement(Register),
    },
    {
        path: "/subjects",
        element: React.createElement(ProtectedRoute, {
            children: React.createElement(SubjectsPage)
        })
    },
    {
        path: "home",
        element: React.createElement(ProtectedRoute, {
            children: React.createElement(HomePage)
        })
    }

])