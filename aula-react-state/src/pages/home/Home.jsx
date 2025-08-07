import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Blog from "../blogs/Blog";
import Contato from "../contato/Contato";
import Layout from './pages/Layout'
import Produtos from './pages/Produtos'
import Error from './pages/Error'



 function Home() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="layout" element={<Layout />}>
                    <Route path="home" element={<Home />} />
                    <Route path="blog" element={<Blog />} />
                    <Route path="contatos" element={<Contato />} />
                    <Route path="produtos" element={<Produtos />} />
                    <Route path="*" element={<Error />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
}   

export default Home;