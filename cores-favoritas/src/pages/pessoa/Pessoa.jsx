import { useState } from "react";
function Pessoa(){
    const [nome, setNome ] = useState("Marcelo Ferreira da Cruz");
    const [idade,setIdade] = useState("21");
    const [genero,setGenero] = useState("Masculino");
    const [numero, setNumero] = useState("11 91275-5055");

    return( 
        <>
        <h1>{nome}</h1>
        <p>{idade}</p>
        <p>{genero}</p>
        <p>{numero}</p>
        </>
    )
}

export default Pessoa;