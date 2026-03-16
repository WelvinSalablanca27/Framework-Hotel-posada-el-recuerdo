import { useEffect, useState } from "react";
import { Container, Col, Row, Button } from "react-bootstrap";

import CuadroBusquedas from "../components/busquedas/CuadroBusquedas";
import TablaHuespedes from "../components/Huesped/TablaHuespedes";
import ModalRegistroHuesped from "../components/Huesped/ModalRegistroHuesped";
import ModalEdicionHuesped from "../components/Huesped/ModalEdicionHuesped";
import ModalEliminarHuesped from "../components/Huesped/ModalEliminarHuesped";

const fondoHotel =
"https://i.pinimg.com/736x/78/1b/e6/781be628f92f177e90c4f879374fb931.jpg";

const Huesped = () => {

const [huespedes, setHuespedes] = useState([]);
const [huespedesFiltrados, setHuespedesFiltrados] = useState([]);
const [cargando, setCargando] = useState(true);
const [textoBusqueda, setTextoBusqueda] = useState("");

const [nuevoHuesped, setNuevoHuesped] = useState({
primer_nombre:"",
segundo_nombre:"",
primer_apellido:"",
segundo_apellido:"",
cedula_pasaporte:"",
lugar_origen:""
});

const [huespedEditado,setHuespedEditado] = useState(null);
const [huespedEliminar,setHuespedEliminar] = useState(null);

const [mostrarModal,setMostrarModal] = useState(false);
const [mostrarModalEdicion,setMostrarModalEdicion] = useState(false);
const [mostrarModalEliminar,setMostrarModalEliminar] = useState(false);


const obtenerHuespedes = async () => {

try{

const respuesta = await fetch("http://localhost:3001/api/huespedes");
const datos = await respuesta.json();

setHuespedes(datos);
setHuespedesFiltrados(datos);
setCargando(false);

}catch(error){
console.error(error);
setCargando(false);
}

};

useEffect(()=>{
obtenerHuespedes();
},[]);



const manejarCambioBusqueda = (e)=>{

const texto = e.target.value.toLowerCase();
setTextoBusqueda(texto);

const filtrados = huespedes.filter((h)=>

h.primer_nombre.toLowerCase().includes(texto) ||
h.primer_apellido.toLowerCase().includes(texto)

);

setHuespedesFiltrados(filtrados);

};



const manejarCambioInput = (e)=>{

const {name,value} = e.target;

setNuevoHuesped((prev)=>({

...prev,
[name]:value

}));

};



const agregarHuesped = async ()=>{

try{

const respuesta = await fetch("http://localhost:3001/api/registrarHuesped",{

method:"POST",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(nuevoHuesped)

});

if(!respuesta.ok) throw new Error("Error");

setMostrarModal(false);

setNuevoHuesped({

primer_nombre:"",
segundo_nombre:"",
primer_apellido:"",
segundo_apellido:"",
cedula_pasaporte:"",
lugar_origen:""

});

obtenerHuespedes();

}catch(error){

console.error(error);

}

};



const abrirModalEdicion = (huesped)=>{

setHuespedEditado(huesped);
setMostrarModalEdicion(true);

};



const guardarEdicion = async ()=>{

try{

const respuesta = await fetch(`http://localhost:3001/api/actualizarHuesped/${huespedEditado.id_huesped}`,{

method:"PATCH",
headers:{"Content-Type":"application/json"},
body:JSON.stringify(huespedEditado)

});

if(!respuesta.ok) throw new Error("Error");

setMostrarModalEdicion(false);

obtenerHuespedes();

}catch(error){

console.error(error);

}

};



const abrirModalEliminar = (huesped)=>{

setHuespedEliminar(huesped);
setMostrarModalEliminar(true);

};



const confirmarEliminacion = async ()=>{

try{

const respuesta = await fetch(`http://localhost:3001/api/eliminarHuesped/${huespedEliminar.id_huesped}`,{

method:"DELETE"

});

if(!respuesta.ok) throw new Error("Error");

setMostrarModalEliminar(false);

obtenerHuespedes();

}catch(error){

console.error(error);

}

};



return(

<div
style={{
backgroundImage:`url(${fondoHotel})`,
backgroundSize:"cover",
minHeight:"100vh"
}}
>

<Container className="pt-5">

<h4 className="text-center mb-4">Gestión de Huespedes</h4>

<Row className="mb-3">

<Col lg={7}>

<CuadroBusquedas
textoBusqueda={textoBusqueda}
manejarCambioBusqueda={manejarCambioBusqueda}
/>

</Col>

<Col className="text-end">

<Button variant="success" onClick={()=>setMostrarModal(true)}>
Nuevo Huesped
</Button>

</Col>

</Row>

<TablaHuespedes
huespedes={huespedesFiltrados}
cargando={cargando}
abrirModalEdicion={abrirModalEdicion}
abrirModalEliminar={abrirModalEliminar}
/>


<ModalRegistroHuesped
mostrarModal={mostrarModal}
setMostrarModal={setMostrarModal}
nuevoHuesped={nuevoHuesped}
manejarCambioInput={manejarCambioInput}
agregarHuesped={agregarHuesped}
/>


<ModalEdicionHuesped
mostrar={mostrarModalEdicion}
setMostrar={setMostrarModalEdicion}
huespedEditado={huespedEditado}
setHuespedEditado={setHuespedEditado}
guardarEdicion={guardarEdicion}
/>


<ModalEliminarHuesped
mostrar={mostrarModalEliminar}
setMostrar={setMostrarModalEliminar}
huesped={huespedEliminar}
confirmarEliminacion={confirmarEliminacion}
/>

</Container>

</div>

);

};

export default Huesped;