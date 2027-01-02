import React from 'react';
import Header from '../component/Header';
import Footer from '../component/Footer';
import Home from '../component/Home';
import { Route, Routes } from 'react-router';

function UserRoutes(props) {
    return (
        <>
            <Header />
            <Routes>

                <Route path='/' element={<Home />}/>

            </Routes>
            <Footer />
        </>

    );
}

export default UserRoutes;