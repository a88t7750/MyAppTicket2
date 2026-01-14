import {
  Button,
  Col,
  Form,
  Input,
  message,
  Modal,
  Row,
  Select,
  Table,
} from "antd";
import {
  ArrowLeftOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import React from "react";
import { useState } from "react";
import { addshow, getallshow } from "../../calls/showCall";
import { useEffect } from "react";
import { getallmovies } from "../../calls/movieCalls";
import moment from "moment";

function Showmodal({ isShowModalOpen, setisShowModalOpen,selectedTheatre }) {
  const [view, setView] = useState("table");
  const [movie, setMovie] = useState([]);
  const [show,setShow] = useState([])
console.log("show ",show)
  async function onFinish(values) {
    // console.log("values ",values)

    try {
      const response = await addshow({...values,theatre:selectedTheatre._id});
      if (response.success) {
        message.success(response.message);
      } else {
        message.error(response.message);
      }
    } catch (error) {
      console.log(error);
    }
  }

  async function getdata() {
    const allmovies = await getallmovies();
    console.log("allmovies ", allmovies.data);
    setMovie(allmovies.data);

    const allshow = await getallshow({theatreId:selectedTheatre._id})
    console.log("all show ",allshow)
    setShow(allshow.data)
  }

  const tableheadings = [
    {
      title: "Show Name",
      dataIndex: "name"
    },
    {
      title: "Show Date",
      dataIndex:"date",
      render:(text,data)=>{
        return moment(data.date).format('DD-MM-YYYY')
      }
    },
    {
      title: "Show Time",
      dataIndex: "time",
      render:(text,data)=>{
        return moment(data.time,"HH:mm").format('hh:mm A')
      }
    },
    {
      title: "Movie",
      dataIndex: "movie",
      render:(text,data)=>{
        return data.movie.title
      }
    },
    {
      title: "Theatre",
      dataIndex: "theatre",
      render:(text,data)=>{
        return data.theatre.name+" "+data.theatre.address
      }
    },
    {
      title: "Total Seats",
      dataIndex : "totalseats"
    },
    {
      title: "Ticket Price",
      dataIndex:"ticketprice"
    },
    // {
    //     title:"Available Seats",
    // }
  ];

  useEffect(() => {
    getdata();
  }, []);

  return (
    <>
      <Modal
        open={isShowModalOpen}
        width={1200}
        onCancel={() => setisShowModalOpen(false)}
        footer={null}
      >
        {view == "table" && (
          <div
            style={{
              display: "flex",
              justifyContent: "end",
              marginRight: "40px",
            }}
          >
            <Button type="primary" onClick={() => setView("form")}>
              Add Shows
            </Button>
          </div>
        )}

        {view == "table" ? (
          <Table dataSource={show} columns={tableheadings} />
        ) : (
          <Form style={{ margin: "30px" }} onFinish={onFinish}>
            <Row
              gutter={{
                xs: 6,
                sm: 10,
                md: 12,
                lg: 14,
              }}
            >
              <Col span={24}>
                <Row
                  gutter={{
                    xs: 6,
                    sm: 10,
                    md: 12,
                    lg: 14,
                  }}
                >
                  <Col span={8}>
                    <Form.Item
                      label="Show Name"
                      htmlFor="name"
                      name="name"
                      className="d-block"
                      rules={[
                        { required: true, message: "Show Name is required!" },
                      ]}
                    >
                      <Input
                        type="text"
                        id="name"
                        placeholder="Enter the show name"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label="Show Date"
                      htmlFor="date"
                      name="date"
                      className="d-block"
                      rules={[
                        { required: true, message: "Show Date is required!" },
                      ]}
                    >
                      <Input
                        type="date"
                        id="date"
                        placeholder="Enter the Date"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label="Show Timing"
                      htmlFor="time"
                      name="time"
                      className="d-block"
                      rules={[
                        { required: true, message: "Show Time is required!" },
                      ]}
                    >
                      <Input
                        type="time"
                        id="time"
                        placeholder="Enter the Show Time"
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
              <Col span={24}>
                <Row
                  gutter={{
                    xs: 6,
                    sm: 10,
                    md: 12,
                    lg: 16,
                  }}
                >
                  <Col span={8}>
                    <Form.Item
                      label="Select the Movie"
                      htmlFor="movie"
                      name="movie"
                      className="d-block"
                      rules={[
                        { required: true, message: "Movie  is required!" },
                      ]}
                    >
                      <Select
                        id="movie"
                        placeholder="Select movie"
                        options={movie.map((moviedata) => {
                          return {
                            label: moviedata.title,
                            value: moviedata._id,
                            key: moviedata._id,
                          };
                        })}
                      />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label="Ticket Price"
                      htmlFor="ticketprice"
                      name="ticketprice"
                      className="d-block"
                      rules={[
                        {
                          required: true,
                          message: "Ticket Price  is required!",
                        },
                      ]}
                    >
                      <Input
                        id="ticketprice"
                        type="Number"
                        placeholder="Enter the Ticket Price"
                      />
                    </Form.Item>
                  </Col>
                  <Col span={8}>
                    <Form.Item
                      label="Total Seats"
                      htmlFor="totalseats"
                      name="totalseats"
                      className="d-block"
                      rules={[
                        {
                          required: true,
                          message: "Total Seats  is required!",
                        },
                      ]}
                    >
                      <Input
                        id="totalseats"
                        type="Number"
                        placeholder="Enter the Total Seats"
                      />
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
              <Col span={24}>
                <Row
                  gutter={{
                    xs: 6,
                    sm: 10,
                    md: 12,
                    lg: 16,
                  }}
                  style={{ display: "flex", justifyContent: "end" }}
                >
                  <Button
                    style={{ marginRight: "20px" }}
                    onClick={() => setView("table")}
                  >
                    <ArrowLeftOutlined /> Go Back
                  </Button>
                  <Button htmlType="submit" type="primary">
                    Submit
                  </Button>
                </Row>
              </Col>
            </Row>
          </Form>
        )}
      </Modal>
    </>
  );
}

export default Showmodal;
