import React, { useState, useEffect } from "react";
import axios from "axios";
import DataTable from "react-data-table-component";
import { apiUrls } from "../Utils/apiConstant";

function UserList() {
  const [alluser, setAlluser] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchAllUser();
  }, []);

  const fetchAllUser = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${apiUrls.Baseurl}${apiUrls.FETCH_ALL_USER}`
      );
      setAlluser(response.data.data);
    } catch (error) {
      console.error("Error fetching users:", error);
      setAlluser([]);
    } finally {
      setLoading(false);
    }
  };

  console.log("alluser", alluser);

  const filteredUsers = alluser.filter((user) => {
    return (
      user.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.phonenumber.toString().includes(searchQuery) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const customStyles = {
    headRow: {
      style: {
        backgroundColor: "#23408b",
        color: "#ffffff",
        // fontWeight: "600",
        fontSize: "14px",
        textTransform: "uppercase",
        letterSpacing: "0.8px",
      },
    },
    headCells: {
      style: {
        border: "none",
      },
    },
    rows: {
      style: {
        fontSize: "14px",
        "&:not(:last-child)": {
          borderBottom: "1px solid #f0f0f0",
        },
      },
    },
    pagination: {
      style: {
        borderTop: "none",
        justifyContent: "center",
        marginTop: "10px",
        fontSize: "14px",
      },
    },
  };

  const columns = [
    {
      name: "S.NO",
      selector: (row, index) => index + 1,
      width: "90px",
      center: true,
      style: {
        fontWeight: "bold",
      },
    },
    {
      name: "User Name",
      selector: (row) => row.userName || "N/A",
      sortable: true,
      cell: (row) => (
        <div className="d-flex align-items-center">
          <div className="ms-2">
            <div className="text-dark">{row.userName || "Unknown"}</div>
          </div>
        </div>
      ),
    },
    {
      name: "Phone",
      selector: (row) => row.phonenumber || "N/A",
      sortable: true,
    },
    {
      name: "Email",
      selector: (row) => row.email || "N/A",
      sortable: true,
      cell: (row) => (
        <span className="" style={{ color: "#23408b" }}>
          {row.email || "N/A"}
        </span>
      ),
    },
  ];

  return (
    <div className="container-fluid user-list-container">
      <div
        className="d-flex justify-content-between align-items-center mb-4"
        style={{
          backgroundColor: "#d3d3d33b",
          padding: "10px",
          borderRadius: "5px",
        }}
      >
        <div>
          <h3
            className="m-0 text-primary poppins-semibold"
            style={{ fontSize: "16px" }}
          >
            <i className="fas fa-users "></i>Users Management
          </h3>
          <p className="" style={{ fontSize: "14px" }}>
            Manage and view all registered users
          </p>
        </div>
        <div
          className="poppins-semibold"
          style={{
            fontSize: "13px",
            backgroundColor: "#23408b",
            color: "white",
            padding: "4px 13px",
            borderRadius: "5px",
          }}
        >
          Total: {alluser.length}
        </div>
      </div>

      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by name, phone, or email..."
          className="form-control"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{
            borderRadius: "5px",
            fontSize: "14px",
            width: "250px",
            marginBottom: "20px",
          }}
        />
      </div>

      {/* Data Table */}
      <div className="card shadow-sm border-0 rounded-3 overflow-hidden">
        <div className="card-body p-0">
          <DataTable
            columns={columns}
            data={filteredUsers}
            pagination
            highlightOnHover
            striped={false}
            responsive
            persistTableHead
            progressPending={loading}
            progressComponent={
              <div className="p-5 text-center text-secondary">
                <div className="spinner-border text-primary mb-2" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mb-0">Loading user data...</p>
              </div>
            }
            noDataComponent={
              <div className="p-5 text-center text-muted">
                <i className="fas fa-user-slash fa-2x mb-3"></i>
                <p className="mb-0">No users found.</p>
              </div>
            }
            defaultSortFieldId={2} // Sort by User Name by default
            customStyles={customStyles}
            className="data-table"
          />
        </div>
      </div>
    </div>
  );
}

export default UserList;
