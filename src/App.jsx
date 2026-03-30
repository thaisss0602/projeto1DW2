// App.jsx
import './App.css'; // O CSS já está ligado aqui!

function App() {
  // Dados simulando uma resposta da Base de Dados
  const usuarios = [
    { id: 101, nome: "Alice Fonseca", online: true, nivel: "Admin" },
    { id: 102, nome: "Bruno Costa", online: false, nivel: "Usuário" },
    { id: 103, nome: "Carla Mendes", online: true, nivel: "Usuário" },
    { id: 104, nome: "Diego Souza", online: false, nivel: "Admin" }
  ];

  return (
    <>
    <div className="painel-container">
      <h1 className="titulo-painel">Painel de Administração</h1>

      <div className="grid-usuarios">

            <div className="user-card" key = {usuario.id}>
             
          <h2 className=
          {usuario.nivel === 'Admin' ? (
            "user-nome user-nome admin"
          ):(
            "user-nome user nome comum"
          )}
        >{usuario.nome}</h2>
        <p className='user-nivel'>{usuario.nivel}</p>
        <div className="status-badge"></div>
          {usuario.online ? (
            "🟢 Online"
          ):(
            "🔴 Offline"
          )}
          ))}


       
        <p className="user-nivel">{usuario.nivel}</p>
        
      </div>
      
           </div>
    </div>
    </>
  );
}

export default App;