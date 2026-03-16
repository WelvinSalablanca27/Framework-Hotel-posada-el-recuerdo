import { useState, useEffect } from "react";
import { Table, Card, Spinner, Button } from "react-bootstrap";
import BotonOrden from "../ordenamiento/BotonOrden";
import Paginacion from "../ordenamiento/Paginacion";

const TablaHuespedes = ({
    huespedes,
    cargando,
    abrirModalEdicion,
    abrirModalEliminar,
    totalElementos,
    elementosPorPagina,
    paginaActual,
    establecerPaginaActual,
}) => {

    const [orden, setOrden] = useState({ campo: "id_huesped", direccion: "asc" });
    const [esMovil, setEsMovil] = useState(window.innerWidth < 768);

    const manejarOrden = (campo) => {

        setOrden((prev) => ({

            campo,
            direccion: prev.campo === campo && prev.direccion === "asc" ? "desc" : "asc"

        }));

    };


    const huespedesOrdenados = [...huespedes].sort((a, b) => {

        const valorA = a[orden.campo];
        const valorB = b[orden.campo];

        if (typeof valorA === "number" && typeof valorB === "number") {

            return orden.direccion === "asc" ? valorA - valorB : valorB - valorA;

        }

        const comparacion = String(valorA).localeCompare(String(valorB));

        return orden.direccion === "asc" ? comparacion : -comparacion;

    });


    useEffect(() => {

        const handleResize = () => setEsMovil(window.innerWidth < 768);
        window.addEventListener("resize", handleResize);

        return () => window.removeEventListener("resize", handleResize);

    }, []);


    if (cargando)

        return (

            <div className="text-center mt-5">
                <Spinner animation="border" />
            </div>

        );


    if (esMovil) {

        return (

            <>

                {huespedesOrdenados.map((huesped) => {

                    const nombreCompleto = `
${huesped.primer_nombre || ""} 
${huesped.segundo_nombre || ""} 
${huesped.primer_apellido || ""} 
${huesped.segundo_apellido || ""}
`.trim().replace(/\s+/g, " ");

                    return (

                        <Card key={huesped.id_huesped}
                            className="mb-3 shadow-sm border-0"
                            style={{ borderRadius: "16px", padding: "15px" }}
                        >

                            <h5 className="fw-bold text-success mb-2">{nombreCompleto}</h5>

                            <p style={{ fontSize: "13px" }}>
                                <strong>ID:</strong> {huesped.id_huesped}
                            </p>

                            <p style={{ fontSize: "13px" }}>
                                <strong>Cédula/Pasaporte:</strong> {huesped.cedula_pasaporte}
                            </p>

                            <p style={{ fontSize: "13px" }}>
                                <strong>Origen:</strong> {huesped.lugar_origen}
                            </p>

                            <div className="d-flex justify-content-between mt-3">

                                <Button
                                    variant="warning"
                                    size="sm"
                                    onClick={() => abrirModalEdicion(huesped)}
                                >
                                    ✏ Editar
                                </Button>

                                <Button
                                    variant="danger"
                                    size="sm"
                                    onClick={() => abrirModalEliminar(huesped)}
                                >
                                    🗑 Eliminar
                                </Button>

                            </div>

                        </Card>

                    );

                })}

                <Paginacion
                    elementosPorPagina={elementosPorPagina}
                    totalElementos={totalElementos}
                    paginaActual={paginaActual}
                    establecerPaginaActual={establecerPaginaActual}
                />

            </>

        );

    } else {

        return (

            <>

                <Table striped bordered hover responsive>

                    <thead>

                        <tr>

                            <BotonOrden campo="id_huesped" orden={orden} manejarOrden={manejarOrden}>
                                ID
                            </BotonOrden>

                            <BotonOrden campo="primer_nombre" orden={orden} manejarOrden={manejarOrden}>
                                Primer Nombre
                            </BotonOrden>

                            <BotonOrden campo="segundo_nombre" orden={orden} manejarOrden={manejarOrden}>
                                Segundo Nombre
                            </BotonOrden>

                            <BotonOrden campo="primer_apellido" orden={orden} manejarOrden={manejarOrden}>
                                Primer Apellido
                            </BotonOrden>

                            <BotonOrden campo="segundo_apellido" orden={orden} manejarOrden={manejarOrden}>
                                Segundo Apellido
                            </BotonOrden>

                            <BotonOrden campo="cedula_pasaporte" orden={orden} manejarOrden={manejarOrden}>
                                Cédula/Pasaporte
                            </BotonOrden>

                            <BotonOrden campo="lugar_origen" orden={orden} manejarOrden={manejarOrden}>
                                Origen
                            </BotonOrden>

                            <th>Acciones</th>

                        </tr>

                    </thead>

                    <tbody>

                        {huespedesOrdenados.map((huesped) => (
                            <tr key={huesped.id_huesped}>

                                <td>{huesped.id_huesped}</td>
                                <td>{huesped.primer_nombre}</td>
                                <td>{huesped.segundo_nombre}</td>
                                <td>{huesped.primer_apellido}</td>
                                <td>{huesped.segundo_apellido}</td>
                                <td>{huesped.cedula_pasaporte}</td>
                                <td>{huesped.lugar_origen}</td>

                                <td>

                                    <Button
                                        variant="outline-warning"
                                        size="sm"
                                        className="me-2"
                                        onClick={() => abrirModalEdicion(huesped)}
                                    >
                                        ✏
                                    </Button>

                                    <Button
                                        variant="outline-danger"
                                        size="sm"
                                        onClick={() => abrirModalEliminar(huesped)}
                                    >
                                        🗑
                                    </Button>

                                </td>

                            </tr>
                        ))}

                    </tbody>

                </Table>

                <Paginacion
                    elementosPorPagina={elementosPorPagina}
                    totalElementos={totalElementos}
                    paginaActual={paginaActual}
                    establecerPaginaActual={establecerPaginaActual}
                />

            </>

        );

    }

};

export default TablaHuespedes;