export default function Saudacao(props) {
    return(
        <div>
            <h2>Olá, {props.nome}!</h2>
        </div>
    );
}
<div className='saudacao'>
        <Saudacao nome="Maria" />
        <Saudacao nome="João" />
      </div>   