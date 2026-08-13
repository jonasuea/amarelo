export default function CartaoCurso({titulo, instrutor, horas}) {
    return(
        <div>
            <h3>Titulo: {titulo}</h3>
            <p>Instrutor: {instrutor}</p>
            <p>Carga hóraria: {horas} horas</p>
        </div>
    )

}