import Carros from "./Carros";
import Imagens from "./Imagens";
function Garagem() {
  const carros = ["Azera", "Honda Civic Type R", "Corolla", "Jetta tsi", ]
  return (
    <div>
      <h1>Os carros que estão na minha garagem</h1>
      <ul>{carros.map((carro)=><Carros marca={carro}/>)}</ul>
      <Imagens/>
    </div>
  );
}
export default Garagem;