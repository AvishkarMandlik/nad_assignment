import { useEffect, useState } from 'react';
import API from '../services/api';
import { Modal, Button, Form } from 'react-bootstrap';
import Swal from 'sweetalert2';

function MemberFormModal({ show, handleClose, refresh, editData }) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    age: ''
  });

  useEffect(() => {
    if (editData) {
      setForm(editData);
    } else {
      setForm({ name: '', email: '', age: '' });
    }
  }, [editData]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    if (editData) {
      await API.put(`/students/${editData.id}`, form);
      Swal.fire("Updated!", "", "success");
    } else {
      await API.post('/students', form);
      Swal.fire("Created!", "", "success");
    }

    refresh();
    handleClose();
  };

  return (
    <Modal show={show} onHide={handleClose}>
      <Modal.Header closeButton>
        <Modal.Title>
          {editData ? "Edit Member" : "Add New Member"}
        </Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <Form>
          <Form.Group>
            <Form.Label>Name</Form.Label>
            <Form.Control
              name="name"
              value={form.name}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Email</Form.Label>
            <Form.Control
              name="email"
              value={form.email}
              onChange={handleChange}
            />
          </Form.Group>

          <Form.Group>
            <Form.Label>Age</Form.Label>
            <Form.Control
              name="age"
              value={form.age}
              onChange={handleChange}
            />
          </Form.Group>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button variant="success" onClick={handleSubmit}>
          {editData ? "Update" : "Submit"}
        </Button>
      </Modal.Footer>
    </Modal>
  );
}

export default MemberFormModal;