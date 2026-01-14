import React from "react";
import { getCurrentUser } from "../../calls/authCalls";
import { useEffect, useState } from "react";
import { Table, Button, message } from "antd";
import { DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { getalltheatre, getalltheatrebyowner, updatetheatre } from "../../calls/theatreCalls";
import { useDispatch, useSelector } from "react-redux";
import { setUserData } from "../../redux/userSlice";

function TheatreListPartner() {
  const [theatre, setTheatres] = useState(null);
  

  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  async function gettheatres() {
    try {
      const alltheatres = await getalltheatre();
      console.log("alltheatres ", alltheatres.data);
      setTheatres(alltheatres.data);
    } catch (error) {
      console.log("Error in getData:", error);
      message.error(error.message || "Failed to fetch theatres");
    }
  }
  async function handlestatuschange(data){
    try {
        const response = await updatetheatre({theatreId:data._id,isActive:!data.isActive})
        if(response.success){
            message.success(response.message)
            gettheatres()
        }
        else{
            message.error(response.message)
        }
    } catch (error) {
        console.log(error)
    }
  }

  useEffect(() => {
    const getUserData = async () => {
      const currentuser = await getCurrentUser();
      console.log("current user ", currentuser);
      dispatch(setUserData(currentuser));
    };
    getUserData();
    gettheatres();
  }, []);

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
      title: "Owner",
      dataIndex: "owner",
      render: (text, data) => {
        return data.owner && data.owner.name;
      },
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
            {data.isActive ? <Button onClick={()=>handlestatuschange(data)}>Block</Button> : <Button onClick={()=>handlestatuschange(data)}>Approve</Button>}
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
      </div>
      <Table dataSource={theatre} columns={tableHeading} />
    </div>
  );
}

export default TheatreListPartner;
