

function ajustarOpacidad(valor){
  document.getElementById("valor-opacidad").textContent = valor;
  document.querySelectorAll(".texto").forEach(el => {
    el.style.color = `rgba(0, 0, 0, ${valor})`;
  });
}


function generar(){


let texto =
document.getElementById("texto").value;



let html="";



for(let i=0;i<10;i++){


const primera = texto.charAt(0);
  const resto = texto.slice(1);
  const textoHtml = `<span class="primera-letra">${primera}</span>${resto}`;


html += `


<div class="linea">


<div class="texto">${textoHtml}</div>


</div>


`;


}



document.getElementById(
"contenido"
).innerHTML = html;



}





async function pdf(){


const hoja =
document.getElementById("hoja");



const canvas =
await html2canvas(
hoja
);



const img =
canvas.toDataURL(
"image/png"
);



const {jsPDF}=window.jspdf;



const pdf =
new jsPDF(
"p",
"mm",
"A4"
);



pdf.addImage(

img,

"PNG",

0,

0,

210,

297

);



pdf.save(
"caligrafia.pdf"
);



}



generar();
