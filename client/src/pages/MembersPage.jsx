import { useEffect, useState } from 'react';
import API from '../services/api';
import MemberFormModal from '../components/MemberFormModal';
import MemberTable from '../components/MemberTable';

function MembersPage() {
  const [members, setMembers] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editData, setEditData] = useState(null);

  const [page, setPage] = useState(1);
  const [limit] = useState(5);
  const [total, setTotal] = useState(0);

  const [search, setSearch] = useState('');

  const fetchMembers = async () => {
    const res = await API.get(
      `/students?page=${page}&limit=${limit}&search=${search}`
    );

    setMembers(res.data.data);
    setTotal(res.data.total);
  };

  useEffect(() => {
    fetchMembers();
  }, [page, search]);

  const totalPages = Math.ceil(total / limit);

  return (
    <div className="container mt-4">
      <h4>All Members</h4>

      <div className="d-flex justify-content-between mb-3">
        <input
          className="form-control w-25"
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setPage(1);
            setSearch(e.target.value);
          }}
        />

        <button
          className="btn btn-success"
          onClick={() => {
            setEditData(null);
            setShowModal(true);
          }}
        >
          Add New Member
        </button>
      </div>

      <MemberTable
        members={members}
        refresh={fetchMembers}
        setEditData={setEditData}
        setShowModal={setShowModal}
      />

      {/* Pagination */}
      <div className="d-flex justify-content-between align-items-center">
        <p>
          Page {page} of {totalPages}
        </p>

        <div>
          <button
            className="btn btn-secondary me-2"
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
          >
            Previous
          </button>

          <button
            className="btn btn-secondary"
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
          >
            Next
          </button>
        </div>
      </div>

      <MemberFormModal
        show={showModal}
        handleClose={() => setShowModal(false)}
        refresh={fetchMembers}
        editData={editData}
      />
    </div>
  );
}

export default MembersPage;