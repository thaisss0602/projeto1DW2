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


            {
              usuarios.map(item => (
                <div className='user-card'>
                  <h2 className={item.nome == "Admin" ? "user-nome-admin" : "user-nome-comum"}></h2>
                  <p className='user-nivel'>{item.nivel}</p>
                  <div className='status-badge'>{item.online ? "🟢 Online" : "🔴 Offline"}</div>
                </div>
              ))
            }

            {/* <div className="user-card">
            <div className='user-nome'>Alice Fonseca</div>
            <p className='user-nivel'>Admin</p>
            <div className='status-badge'>🟢 Online</div>
            </div>

            <div className="user-card">
            <div className='user-nome'>Bruno Costa</div>
            <p className='user-nivel'>Usuário</p>
            <div className='status-badge'>🔴 Offline</div>
            </div>

             <div className="user-card">
            <div className='user-nome'>Carla Mendes</div>
            <p className='user-nivel'>Usuário</p>
            <div className='status-badge'>🟢 Online</div>
            </div>

            <div className="user-card">
            <div className='user-nome'>Diego Souza</div>
            <p className='user-nivel'>Admin</p>
            <div className='status-badge'>🔴 Offline</div>
            </div> */}
            
       
    

       

        
      
           </div>
    </div>
    </>
  );
}

export default App;