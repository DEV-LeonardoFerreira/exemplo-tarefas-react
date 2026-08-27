import {useState, useEffect} from 'react'

const Tarefas = () => {
  
  //HOOK-useState - manipula o estado da variavel e guarda os dados
  const [tarefas,setTarefas] = useState (()=>{
    const salvarTarefas = localStorage.getItem("item-tarefa");
    return salvarTarefas ? JSON.parse(salvarTarefas): [];
  });
  //useState para manipular os dados que passar nos campos  
  const [campo,setCampo]=useState("");

  //HOOK-useEffect - realiza um efeito colateral, exemplo cai carregar
  //as automaticamente as tarefas cadastradas

  useEffect(()=>{
    localStorage.setItem("item-tarefa",JSON.stringify(tarefas));
  },[tarefas])

  //função adicionar tarefa

  const AdicionarTarefa=(e)=>{
    e.preventDefault(); // não deixa a página ser recarregada antes do usuario terminar de escrever
    if(!campo.trim()) return; //trim remove os espaços vazios

    const novaTarefa ={
        id:Date.now(), // data de hoje
        text:campo,
    };

    setTarefas([...tarefas,novaTarefa]); //array com .. é um spread (pega as informações já existente e adiciona as novas junto)
    setCampo('');
  };

  const RemoverTarefa=(id)=>{  //sempre que for remover ou alterar eu preciso do id
    const apagarTarefas=tarefas.filter((tarefa)=>tarefa.id !== id); //funções poderosas, filter(pegar a tarefa e filtar), map e reduce
    setTarefas(apagarTarefas)
  };
  
    return (
    <>
            <div className="todo-container">
                <h2>Minha Lista de Tarefas</h2>

                <form onSubmit={AdicionarTarefa} className="todo-form">
                    <input
                        type="text"
                        value={campo}
                        onChange={(e) => setCampo(e.target.value)}
                        placeholder="Digite uma nova tarefa..."
                        className="todo-input"
                    />
                    <button type="submit" className="btn-adicionar">
                        Adicionar
                    </button>
                </form>

                <ul className="todo-lista">
                    {tarefas.map((tarefa) => (
                        <li key={tarefa.id} className="todo-item">
                            <span>{tarefa.text}</span>
                            {/* arrow function (função seta) que encapsula a execução de outra função. 
            Ela garante que removerTarefa só seja executada quando o evento acontecer (como um clique de botão), 
            e não assim que a página carregar.
            */}
                            <button onClick={() => RemoverTarefa(tarefa.id)}
                                className="btn-delete"
                            >
                                Excluir
                            </button>
                        </li>
                    ))}
                </ul>

                {tarefas.length === 0 && <p className="mensagem">Nenhuma tarefa salva.</p>}
            </div>
    </>
  )
}

export default Tarefas
