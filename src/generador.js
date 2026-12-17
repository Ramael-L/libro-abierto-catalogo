const titulos1 =["El misterio","La sombra","El secreto","los anillos","los caminos","las personas","los templos","El camino","las drogas"];
const titulos2 =["del bosque","de la ciudad","del tiempo","del hogar","de la amistad","del amor","del poder","del castillo","de Riwi"];
const nombres1 =["Gabriel","Valentina","Alejandro","Isabella","Santiago","Camila","Mateo","Luciana","Sebastián","Mariana"];
const apellidos = [ "García","Restrepo","Mendoza","Rodríguez","Castellanos","Ramírez","Vargas","Morales","Herrera","Salazar"];


const indice = Math.floor(Math.random() * titulos1.length);
const indice2 = Math.floor(Math.random() * titulos2.length);
const indicen = Math.floor(Math.random()* nombres1.length);
const indicen2 = Math.floor(Math.random()* apellidos.length)


function generarCatalogo(n){
    const catalogo = [];

    for (let i = 0; i < n; i++){

    }

    return catalogo;
}















console.log(Math.random());
console.log(indice);
console.log(titulos1[indice],titulos2[indice2],nombres1[indicen],apellidos[indicen]);
