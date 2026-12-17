
import { useState } from 'react'
import './App.css'
import './Style.css'
import { useEffect } from 'react'

function App() {
  const [clientes, setClientes] = useState([{
    '#ID': "",
    Cliente: "",
    CPF: "",
    Email: "",
    Telefone: "",
    Endereço: "",
    Cadastro: "",
    Ativo: ""
  }])
  const [openModal, setOpenModal] = useState(false)
  const [cliente, setCliente] = useState({
    id: ""
})

  // Ele carrega apenas na primeira renderização
  useEffect(()=> {
    buscarClientes()
  }, [])


 async function buscarClientes () {
    try {
      const clientes = await fetch("http://localhost:3000/clientes", {
        headers: {
          authentication: "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6MiwidXN1YXJpbyI6Im5heWFyYXF1ZWlyb3oiLCJpYXQiOjE3OTc1NDk1MDAsImV4cCI6MTc5NzU1MzEwMH0.6a1ELNDz04qHGI1DDj3tBPFAljw4tQozKNOR6nUkq5s" 
        }
      })
      const resultado = await clientes.json() 
      console.log(resultado) 
      setClientes(resultado)

      // status 200 = OK! (sucesso)
      if (!resultado) {
        throw new Error('Erro ao buscar clientes')
      }
    } catch (error) {
      console.error("Erro ao buscar clientes", error)
    }
  }

  function handleModal (cliente) {
    setOpenModal(!openModal)
    setCliente(cliente)
    console.log(cliente)
  }

  return (
    <>
     <h1>Clientes</h1>

     <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>NOME</th>
          <th>EMAIL</th>
          <th>CPF</th>
          <th>TELEFONE</th>
          <th>ENDEREÇO</th>
          <th>STATUS</th>
        </tr>
      </thead>
      <tbody>
        {clientes.map((cliente, index)=> (
          <tr key={index} onClick={() => handleModal(cliente)}>
            <td>{cliente.id}</td>
            <td>{cliente.nome}</td>
            <td>{cliente.email}</td>
            <td>{cliente.cpf}</td>
            <td>{cliente.telefone}</td>
            <td>{cliente.ativo == true? <span style={{color: "green"}}>Ativo</span> : <span style={{color: "red"}}>Inativo</span> }</td>
          </tr>
        ))}
      </tbody>
     </table>
     { openModal && 
      <div className="modal-overlay" >
      <div
        className="modal-container"
      >
        <div className='cabecalho'>
        <h1>Informações do Cliente</h1>
         
        <button type='button' onClick={handleModal}>X</button>
        </div>
         {
          <dl key={cliente.id}>
            <dt>ID</dt>
            <dd>{cliente.id}</dd>
            <dt>Nome</dt>
            <dd>{cliente.nome}</dd>
            <dt>Endereço</dt>
            <dd>{`${cliente.Endereco.logradouro}, ${cliente.Endereco.numero}, ${cliente.Endereco.cidade }`}</dd>
         </dl>
         }
      </div>
    </div>
     }
    </>
  )
}

export default App
