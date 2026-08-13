import { useState } from 'react';

export default function BotaoCurtir() {
    const [curtir, setCurtir]= useState(false);

    return (
        <div className='botaoCurtir'>
            <button className='but' onClick={() => setCurtir(!curtir)}
            style={{backgroundImage: curtir ? "url(https://img.magnific.com/vetores-gratis/icone-de-curtir-do-facebook_1017-8081.jpg?semt=ais_hybrid&w=740&q=80)": "url(https://as2.ftcdn.net/jpg/01/25/38/99/1000_F_125389974_JqWibxHXHM0DWOKdhqHHdn1JGylDsR41.jpg)", backgroundRepeat: "no-repeat", backgroundSize: "cover", backgroundPosition: "center", width: "100px", height: "100px", objectFit: "cover",  borderRadius: "50%"}}>
                {curtir ? "" : ""}
                   
            </button>
            
        </div>
    );
}