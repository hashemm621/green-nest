import React, { useContext } from 'react';
import { AuthContext } from '../Context/AuthContext';
import { Navigate, Outlet, useLocation } from 'react-router';
import SimpleLoading from '../Pages/SimpleLoading';

const PrivetRoute = () => {
    const {user,inputLoading} = useContext(AuthContext)
    const location = useLocation()

    if(inputLoading){
        return <SimpleLoading/>
    }
    if(!user){
        return <Navigate to={'/login'} state={{wantGo: location}} replace/>
    }

    return <Outlet/>
};

export default PrivetRoute;