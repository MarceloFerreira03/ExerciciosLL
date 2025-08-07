import { useState } from "react"


function Formulario(){

    const [nome, setNome] = useState("")
    const [email, setEmail] = useState("")
    const [telefone, setTelefone] = useState("")
    const [endereco, setEndereco] = useState("")
    const [cidade, setCidade] = useState("")
    const [estado, setEstado] = useState("")
    const [cep, setCep] = useState("")


    const [user, setUser] = useState({})

    function cadastrarUsuarios(e){
        e.preventDefault();
        setUser({
            nome: nome,
            email: email,
            telefone: telefone,
            endereco: endereco,
            cidade: cidade,
            estado: estado,
            cep: cep           

        })

        

    }

    return(
        <div>
            <h1>Cadastro de usuários</h1>
            <form onSubmit={cadastrarUsuarios}>
            <label htmlFor="nome">Nome Completo *</label>
            <input placeholder="Digite seu nome" type="text" id="nome" value={nome} onChange={(e) => setNome(e.target.value)}/>
            <br />
            <label htmlFor="email">E-mail</label>
            <input placeholder="Digite seu e-mail" type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} />
            <br />
            <label htmlFor="numero">Número de Telefone</label>
            <input placeholder="(00)0000-0000" type="number" id="telefone" value={telefone} onChange={(e) => setTelefone(e.target.value)} />
            <br />
            <label htmlFor="endereco">Endereço</label>
            <input placeholder="Rua" type="text" id="endereco" value={endereco} onChange={(e) => setEndereco(e.target.value)} />            
            <br />
            <label htmlFor="cidade">Cidade</label>
            <input placeholder="Cidade" type="text" id="cidade" value={cidade} onChange={(e) => setCidade(e.target.value)} />  
            <br />
            <label htmlFor="estado">Estado</label>
            <input placeholder="Estado" type="text" id="estado" value={estado} onChange={(e) => setEstado(e.target.value)} />  
            <br />
            <label htmlFor="cep">CEP</label>
            <input placeholder="CEP" type="number" id="cep" value={cep} onChange={(e) => setCep(e.target.value)} />  
            <br />
            <button type="submit">Resgistrar</button>
            </form>
            <br />
            <br />
            <div>
                {/* <span>Bem-vindo:{user.nome}</span><br />
                <span>E-mail:{user.email}</span><br />
                <span>Idade:{user.idade}</span><br /> */}
            </div>
            
        </div>
    )
}

export default Formulario;