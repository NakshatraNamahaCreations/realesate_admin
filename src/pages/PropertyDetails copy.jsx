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

  console.log("property", property);

  return (
    <Container className="mt-4">
      <Row>
        <Col md={12}>
          <h3
            className="text-primary poppins-semibold"
            style={{ fontSize: "16px" }}
          >
            <FaHome /> Property Details
          </h3>
        </Col>
      </Row>

      {/* Property Card */}
      <Row>
        {/* <Col md={8}> */}
        <Card className="mb-4 shadow-sm border-0 rounded-3">
          <Card.Body>
            <h5
              className="text-dark poppins-semibold"
              style={{ fontSize: "18px" }}
            >
              {property.address}
              <Badge pill bg="info" className="ms-2">
                {property.propertytype}
              </Badge>
            </h5>
            <p style={{ fontSize: "15px" }}>
              <FaMapMarkerAlt /> {property.city}
            </p>
            <p className="text-muted" style={{ fontSize: "14px" }}>
              <FaDollarSign /> ${property.expect_price}
            </p>

            {/* Images Carousel */}
            <Carousel>
              {property.propertyimage.map((image, index) => (
                <Carousel.Item key={index}>
                  <img
                    className=""
                    src={`http://localhost:8001/sellproperty/${image
                      .split("\\")
                      .pop()}`}
                    alt={`Property image ${index + 1}`}
                    style={{
                      height: "100px",
                      objectFit: "cover",
                      width: "100px",
                    }}
                  />
                </Carousel.Item>
              ))}
            </Carousel>
          </Card.Body>
        </Card>
        {/* </Col> */}

        {/* <Col md={4}> */}
        <Card className="shadow-sm border-0 rounded-3">
          <Card.Body>
            <h5
              className="text-dark poppins-semibold"
              style={{ fontSize: "16px" }}
            >
              Property Details
            </h5>
            <ListGroup variant="flush">
              <ListGroup.Item>
                <FaBed /> <strong>Bedrooms:</strong> {property.bedrooms}
              </ListGroup.Item>
              <ListGroup.Item>
                <FaBath /> <strong>Bathrooms:</strong> {property.bathrooms}
              </ListGroup.Item>
              <ListGroup.Item>
                <FaMapMarkerAlt /> <strong>Landmark:</strong>{" "}
                {property.landmark}
              </ListGroup.Item>
              <ListGroup.Item>
                <FaRegHeart /> <strong>Favorite:</strong>{" "}
                {property.favorite ? "Yes" : "No"}
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Furnishing:</strong> {property.furnishing}
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Floor No:</strong> {property.floor_no}
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Possession Status:</strong> {property.possessionstatus}
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Approval Authority:</strong>{" "}
                {property.approvalauthority}
              </ListGroup.Item>
              <ListGroup.Item>
                <strong>Type:</strong> {property.residentialtype}
              </ListGroup.Item>
            </ListGroup>
          </Card.Body>
        </Card>
        {/* </Col> */}
      </Row>

      {/* Nearby Places */}
      <Row>
        <Col md={12}>
          <Card className="mb-4 shadow-sm border-0 rounded-3">
            <Card.Body>
              <h5
                className="text-dark poppins-semibold"
                style={{ fontSize: "16px" }}
              >
                Nearby Places
              </h5>
              <ListGroup variant="flush">
                {property.nearbyplace.map((place, index) => (
                  <ListGroup.Item key={index}>
                    <strong>{place.category}</strong>: {place.place_name}{" "}
                    (Distance: {place.distance} km)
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
