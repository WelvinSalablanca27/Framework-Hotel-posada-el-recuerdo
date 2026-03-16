import React from "react";
import { Modal, Button, Form } from "react-bootstrap";

const ModalRegistroHuesped = ({
    mostrarModal,
    setMostrarModal,
    nuevoHuesped,
    manejarCambioInput,
    agregarHuesped
}) => {

    return (

        <Modal show={mostrarModal} onHide={() => setMostrarModal(false)} centered>

            <Modal.Header closeButton>
                <Modal.Title>Registrar Huésped</Modal.Title>
            </Modal.Header>

            <Modal.Body>

                <Form>

                    <Form.Group className="mb-3">
                        <Form.Label>Primer Nombre</Form.Label>
                        <Form.Control
                            type="text"
                            name="primer_nombre"
                            value={nuevoHuesped.primer_nombre}
                            onChange={manejarCambioInput}
                            className="form-control form-control-lg"
                            placeholder="Ej: Juan"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Segundo Nombre</Form.Label>
                        <Form.Control
                            type="text"
                            name="segundo_nombre"
                            value={nuevoHuesped.segundo_nombre}
                            onChange={manejarCambioInput}
                            className="form-control form-control-lg"
                            placeholder="Ej: Carlos"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Primer Apellido</Form.Label>
                        <Form.Control
                            type="text"
                            name="primer_apellido"
                            value={nuevoHuesped.primer_apellido}
                            onChange={manejarCambioInput}
                            className="form-control form-control-lg"
                            placeholder="Ej: Pérez"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Segundo Apellido</Form.Label>
                        <Form.Control
                            type="text"
                            name="segundo_apellido"
                            value={nuevoHuesped.segundo_apellido}
                            onChange={manejarCambioInput}
                            className="form-control form-control-lg"
                            placeholder="Ej: Gómez"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Cédula o Pasaporte</Form.Label>
                        <Form.Control
                            type="text"
                            name="cedula_pasaporte"
                            value={nuevoHuesped.cedula_pasaporte}
                            onChange={manejarCambioInput}
                            className="form-control form-control-lg"
                            placeholder="Ej: 001-123456-0000A"
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Lugar de Origen</Form.Label>
                        <Form.Control
                            type="text"
                            name="lugar_origen"
                            value={nuevoHuesped.lugar_origen}
                            onChange={manejarCambioInput}
                            className="form-control form-control-lg"
                            placeholder="Ej: Managua"
                        />
                    </Form.Group>

                </Form>

            </Modal.Body>

            <Modal.Footer>

                <Button
                    variant="secondary"
                    onClick={() => setMostrarModal(false)}
                >
                    Cancelar
                </Button>

                <Button
                    className="color-boton-registro w-100"
                    onClick={agregarHuesped}
                >
                    Guardar Huésped
                </Button>

            </Modal.Footer>

        </Modal>

    );

};

export default ModalRegistroHuesped;