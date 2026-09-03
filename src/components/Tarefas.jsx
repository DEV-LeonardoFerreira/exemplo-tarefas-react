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
    //PREVINE O CARREGAMENTO AUTOMATICO DA PAGINA
    e.preventDefault(); // não deixa a página ser recarregada antes do usuario terminar de escrever
    //VALIDA O CAMPO SE ESTIVER VAZIO
    if(!campo.trim()) return; //trim remove os espaços vazios

    //OBJETO NOVA TAREFA
    const novaTarefa ={
        id:Date.now(), // data de hoje
        text:campo,
    };

    setTarefas([...tarefas,novaTarefa]); //array com .. é um spread (pega as informações já existente e adiciona as novas junto)
    setCampo(''); //LIMPA A TELA
  };

  //FUNÇÃO PARA REMOVER TAREFA
  const RemoverTarefa=(id)=>{  //sempre que for remover ou alterar eu preciso do id
    //COMPARA O ID QUE DESEJA REMOVER COM OQUE ESTA NO ARRAY
    const apagarTarefas=tarefas.filter((tarefa)=>tarefa.id !== id); //funções poderosas, filter(pegar a tarefa e filtar), map e reduce
    setTarefas(apagarTarefas)
  };
  
    return (
    <>
            <div className="max-w-md mx-auto mt-10 p-6 bg-cyan-900 rounded-4xl shadow-xl border border-gray-200">
                <h2 className="text-2xl font-bold text-gray-300 mb-6 text-center">Minha Lista de Tarefas</h2>

                <form onSubmit={AdicionarTarefa} className="flex gap-2 mb-6">
                    <input
                        type="text"
                        value={campo}
                        onChange={(e) => setCampo(e.target.value)}
                        placeholder="Digite uma nova tarefa..."
                        className="flex-1 px-4 border border-gray-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-500 focus:border-transparent text-gray-950 font-medium"
                    />
                    <button type="submit" className="bg-gray-400 hover:bg-gray-300 font-medium px-5 py-2 rounded-2xl transition-colors cursor-pointer">
                        Adicionar
                    </button>
                </form>

                <ul className="space-y-3">
                    {tarefas.map((tarefa) => (
                        <li key={tarefa.id} className="flex items-center justify-around p-3 bg-gray-400 border border-blue-950 rounded-2xl shadow-xl hover:bg-gray-300 transition-colors font-medium ">
                            <span className="text-shadow-amber-800 mr-2">{tarefa.text}</span>
                            {/* arrow function (função seta) que encapsula a execução de outra função. 
            Ela garante que removerTarefa só seja executada quando o evento acontecer (como um clique de botão), 
            e não assim que a página carregar.
            */}
                            <button onClick={() => RemoverTarefa(tarefa.id)}
                                className="bg-cyan-800 hover:bg-cyan-600 font-medium px-3 py-1 rounded-2xl transition-colors cursor-pointer"
                            >
                                Excluir
                            </button>
                        </li>
                    ))}
                </ul>

                {tarefas.length === 0 && <p className="text-center text-amber-700 italic mt-4">Nenhuma tarefa salva.</p>}
            </div>
    </>
  )
}

export default Tarefas
