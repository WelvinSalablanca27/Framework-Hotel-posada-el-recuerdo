import { Modal, Form, Button } from "react-bootstrap";

const ModalEdicionHuesped = ({
    mostrar,
    setMostrar,
    huespedEditado,
    setHuespedEditado,
    guardarEdicion,
}) => {

    const manejarCambio = (e) => {
        const { name, value } = e.target;
        setHuespedEditado((prev) => ({ ...prev, [name]: value }));
    };

    return (
        <Modal backdrop="static" show={mostrar} onHide={() => setMostrar(false)} centered>
            <Modal.Header closeButton>
                <Modal.Title>Editar Huésped</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Form>

                    <Form.Group className="mb-3" controlId="primer_nombre">
                        <Form.Label>Primer Nombre</Form.Label>
                        <Form.Control
                            type="text"
                            name="primer_nombre"
                            value={huespedEditado?.primer_nombre || ""}
                            onChange={manejarCambio}
                            placeholder="Ej: Juan"
                            maxLength={30}
                            required
                            autoFocus
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="segundo_nombre">
                        <Form.Label>Segundo Nombre</Form.Label>
                        <Form.Control
                            type="text"
                            name="segundo_nombre"
                            value={huespedEditado?.segundo_nombre || ""}
                            onChange={manejarCambio}
                            placeholder="Ej: Carlos"
                            maxLength={30}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="primer_apellido">
                        <Form.Label>Primer Apellido</Form.Label>
                        <Form.Control
                            type="text"
                            name="primer_apellido"
                            value={huespedEditado?.primer_apellido || ""}
                            onChange={manejarCambio}
                            placeholder="Ej: Pérez"
                            maxLength={30}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="segundo_apellido">
                        <Form.Label>Segundo Apellido</Form.Label>
                        <Form.Control
                            type="text"
                            name="segundo_apellido"
                            value={huespedEditado?.segundo_apellido || ""}
                            onChange={manejarCambio}
                            placeholder="Ej: López"
                            maxLength={30}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="cedula_pasaporte">
                        <Form.Label>Cédula o Pasaporte</Form.Label>
                        <Form.Control
                            type="text"
                            name="cedula_pasaporte"
                            value={huespedEditado?.cedula_pasaporte || ""}
                            onChange={manejarCambio}
                            placeholder="Ej: 001-000000-0000A"
                            maxLength={30}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3" controlId="lugar_origen">
                        <Form.Label>Lugar de Origen</Form.Label>
                        <Form.Control
                            type="text"
                            name="lugar_origen"
                            value={huespedEditado?.lugar_origen || ""}
                            onChange={manejarCambio}
                            placeholder="Ej: Managua"
                            maxLength={100}
                        />
                    </Form.Group>

                </Form>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={() => setMostrar(false)}>
                    Cancelar
                </Button>

                <Button
                    variant="primary"
                    onClick={guardarEdicion}
                    disabled={!huespedEditado?.primer_nombre || !huespedEditado?.primer_apellido}
                >
                    Guardar Cambios
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default ModalEdicionHuesped;