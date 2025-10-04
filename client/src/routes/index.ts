import React from 'react'
import { createBrowserRouter } from 'react-router-dom'
import Register from '../pages/Singin'
import Login from '../pages/Login'
import SubjectsPage from '../pages/SubjectsPage'
import ProtectedRoute from '../components/ProtectedRoute'

export const router = createBrowserRouter([
    {
        path: "/",
        element: React.createElement(Login),
    },
    {
        path: "/login",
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
    }

])