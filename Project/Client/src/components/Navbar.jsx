import React from "react";
import { Layout, Input, Avatar, Button, Space, message } from "antd";
import {
  SearchOutlined,
  UserOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getCurrentUser, logout } from "../calls/authCalls";
import { setUserData } from "../redux/userSlice";
import { Link } from "react-router-dom";

const { Header } = Layout;

function Navbar() {
  const { userData } = useSelector((state) => state.user);
  const dispatch = useDispatch();

  console.log("hello2");
  useEffect(() => {
    const getUserData = async () => {
      const userData = await getCurrentUser();
      dispatch(setUserData(userData));
      console.log("user data ", userData);
    };
    getUserData();
  }, []);

  const handleLogout = async () => {
    try {
      const response = await logout();
      message.success(response.message)
      dispatch(setUserData(null));
      console.log("Logging out...");
    } catch (error) {
      message.error(error.message)
    }
  };

  const handleSearch = (value) => {
    console.log("Search:", value);
  };
  return (
    <Layout style={{ backgroundColor: "#f0f2f5" }}>
      <Header
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          padding: "0 32px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
          position: "sticky",
          top: 0,
          zIndex: 1000,
          height: "70px",
          borderBottom: "1px solid #e8e8e8",
        }}
      >
        {/* Logo/Brand */}
        <div
          style={{
            fontSize: "24px",
            fontWeight: 700,
            color: "#1890ff",
            letterSpacing: "-0.5px",
            minWidth: "120px",
            flexShrink: 0,
          }}
        >
          MyApp
        </div>

        {/* Search Bar */}
        <div
          style={{
            flex: "1",
            maxWidth: "450px",
            margin: "0 24px",
            display: "flex",
            alignItems: "center",
          }}
        >
          <Input
            placeholder="Search..."
            prefix={
              <SearchOutlined style={{ color: "#bfbfbf", fontSize: "14px" }} />
            }
            allowClear
            style={{
              width: "100%",
              borderRadius: "20px",
              backgroundColor: "#f5f5f5",
              border: "1px solid #e8e8e8",
              fontSize: "14px",
              height: "40px",
              paddingLeft: "16px",
              alignItems: "center",
            }}
            onPressEnter={(e) => handleSearch(e.target.value)}
          />
        </div>

        {/* User Section */}
        <Space
          size="large"
          style={{
            minWidth: "250px",
            justifyContent: "flex-end",
            flexShrink: 0,
          }}
        >
          <Space style={{ cursor: "pointer" }} size="middle">
            <Avatar
              style={{
                backgroundColor: "#1890ff",
                fontSize: "16px",
                fontWeight: 600,
              }}
              size={42}
              icon={!userData?.name && <UserOutlined />}
            >
              {userData?.name?.charAt(0)?.toUpperCase()}
            </Avatar>
            <span
              style={{
                fontWeight: 500,
                fontSize: "15px",
                color: "#262626",
              }}
            >
              <Link
                to={
                  userData?.role == "admin"
                    ? "/admin"
                    : userData?.role == "partner"
                    ? "/partner"
                    : "/mybooking"
                }
              >
                {userData?.name || "User"}
              </Link>
            </span>
          </Space>
          <Button
            type="primary"
            icon={<LogoutOutlined />}
            onClick={handleLogout}
            style={{
              borderRadius: "8px",
              fontWeight: 500,
              height: "38px",
              paddingLeft: "20px",
              paddingRight: "20px",
              backgroundColor: "#1890ff",
            }}
          >
            Logout
          </Button>
        </Space>
      </Header>
    </Layout>
  );
}

export default Navbar;
