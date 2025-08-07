import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "../layout/Layout";
import Contato from "../contato/Contato";
import Lancamentos from "../lancamentos/Lancamentos";
import Liquidacao from "../liquidacao/Liquidacao";
import Novidades from "../novidades/Novidades";
import Error from "../../error/Error";

function Home() {
    return (
        
        <BrowserRouter>
            <Routes>
                
                <Route path="/" element={<Layout />}>                 
                    <Route path="contato" element={<Contato />} />
                    <Route path="lancamentos" element={<Lancamentos />} />
                    <Route path="liquidacao" element={<Liquidacao />} />
                    <Route path="novidades" element={<Novidades />} />
                    <Route path="*" element={<Error />} />
                </Route>
            </Routes>
        </BrowserRouter>
    )
}

export default Home;