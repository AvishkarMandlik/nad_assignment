import API from '../services/api';
import Swal from 'sweetalert2';

function MemberTable({ members, refresh, setEditData, setShowModal }) {
  const handleDelete = async (id) => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (result.isConfirmed) {
      await API.delete(`/students/${id}`);
      Swal.fire("Deleted!", "", "success");
      refresh();
    }
  };

  return (
    <table className="table table-bordered">
      <thead>
        <tr>
          <th>Id</th>
          <th>Name</th>
          <th>Email</th>
          <th>Age</th>
          <th>Action</th>
        </tr>
      </thead>

      <tbody>
        {members.map((m) => (
          <tr key={m.id}>
            <td>{m.id}</td>
            <td>{m.name}</td>
            <td>{m.email}</td>
            <td>{m.age}</td>
            <td>
              <button
                className="btn btn-primary btn-sm me-2"
                onClick={() => {
                  setEditData(m);
                  setShowModal(true);
                }}
              >
                ✏️
              </button>

              <button
                className="btn btn-danger btn-sm"
                onClick={() => handleDelete(m.id)}
              >
                🗑
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default MemberTable;