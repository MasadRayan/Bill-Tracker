import React, { useContext } from 'react';
import { AuthContext } from '../../Context/AuthContext';
import Loading from '../../Components/Loading/Loading';

const PrivateRoute = ({children}) => {

    const {user, loading} = useContext(AuthContext);
    if (loading) {
        <Loading></Loading>
    }

    if (user) {
        return children;
    }

};

export default PrivateRoute;