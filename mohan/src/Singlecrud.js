
import React, { useEffect, useState } from 'react';
import { Table, Button, Modal, ModalBody, ModalFooter, ModalHeader } from 'reactstrap';
import axios from 'axios';


const SingleCrud = () => {
  const [users, setUsers] = useState([]);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [editMode, setEditMode] = useState(false);
  const [editUserId, setEditUserId] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);


  const toggleModal = () => setModalOpen(!modalOpen);


  useEffect(() => {
    fetchUsers();
  }, []);


  const fetchUsers = () => {
    axios
      .get('https://jsonplaceholder.typicode.com/users')
      .then(res => setUsers(res.data))
      .catch(err => console.error(err));
  };


  const handleSaveUser = () => {
    if (!username || !email || !phone) {
      alert('Please enter all fields.');
      return;
    }


    if (users.some(user => user.email === email && user.id !== editUserId)) {
      alert('Email already exists.');
      return;
    }


    if (editMode) {
      updateUser(editUserId);
    } else {
      createUser();
    }


    toggleModal();
  };


  const createUser = () => {
    const newUser = {
      id: users.length ? users[users.length - 1].id + 1 : 1, // manual id
      name: username,
      email: email,
      phone: phone,
    };


    axios
      .post('https://jsonplaceholder.typicode.com/users', newUser)
      .then(res => {
        // add to state manually
        setUsers([...users, newUser]);
        resetForm();
      })
      .catch(err => console.error(err));
  };


  const updateUser = (userId) => {
    const updatedUser = { id: userId, name: username, email: email, phone: phone };


    axios
      .put(`https://jsonplaceholder.typicode.com/users/${userId}`, updatedUser)
      .then(res => {
        // update state manually
        const updatedUsers = users.map(user =>
          user.id === userId ? updatedUser : user
        );
        setUsers(updatedUsers);
        resetForm();
      })
      .catch(err => console.error(err));
  }; 


  const deleteUser = (userId) => {
    axios
      .delete(`https://jsonplaceholder.typicode.com/users/${userId}`)
      .then(() => {
        const updatedUsers = users.filter(user => user.id !== userId);
        setUsers(updatedUsers);
      })
      .catch(err => console.error(err));
  };


  const handleEditUser = (userId) => {
    const selectedUser = users.find(user => user.id === userId);
    if (selectedUser) {
      setUsername(selectedUser.name);
      setEmail(selectedUser.email);
      setPhone(selectedUser.phone);
      setEditMode(true);
      setEditUserId(userId);
      toggleModal();
    }
  };


  const resetForm = () => {
    setUsername('');
    setEmail('');
    setPhone('');
    setEditMode(false);
    setEditUserId(null);
  };


  return (
    <div className="p-3">
      <h2>User CRUD Page</h2>


      {/* User Table */}
      <Table bordered hover responsive>
        <thead className="table-dark">
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th style={{ width: '200px' }}>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length > 0 ? (
            users.map(user => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.phone}</td>
                <td>
                  <Button color="warning" size="sm" onClick={() => handleEditUser(user.id)} className="me-2">
                    Edit
                  </Button>
                  <Button color="danger" size="sm" onClick={() => deleteUser(user.id)}>
                    Delete
                  </Button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" className="text-center">
                No users found
              </td>
            </tr>
          )}
        </tbody>
      </Table>


      {/* Add Button */}
      <Button color="primary" onClick={toggleModal}>
        Add User
      </Button>


      {/* Modal */}
      <Modal isOpen={modalOpen} toggle={toggleModal}>
        <ModalHeader toggle={toggleModal}>{editMode ? 'Edit User' : 'Add User'}</ModalHeader>
        <ModalBody>
          <div className="d-flex flex-column gap-2">
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Name"
              className="form-control"
            />
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email"
              className="form-control"
            />
            <input
              type="text"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="Phone"
              className="form-control"
            />
          </div>
        </ModalBody>
        <ModalFooter>
          <Button color="secondary" onClick={() => { toggleModal(); resetForm(); }}>
            Cancel
          </Button>
          <Button color="primary" onClick={handleSaveUser}>
            {editMode ? 'Update' : 'Save'}
          </Button>
        </ModalFooter>
      </Modal>
    </div>
  );
};


export default SingleCrud;



