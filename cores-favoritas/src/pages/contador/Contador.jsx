import React, { useState } from 'react';

function Contador(){
    const [contador, setcontador] = useState(0);

    return(
        <div>
            <p>Você clicou {contador} vezes</p>
            <button onClick={() => setcontador(contador + 1)}>Clique aqui</button>
        </div>
    );
}

export default Contador;