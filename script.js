
// script.js
const platos = [
  {id:'huachinango',nombre:'Huachinango a la Veracruzana',img:'images/huachinango.jpg',descripcion:'Pescado en salsa de jitomate con aceitunas, alcaparras y chiles.',ingredientes:['1 huachinango','Tomates','Cebolla','Ajo','Aceitunas'],pasos:['Preparar salsa','Cocinar pescado','Servir con arroz']},
  {id:'arroz_tumbada',nombre:'Arroz a la Tumbada',img:'images/arroz_tumbada.jpg',descripcion:'Arroz con mariscos estilo veracruzano.',ingredientes:['Arroz','Mariscos','Caldo de pescado','Tomate'],pasos:['Dorar arroz','Agregar salsa y caldo','Añadir mariscos']},
  {id:'picadas',nombre:'Picadas Veracruzanas',img:'images/picadas.jpg',descripcion:'Tortillas gruesas con salsa, frijoles y queso.',ingredientes:['Tortillas','Frijoles','Queso','Salsa'],pasos:['Freír tortillas','Agregar frijoles y salsa','Espolvorear queso']},
  {id:'chilpachole',nombre:'Chilpachole de Jaiba',img:'images/chilpachole.jpg',descripcion:'Caldo espeso de jaiba con chile y verduras.',ingredientes:['Jaibas','Chile','Tomate','Cebolla'],pasos:['Hervir jaibas','Preparar caldo','Agregar jaibas']},
  {id:'tamales',nombre:'Tamales de Elote',img:'images/tamales.jpg',descripcion:'Tamales dulces de elote.',ingredientes:['Elotes','Azúcar','Manteca','Hojas de elote'],pasos:['Moler elotes','Mezclar','Cocer al vapor']},
  {id:'cafe',nombre:'Café Lechero',img:'images/cafe.jpg',descripcion:'Café tradicional con leche.',ingredientes:['Café','Leche'],pasos:['Preparar café','Calentar leche','Servir juntos']}
];

function createCard(plato){
  const tpl=document.getElementById('card-template');
  const node=tpl.content.cloneNode(true);
  node.querySelector('.card-img').src=plato.img;
  node.querySelector('.card-img').alt=plato.nombre;
  node.querySelector('.card-title').textContent=plato.nombre;
  node.querySelector('.card-desc').textContent=plato.descripcion;
  node.querySelector('.ver-receta').addEventListener('click',()=>showReceta(plato.id));
  return node;
}

function showReceta(id){
  const p=platos.find(x=>x.id===id);
  const d=document.getElementById('detalle');
  d.innerHTML='';
  d.innerHTML=`<h3>${p.nombre}</h3><p>${p.descripcion}</p>`;
  let ul=document.createElement('ul');
  p.ingredientes.forEach(i=>{let li=document.createElement('li');li.textContent=i;ul.appendChild(li);});
  d.appendChild(document.createElement('h4')).textContent='Ingredientes';
  d.appendChild(ul);
  let ol=document.createElement('ol');
  p.pasos.forEach(i=>{let li=document.createElement('li');li.textContent=i;ol.appendChild(li);});
  d.appendChild(document.createElement('h4')).textContent='Pasos';
  d.appendChild(ol);
  d.scrollIntoView({behavior:'smooth'});
}

function init(){
  const c=document.getElementById('cards');
  platos.forEach(p=>c.appendChild(createCard(p)));
  document.getElementById('contactForm').addEventListener('submit',function(e){
    e.preventDefault();
    const nombre=document.getElementById('nombre').value;
    const email=document.getElementById('email').value;
    const mensaje=document.getElementById('mensaje').value;
    if(nombre && email && mensaje){
      document.getElementById('formMsg').textContent='¡Gracias por contactarnos, '+nombre+'!';
      this.reset();
    } else {
      document.getElementById('formMsg').textContent='Por favor completa todos los campos.';
    }
  });
}

document.addEventListener('DOMContentLoaded',init);
