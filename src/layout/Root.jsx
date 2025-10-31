import React from 'react';
import Header from '../compunents/Header';
import Home from '../compunents/Home';
import { Outlet } from 'react-router';

const Root = () => {
    return (
        <div>
            {/* <Home></Home> */}
            <Outlet></Outlet>
        </div>
    );
};

export default Root;