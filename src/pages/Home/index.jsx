import { useState, useRef, useEffect } from 'react'
import './style.css'
import Trash from '../../assets/lixo_icone.png'
import api from '../../services/api'

function Home(){

  const [users, setUsers] = useState([])

  const inputName = useRef()
  const inputEmail = useRef()

  async function getUsers (){
      const usersFromApi = await api.get('/usuarios')
      setUsers(usersFromApi.data)
  }

  async function createUsers (){
      await api.post('/usuarios', {
        nome: inputName.current.value,
        email: inputEmail.current.value
      })

      getUsers()
  }
  async function deleteUsers(id){
      await api.delete(`/usuarios/${id}`) 

      getUsers()
  }
  
  useEffect(() =>{
      getUsers()
  }, [])

  return (
      <div className='container'>
        <form action="">
          <h1>Cadastro de usuários</h1>
          <input type="text" name='name' placeholder='Nome' ref={inputName}/>
          <input type="text" name='email' placeholder='Email' ref={inputEmail}/>
          <button type="button" onClick={createUsers}>Cadastrar</button>
        </form>

        {users.map((user) => (
        <div key={user.id} className='card'>
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Email: <span>{user.email}</span></p>
          </div>
          <button onClick={() => deleteUsers(user.id)}>
            <img src={Trash} alt="" />
          </button>
        </div>
        ))}
      </div>

  )
}

export default Home
