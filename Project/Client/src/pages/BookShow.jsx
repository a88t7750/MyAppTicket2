import React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getallshowbyid } from "../calls/showCall";
import { useEffect } from "react";
import { useState } from "react";
import { Button, Card, Divider, Typography, Space, message } from "antd";
import moment from "moment";
import { createCheckoutSession } from "../calls/bookingCalls";
import { useSelector } from "react-redux";

function BookShow() {
  const { Title, Text } = Typography;
  const [show, setShow] = useState(null);
  const [rows, setRows] = useState(0);
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const [selectedSeats, setSelectedSeats] = useState([]);
  const columns = 15;

  const {userData} = useSelector(state=>state.user)
  const navigate = useNavigate()
  console.log("user data ",userData)
  async function getbookshow() {
    const response = await getallshowbyid({ showId: id });
    setShow(response.data);
    const totalseats = response.data.totalseats;
    setRows(Math.ceil(totalseats / columns));
  }
  console.log("bookshow ", show);

  function isSeatBooked(seatnumber) {
    return show?.bookedSeats.includes(seatnumber) || false;
  }
  function isSeatSelected(seatnumber) {
    return selectedSeats.includes(seatnumber) || false;
  }

  function handleSeats(seatnumber) {
    if (isSeatBooked(seatnumber)) {
      return;
    }
    if (isSeatSelected(seatnumber)) {
      setSelectedSeats(selectedSeats.filter((seats) => seats !== seatnumber));
    } else {
      setSelectedSeats([...selectedSeats, seatnumber]);
    }
    console.log("hello");
  }
  console.log("selected seats ", selectedSeats);
  function getStyle(seatnumber) {
    if (isSeatBooked(seatnumber)) {
      return {
        backgroundColor: "#d9d9d9",
        cursor: "not-allowed",
        color: "#8c8c8c",
      };
    }
    if (isSeatSelected(seatnumber)) {
      return {
        backgroundColor: "#1890ff",
        color: "white",
        cursor: "pointer",
      };
    } else {
      return {
        backgroundColor: "#f0f0f0",
        cursor: "pointer",
      };
    }
  }
  async function handleBooking() {
    if (selectedSeats.length === 0) {
      message.warning("Please select seats at least one");
      return;
    }
    if (!userData || !userData._id) {
      message.error("Please login to book tickets");
      navigate("/login");
      return;
    }
    setLoading(true);

    try {
      const response = await createCheckoutSession({
        amount: totalPrice,
        userId: userData._id,
        showId: show._id,
        seats: selectedSeats,
        customerName: userData.name || "",
        customerEmail: userData.email || "",
      });
      if (response.success && response.data.url) {
        window.location.href = response.data.url;
      } else {
        message.error(response.message || "Failed to initiate payment");
        setLoading(false);
      }
    } catch (error) {
      console.error("Error in booking:", error);
      message.error("Failed to initiate payment");
      setLoading(false);
    }
  }

  useEffect(() => {
    getbookshow();
  }, [id]);
  let totalPrice = selectedSeats.length * show?.ticketprice;
  if (!show) {
    return<div style={{ padding: 20 }}>Loading...</div>;
  }
  return (
    <div style={{ padding: 20, maxWidth: 1300, margin: "0 auto" }}>
      <Card>
        <div style={{ marginBottom: "24" }}>
          <Title level={2}>{show.movie.title}</Title>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div>
              <Text strong>Theatre : </Text>
              <Text>{show.theatre.name || "N/A"}</Text>
            </div>
            <div>
              <Text strong>Address : </Text>
              <Text>{show.theatre.address || "N/A"}</Text>
            </div>
            <div>
              <Text strong>Date : </Text>
              <Text>{moment(show.date).format("MMMM DD, YYYY") || "N/A"}</Text>
            </div>
            <div>
              <Text strong>Time : </Text>
              <Text>
                {moment(show.time, "hh-mm").format("HH:mm A") || "N/A"}
              </Text>
            </div>
            <div>
              <Text strong>Price Per Ticket : </Text>
              <Text>₹ {show.ticketprice || "N/A"}</Text>
            </div>
          </div>
        </div>
        <Divider />
        <div
          style={{
            textAlign: "center",
            marginBottom: 30,
            padding: "10px 0",
            backgroundColor: "#f0f0f0",
            borderRadius: 4,
          }}
        >
          <Text strong style={{ fontSize: "16px" }}>
            SCREEN
          </Text>
        </div>
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: `repeat(${columns}, 50px)`,
              gap: 8,
              marginBottom: 20,
              justifyContent: "center",
            }}
          >
            {Array.from({ length: show.totalseats }, (_, index) => {
              const seatnumber = index + 1;
              return (
                <Button
                  onClick={() => handleSeats(seatnumber)}
                  style={{
                    ...getStyle(seatnumber),
                    height: 40,
                    minWidth: 40,
                    padding: 0,
                    border: "1px solid #d9d9d9",
                  }}
                >
                  {seatnumber}
                </Button>
              );
            })}
          </div>
        </div>
        <div style={{ marginBottom: 24, textAlign: "center" }}>
          <Space size="large">
            <Space>
              <div
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: "#f0f0f0",
                  border: "1px solid #d9d9d9",
                }}
              />
              <Text>Available</Text>
            </Space>
            <Space>
              <div
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: "#1890ff",
                }}
              />
              <Text>Selected</Text>
            </Space>
            <Space>
              <div
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: "#d9d9d9",
                }}
              />
              <Text>Booked</Text>
            </Space>
          </Space>
        </div>
        <Divider />
        <div style={{ marginBottom: 24 }}>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 16,
              width: "100%",
            }}
          >
            <div>
              <Text strong>Selected Seats: </Text>
              <Text>
                {selectedSeats.length > 0
                  ? selectedSeats.sort((a, b) => a - b).join(", ")
                  : "None"}
              </Text>
            </div>
            <div>
              <Text strong>Total Seats: </Text>
              <Text>{show.totalseats || 0}</Text>
            </div>
            <div>
              <Text strong>Total Price: </Text>
              <Text style={{ fontSize: 18, color: "#1890ff" }}>
                ₹{totalPrice}
              </Text>
            </div>
          </div>
        </div>
        <Button
          type="primary"
          size="large"
          block
          onClick={handleBooking}
          disabled={selectedSeats.length === 0 || loading}
          loading={loading}
          style={{ height: 50, fontSize: 16 }}
        >
          {loading ? "Processing..." : "Pay with Stripe"}
        </Button>
      </Card>
    </div>
  );
}

export default BookShow;
