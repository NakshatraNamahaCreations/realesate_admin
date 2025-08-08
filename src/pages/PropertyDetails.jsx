import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { apiUrls } from "../Utils/apiConstant";
import {
  FaBed,
  FaBath,
  FaMapMarkerAlt,
  FaDollarSign,
  FaRegHeart,
  FaHome,
} from "react-icons/fa";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Carousel,
  Badge,
  ListGroup,
} from "react-bootstrap";

function PropertyDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProperty = async () => {
      try {
        setLoading(true);
        const response = await axios.get(
          `${apiUrls.Baseurl}${apiUrls.FETCH_ALL_PROPERTY}/${id}`
        );
        setProperty(response.data);
      } catch (err) {
        console.error("Error fetching property:", err);
        setError("Failed to load property details.");
      } finally {
        setLoading(false);
      }
    };
    fetchProperty();
  }, [id]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;

  return (
    <Container className="mt-4">
      <Row className="mb-4">
        <Col md={12}>
          <h3
            className="text-primary poppins-semibold"
            style={{ fontSize: "17px" }}
          >
            <FaHome /> Property Details
          </h3>
        </Col>
      </Row>

      {/* Property Card */}
      <Row>
        <Col md={6}>
          <Card className="mb-4 shadow-sm border-0 rounded-3">
            <Card.Body>
              <h5
                className="text-dark poppins-semibold"
                style={{ fontSize: "15px" }}
              >
                {property.address}{" "}
                <Badge pill bg="info" className="ms-2">
                  {property.propertytype}
                </Badge>
              </h5>
              <p style={{ fontSize: "14px" }}>
                <FaMapMarkerAlt /> {property.city}
              </p>
              <p className="text-muted" style={{ fontSize: "14px" }}>
                <FaDollarSign />{" "}
                <span className="poppins-bold" style={{ color: "green" }}>
                  ₹{property.expect_price}
                </span>
              </p>

              <div style={{ fontSize: "14px", color: "red" }}>
                {property.customerName}
              </div>
              <div className="mb-2" style={{ fontSize: "14px", color: "red" }}>
                {property.customerNumber}
              </div>

              {/* Images Carousel */}
              <Carousel>
                {property.propertyimage.map((image, index) => (
                  <Carousel.Item key={index}>
                    <img
                      className="d-block w-100"
                      src={`https://api.30forty.in/sellproperty/${image
                        .split("\\")
                        .pop()}`}
                      alt={`Property image ${index + 1}`}
                      style={{
                        height: "360px",
                        objectFit: "cover",
                      }}
                    />
                  </Carousel.Item>
                ))}
              </Carousel>
            </Card.Body>
          </Card>
        </Col>

        {/* Property Details */}
        <Col md={6}>
          <Card className="shadow-sm border-0 rounded-3">
            <Card.Body>
              <h5
                className="text-dark poppins-semibold"
                style={{ fontSize: "15px" }}
              >
                Property Details
              </h5>
              <ListGroup variant="flush">
                <ListGroup.Item>
                  <span className="lefttext">Bedrooms:</span>{" "}
                  {property.bedrooms}
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="lefttext">Bathrooms:</span>{" "}
                  {property.bathrooms}
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="lefttext">Landmark:</span>{" "}
                  {property.landmark}
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="lefttext">Favorite:</span>{" "}
                  {property.favorite ? "Yes" : "No"}
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="lefttext">Furnishing:</span>{" "}
                  {property.furnishing}
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="lefttext">Floor No:</span>{" "}
                  {property.floor_no}
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="lefttext">Possession Status:</span>{" "}
                  {property.possessionstatus}
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="lefttext">Approval Authority:</span>{" "}
                  {property.approvalauthority}
                </ListGroup.Item>
                <ListGroup.Item>
                  <span className="lefttext">Type:</span>{" "}
                  {property.residentialtype}
                </ListGroup.Item>
              </ListGroup>
            </Card.Body>
          </Card>

          <Card className="mb-4 shadow-sm border-0 rounded-3">
            <Card.Body>
              <h5
                className="text-dark poppins-medium"
                style={{ fontSize: "16px" }}
              >
                Nearby Places
              </h5>
              <ListGroup variant="flush">
                {property.nearbyplace.map((place, index) => (
                  <ListGroup.Item key={index}>
                    <span className="lefttext">{place.category}</span>:{" "}
                    {place.place_name} (Distance: {place.distance} km)
                  </ListGroup.Item>
                ))}
              </ListGroup>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
}

export default PropertyDetails;
