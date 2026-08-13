import Titulo from './Titulo.jsx';
import Cabecalho from './Cabecalho.jsx';
import Perfil from './components/Perfil.jsx';
import Saudacao from './components/Saudacao.jsx';
import CartaoAluno from './components/CartaoAluno.jsx';
import Cracha from './components/Cracha.jsx'
import Boletim from './components/Boletim.jsx';
import "./components/style.css";
import ValidaIdade from './components/ValidaIdade.jsx';
import CarroCard from './components/CarroCard.jsx';
import Compras from './components/Compras.jsx';
import Produto from './components/Produto.jsx';
import ContadorDuplo from './components/ContadorDuplo.jsx';
import BotaoCurtir from './components/BotaoCurtir.jsx';
import CaixadeTexto from './components/CaixadeTexto.jsx';
import CadastroAluno from './components/CadastroAluno.jsx';
import ListaCompras from './components/ListaCompras.jsx';
import TituloAba from './components/TituloAba.jsx';
import ListaUsuario from './components/ListaUsuario.jsx';

function App(){
   
  const carro = { modelo:"Gol", ano: 2026}

  const listaCompras =[ { id: "1", nome: "Caderno", preco: "20" },
        { id: 2, nome: "Caneta", preco: 3 }]; 
  return (
    <div className='app'>
      <div className='titulo'>
      <Cabecalho/>     
      <h1>Minha Página Principal</h1>       
      <Titulo />       
      </div>
      <hr/>
      <ListaUsuario/>
      <hr/>
      <div className='divisao'>  
        <TituloAba/>
        <ListaCompras/> 
        <CadastroAluno/>
        <ContadorDuplo/>
        <CaixadeTexto/>
        <BotaoCurtir/>
      <Produto produto={listaCompras}/>      
      <Compras />    
      <div>
        <Perfil/>                
      </div>      
         
      <div>
        <CartaoAluno nome="Juliana" serie="8º Ano" />
      </div>        
      <Boletim nome="Juliana" disciplina="Front-End"       
        n1={9.7}
        n2={8.5}
        n3={9.8}
        n4={9.9}/>                      
      <div>
        <ValidaIdade idade={25} nome='Juliana'/>           
      </div>           
      <CarroCard dados={carro}/>      
      <div className='cracha'>
        <Cracha nome="Juliana" cargo="Front-End" salario="6.800" tel="(92)99447-5854" />
      </div>       
      </div>  
      <hr/>
    </div>    
  );
}
export default App;