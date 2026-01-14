import React, { useEffect, useState } from "react";
import { Button, Card, Tag, Rate, Input } from "antd";
import { CalendarOutlined, GlobalOutlined } from "@ant-design/icons";
import { useNavigate, useParams } from "react-router-dom";
import { getmoviebyid } from "../calls/movieCalls";
import moment from "moment";
import { getallshowbytheatre } from "../calls/showCall";

function SingleMovie() {
  const [movie, setMovie] = useState(null);
  const [date, setDate] = useState(moment().format("YYYY-MM-DD"));
  const [theatres, setTheatres] = useState([]);
  const [selectedShow, setSelectedShow] = useState(null);

  const navigate = useNavigate();

  const { id } = useParams();

  console.log("theatres ", theatres);

  async function getmovie() {
    try {
      const response = await getmoviebyid(id);
      setMovie(response.data);
    } catch (error) {
      console.log(error);
    }
  }
  function handleDate(e) {
    const mydate = moment(e.target.value).format("YYYY-MM-DD");
    setDate(mydate);
    navigate(`/singlemovie/${id}?date=${mydate}`);
  }
  console.log("date ", date);
  useEffect(() => {
    if (!id) {
      return;
    }
    getmovie();
  }, [id]);

  async function getalltheatres() {
    const response = await getallshowbytheatre({ movie: id, date });
    // console.log("shows ", response.shows);
    setTheatres(response.shows);
  }
  useEffect(() => {
    if (!date) {
      return;
    }
    getalltheatres();
  }, [id, date]);

  if (!movie) return null;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f5f5f5",
        padding: "40px 20px",
      }}
    >
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          display: "flex",
          gap: "40px",
          flexWrap: "wrap",
        }}
      >
        {/* Movie Poster */}
        <div style={{ flex: "0 0 300px" }}>
          <Card
            styles={{
              body: { padding: 0 },
            }}
            style={{
              background: "transparent",
              overflow: "hidden",
              borderRadius: "12px",
              border: "none",
            }}
          >
            <img
              src={movie.posterPath}
              alt={movie.title}
              style={{
                width: "100%",
                height: "auto",
                display: "block",
                borderRadius: "12px",
                boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
              }}
            />
          </Card>
        </div>

        {/* Movie Details */}
        <div style={{ flex: "1", minWidth: "300px" }}>
          <h1
            style={{
              color: "#333",
              fontSize: "42px",
              fontWeight: "bold",
              marginBottom: "20px",
            }}
          >
            {movie.title}
          </h1>

          {/* Rating */}
          <div style={{ marginBottom: "20px" }}>
            <Rate
              disabled
              defaultValue={movie.rating / 2}
              style={{ fontSize: "24px" }}
            />
            <span
              style={{
                color: "#333",
                fontSize: "20px",
                marginLeft: "12px",
                fontWeight: "bold",
              }}
            >
              {movie.rating}/10
            </span>
          </div>

          {/* Genre Tags */}
          <div style={{ marginBottom: "20px" }}>
            {movie.genre &&
              movie.genre.split(",").map((g, index) => (
                <Tag
                  key={index}
                  color="red"
                  style={{
                    fontSize: "14px",
                    padding: "4px 12px",
                    marginRight: "8px",
                    marginBottom: "8px",
                  }}
                >
                  {g.trim()}
                </Tag>
              ))}
          </div>

          {/* Release Date & Language */}
          <div style={{ marginBottom: "24px" }}>
            <div
              style={{ color: "#666", fontSize: "16px", marginBottom: "8px" }}
            >
              <CalendarOutlined style={{ marginRight: "8px" }} />
              {new Date(movie.releaseDate).toLocaleDateString("en-US", {
                day: "numeric",
                month: "short",
                year: "numeric",
              })}
            </div>
            <div style={{ color: "#666", fontSize: "16px" }}>
              <GlobalOutlined style={{ marginRight: "8px" }} />
              {movie.language}
            </div>
          </div>

          {/* Description */}
          <div
            style={{
              color: "#555",
              fontSize: "16px",
              lineHeight: "1.8",
              marginBottom: "32px",
              maxWidth: "700px",
            }}
          >
            <h3
              style={{ color: "#333", fontSize: "20px", marginBottom: "12px" }}
            >
              About the movie
            </h3>
            {movie.description}
          </div>

          {/* Book Tickets Button */}
          <Button
            type="primary"
            size="large"
            style={{
              background: "#e50914",
              borderColor: "#e50914",
              height: "50px",
              fontSize: "18px",
              fontWeight: "bold",
              paddingLeft: "48px",
              paddingRight: "48px",
              borderRadius: "8px",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "#f40612";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#e50914";
            }}
          >
            Book tickets
          </Button>
          <div
            style={{
              marginTop: "20px",
              width: "300px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <label style={{ width: "50%" }}>Choose Date</label>
            <Input onChange={handleDate} type="date" value={date} min={moment().format("YYYY-MM-DD")}/>
          </div>
        </div>
      </div>
       <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif', backgroundColor: '#f9f9f9' }}>
      {theatres.map((theatre, index) => (
        <div 
          key={index} 
          style={{ 
            marginBottom: '15px',
            backgroundColor: 'white',
            borderRadius: '4px',
            boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
            overflow: 'hidden'
          }}
        >
          <div style={{ 
            padding: '15px 20px',
            borderBottom: '1px solid #e5e5e5'
          }}>
            <div style={{ 
              fontWeight: '600',
              fontSize: '16px',
              color: '#333'
            }}>
              {theatre.name+" "+theatre.address}
            </div>
          </div>
          
          <div style={{ 
            padding: '20px',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(100px, 1fr))',
            gap: '12px'
          }}>
            {theatre.shows
              .sort((a, b) => {
                return moment(a.time, "HH:mm") - moment(b.time, "HH:mm");
              })
              .map((show, showIndex) => {
                const showId = show._id;
                const isSelected = selectedShow === showId;
                
                return (
                  <div
                    key={showIndex}
                    onClick={() => {setSelectedShow(showId),navigate(`/bookshow/${show._id}`)}}
                    style={{
                      border: '2px solid #22c55e',
                      borderRadius: '4px',
                      padding: '10px 16px',
                      textAlign: 'center',
                      cursor: 'pointer',
                      backgroundColor: isSelected ? '#22c55e' : 'white',
                      fontSize: '14px',
                      fontWeight: '500',
                      color: isSelected ? 'white' : '#333',
                      transition: 'all 0.2s'
                    }}
                    onMouseEnter={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.backgroundColor = '#f0fdf4';
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (!isSelected) {
                        e.currentTarget.style.backgroundColor = 'white';
                      }
                    }}
                  >
                    {moment(show.time, "HH:mm").format("hh:mm A")}
                  </div>
                );
              })}
          </div>
          
        </div>
      ))}
    </div>
    </div>
  );
}

export default SingleMovie;
