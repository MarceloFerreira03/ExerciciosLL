import React, { useState } from "react";
 
function FavoriteColor() {
 
  const [cor, setCor] = useState("vermelho");
 
  return (
    <div>
      <h1>Minha cor favorita é o {cor} </h1>
      <button type="button" onClick={setCor("Azul")}>
        Azul
      </button>
      <button type="button" onClick={()=>setCor("Amarelo")}>
        Amarelo
      </button>
      <button type="button" onClick={()=>setCor("Verde")}>
        Verde
      </button>
      <button type="button" onClick={()=>setCor("Cinza")}>
        Cinza
      </button>
    </div>
  );
}
 
export default FavoriteColor;