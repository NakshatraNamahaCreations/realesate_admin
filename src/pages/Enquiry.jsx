import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import DataTable from "react-data-table-component";
import { apiUrls } from "../Utils/apiConstant";
import { FaEye } from "react-icons/fa";

function Enquiry() {
  const [allproperty, setAllproperty] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchAllProperties();
  }, []);

  const fetchAllProperties = async () => {
    try {
      setLoading(true);
      const response = await axios.get(
        `${apiUrls.Baseurl}${apiUrls.FETCH_ACCEPT_ENQUIRY}`
      );
      setAllproperty(response.data.data || []);
    } catch (error) {
      console.error("Error fetching properties:", error);
      setAllproperty([]);
    } finally {
      setLoading(false);
    }
  };

  const filteredProperties = allproperty.filter((property) => {
    const query = searchQuery.toLowerCase();
    return (
      property.propertyId.customerName?.toLowerCase().includes(query) ||
      property.propertyId.customerNumber?.toString().includes(query) ||
      property.propertyId.city?.toLowerCase().includes(query) ||
      property.propertyId.address?.toLowerCase().includes(query) ||
      property.propertyId.propertytype?.toLowerCase().includes(query)
    );
  });

  console.log("filteredProperties", filteredProperties);

  const customStyles = {
    headRow: {
      style: {
        backgroundColor: "#23408b",
        color: "#ffffff",
        fontSize: "14px",
        textTransform: "uppercase",
        letterSpacing: "0.8px",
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

  // const columns = [
  //   {
  //     name: "S.NO",
  //     selector: (row, index) => index + 1,
  //     width: "90px",
  //     center: true,
  //     style: { fontWeight: "bold" },
  //   },
  //   {
  //     name: "Customer Name",
  //     selector: (row) => row.phoneNumber || "N/A",
  //     sortable: true,
  //     wrap: true,
  //     minWidth: "200px",
  //     cell: (row) => (
  //       <div
  //         className="d-flex align-items-center"
  //         onClick={() => navigate(`/property/${row._id}`)}
  //         style={{ cursor: "pointer", color: "#23408b" }}
  //       >
  //         <div className="ms-2">
  //           <div className="text-dark">{row.userName || "Unknown"}</div>
  //         </div>
  //       </div>
  //     ),
  //   },
  //   {
  //     name: "Customer Number",
  //     selector: (row) => row.phoneNumber || "N/A",
  //     sortable: true,
  //   },
  //   {
  //     name: "Status",
  //     selector: (row) => row.accepted || "N/A",
  //     sortable: true,
  //     cell: (row) => (
  //       <div style={{ color: "#23408b" }}>{row.accepted || "N/A"}</div>
  //     ),
  //   },

  //   {
  //     name: "Price",
  //     selector: (row) => row.propertyId.expect_price || "N/A",
  //     sortable: true,
  //     cell: (row) => (
  //       <span style={{ color: "#23408b" }}>
  //         ₹{row.propertyId.expect_price || "N/A"}
  //       </span>
  //     ),
  //   },
  //   {
  //     name: "Property Type",
  //     selector: (row) => row.propertyId.propertytype || "N/A",
  //     sortable: true,
  //     cell: (row) => (
  //       <div style={{ color: "#23408b" }}>
  //         {row.propertyId.propertytype || "N/A"}
  //       </div>
  //     ),
  //   },

  //   {
  //     name: "Action",
  //     width: "100px",
  //     center: true,
  //     cell: (row) => (
  //       <div
  //         onClick={() => navigate(`/property/${row.propertyId._id}`)}
  //         style={{ cursor: "pointer" }}
  //         title="View Details"
  //       >
  //         <FaEye />
  //       </div>
  //     ),
  //   },
  // ];

  const columns = [
    {
      name: "S.NO",
      selector: (row, index) => index + 1,
      width: "90px",
      center: true,
      style: { fontWeight: "bold" },
    },
    {
      name: "Customer Name",
      selector: (row) => row.phoneNumber || "N/A",
      sortable: true,
      wrap: true,
      minWidth: "200px",
      cell: (row) => (
        <div
          className="d-flex align-items-center"
          onClick={() => navigate(`/property/${row._id}`)}
          style={{ cursor: "pointer", color: "#23408b" }}
        >
          <div className="ms-2">
            <div className="text-dark">{row.userName || "Unknown"}</div>
          </div>
        </div>
      ),
    },
    {
      name: "Customer Number",
      selector: (row) => row.phoneNumber || "N/A",
      sortable: true,
    },
    {
      name: "Status",
      selector: (row) => row.accepted || "N/A",
      sortable: true,
      cell: (row) => (
        <div style={{ color: row.accepted ? "green" : "red" }}>
          {row.accepted ? "Accepted" : "Rejected"}
        </div>
      ),
    },
    {
      name: "Price",
      selector: (row) => row.propertyId.expect_price || "N/A",
      sortable: true,
      cell: (row) => (
        <span style={{ color: "#23408b" }}>
          ₹{row.propertyId.expect_price || "N/A"}
        </span>
      ),
    },
    {
      name: "Property Type",
      selector: (row) => row.propertyId.propertytype || "N/A",
      sortable: true,
      cell: (row) => (
        <div style={{ color: "#23408b" }}>
          {row.propertyId.propertytype || "N/A"}
        </div>
      ),
    },
    {
      name: "Action",
      width: "100px",
      center: true,
      cell: (row) => (
        <div
          onClick={() => navigate(`/property/${row.propertyId._id}`)}
          style={{ cursor: "pointer" }}
          title="View Details"
        >
          <FaEye />
        </div>
      ),
    },
  ];

  console.log("allproperty", allproperty);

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
            <i className="fas fa-building"></i> Enquiry Management
          </h3>
          <p style={{ fontSize: "14px" }}>Manage and view all properties</p>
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
          Total: {allproperty.length}
        </div>
      </div>

      <div className="mb-3">
        <input
          type="text"
          placeholder="Search by customer name, number, city, address, or property type..."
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
            data={filteredProperties} // Use filtered properties instead of allproperties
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
                <p className="mb-0">Loading properties...</p>
              </div>
            }
            noDataComponent={
              <div className="p-5 text-center text-muted">
                <i className="fas fa-building-slash fa-2x mb-3"></i>
                <p className="mb-0">No properties found.</p>
              </div>
            }
            customStyles={customStyles}
            className="data-table"
          />
        </div>
      </div>
    </div>
  );
}

export default Enquiry;
