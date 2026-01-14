import React from "react";
import { getCurrentUser } from "../../calls/authCalls";
import { useEffect, useState } from "react";
import { Table, Button, message } from "antd";
import moment from "moment";
import TheatreForm from "./TheatreForm";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { getalltheatrebyowner } from "../../calls/theatreCalls";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../../redux/userSlice";
import Showmodal from "./Showmodal";

function TheatreListPartner() {
  const [theatre, setTheatres] = useState(null);
  const [isModalOpen, setisModalOpen] = useState(false);
  const [isShowModalOpen, setisShowModalOpen] = useState(false);
  const [isModalDelete, setisModalDelete] = useState(false);
  const [formType, setformType] = useState("add");
  const [selectedTheatre, setselectedTheatre] = useState(null);

  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  console.log("selected theatre ",selectedTheatre)
  async function gettheatres() {
    try {
      const alltheatres = await getalltheatrebyowner({ owner: userData._id });
      setTheatres(alltheatres.data);

      console.log("alltheatres-- ", alltheatres.data);

    } catch (error) {
      console.log("Error in getData:", error);
      message.error(error.message || "Failed to fetch theatres");
    }
  }

  useEffect(() => {
    const getUserData = async () => {
      const currentuser = await getCurrentUser();
      console.log("current user ", currentuser);
      dispatch(setUserData(currentuser));
    };
    getUserData();

    gettheatres(userData._id);
  },[]);

  const tableHeading = [
    {
      title: "Name",
      dataIndex: "name",
    },
    {
      title: "Address",
      dataIndex: "address",
    },
    {
      title: "Phone Number",
      dataIndex: "phone",
    },
    {
      title: "Email",
      dataIndex: "email",
    },
    {
      title: "Status",
      dataIndex: "status",
      render: (text, data) => {
        if (data.isActive) {
          return "Approved";
        } else {
          return "Pending/Blocked";
        }
      },
    },
    {
      title: "Action",
      render: (text, data) => {
        return (
          <div className="d-flex">
            <Button
              style={{ marginRight: "5px" }}
              onClick={() => {
                setisModalOpen(true),
                  setformType("edit"),
                  setselectedTheatre(data);
              }}
            >
              <EditOutlined />
            </Button>
            <Button
              onClick={() => {
                setisModalDelete(true), setselectedTheatre(data);
              }}
            >
              <DeleteOutlined />
            </Button>
            {data.isActive && <Button onClick={()=>{setisShowModalOpen(true),setselectedTheatre(data)}}>+ Shows</Button>}
          </div>
        );
      },
    },
  ];
  return (
    <div>
      <div
        className="d-flex justify-content-end"
        style={{ paddingBottom: "10px" }}
      >
        <Button
          type="primary"
          onClick={() => {
            setisModalOpen(true), setformType("add");
          }}
        >
          Add Theatres
        </Button>
        {(isModalOpen || isModalDelete) && (
          <TheatreForm
            isModalOpen={isModalOpen}
            setisModalOpen={setisModalOpen}
            formType={formType}
            setformType={setformType}
            selectedTheatre={selectedTheatre}
            setselectedTheatre={setselectedTheatre}
            isModalDelete={isModalDelete}
            setisModalDelete={setisModalDelete}
            gettheatres={gettheatres}
          />
        )}
        {
          isShowModalOpen && <Showmodal isShowModalOpen={isShowModalOpen}  setisShowModalOpen={ setisShowModalOpen} selectedTheatre={selectedTheatre}/>
        }
      </div>
      <Table dataSource={theatre} columns={tableHeading} />
    </div>
  );
}

export default TheatreListPartner;
