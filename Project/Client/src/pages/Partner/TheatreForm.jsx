import { Form, Modal, Row, Col, Input, Select, Button, message } from "antd";
import TextArea from "antd/es/input/TextArea";
import React from "react";
import { addmovie,deletemovie,updatemovie } from "../../calls/movieCalls";
import { addtheatre, deletetheatre, updatetheatre } from "../../calls/theatreCalls";
import { useEffect } from "react";
import { getCurrentUser } from "../../calls/authCalls";
import { setUserData } from "../../redux/userSlice";
import { useDispatch, useSelector } from "react-redux";

function TheatreForm({
  isModalOpen,
  setisModalOpen,
  formType,
  setformType,
  selectedTheatre,
  setselectedTheatre,
  isModalDelete,
  setisModalDelete,
  gettheatres
}) {
  
  const {userData} = useSelector(state=>state.user)
  const dispatch = useDispatch()
  const [form] = Form.useForm();
  async function onSubmit(values) {
    if (formType == "add") {
        try {
      const addtheatre_response = await addtheatre({...values,owner:userData._id});
      console.log("hello ",addtheatre_response)
        if (addtheatre_response.success) {
          message.success(addtheatre_response.message);
        } else {
          message.error(addtheatre_response.message);
        }
      } catch (error) {
        console.log(error);
      }
    }
    else{
        try {
        const response = await updatetheatre({...values,theatreId:selectedTheatre._id});
        if (response.success) {
          message.success(response.message);
        } else {
          message.error(response.message);
        }
        setselectedTheatre(null)
      } catch (error) {
        console.log(error);
      }
    }
    gettheatres(userData._id)
  }
  async function removemovie(){
          try {
              const response = await deletetheatre(selectedTheatre._id)
              if(response.success){
                  message.success(response.message)
              }
              else{
                  message.error(response.message)
              }
              gettheatres(userData._id)
          } catch (error) {
              console.log(error)
          }
          
    }
    useEffect(() => {
        const getUserData = async () => {
          const currentuser = await getCurrentUser()
          console.log("current user ",currentuser)
          dispatch(setUserData(currentuser))
        };
        getUserData();
      }, []);
      

  return (
    <>
    <Modal style={{justifyContent:'center'}} open={isModalDelete} width={800} onOk={()=>{removemovie(),setisModalDelete(false)}} onCancel={()=>setisModalDelete(false)}>
        <div className="d-flex" style={{justifyContent:"center"}}><h2>Are you sure you want to Delete ?</h2></div>
    </Modal>
      <Modal
        open={isModalOpen}
        width={800}
        onCancel={() => setisModalOpen(false)}
        okText="Submit"
        onOk={() => form.submit()}
      >
        <Form
          layout="vertical"
          style={{ width: "100%" }}
          onFinish={onSubmit}
          form={form}
          initialValues={selectedTheatre}
        >
            <Row gutter={{
            xs: 6,
            sm: 10,
            md: 12,
            lg: 16,
          }}>
            <Col span={24}>
              <Form.Item label="Theatre Name" htmlFor='name' name="name" className='d-block' rules={[{required: true, message: "Theatre name is required!"}]}>
                <Input id="name" type="text" placeholder='Enter the theatre name'></Input>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Form.Item label="Theatre Address" htmlFor='address' name="address" className='d-block' rules={[{required: true, message: "Theatre name is required!"}]}>
                <TextArea id="address" rows="3" placeholder='Enter the theatre name'></TextArea>
              </Form.Item>
            </Col>
            <Col span={24}>
              <Row  gutter={{
                xs: 6,
                sm: 10,
                md: 12,
                lg: 16,
              }}>
              <Col span={12}>
                  <Form.Item  label="Email" htmlFor='email' name="email" className='d-block' rules={[{required: true, message: "Email  is required!"}]}>
                        <Input id="email" type="email" placeholder='Enter the email'></Input>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item  label="Phone Number" htmlFor='phone' name="phone" className='d-block' rules={[{required: true, message: "Phone number is required!"}]}>
                    <Input id="phone" type="number" placeholder='Enter the phone number'></Input>
                </Form.Item>                
              </Col>
            </Row>
            </Col>          
          </Row>  
        </Form>
      </Modal>
    </>
  );
}

export default TheatreForm;
