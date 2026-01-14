import React from 'react'
import { getCurrentUser } from '../../calls/authCalls'
import { getallmovies } from '../../calls/movieCalls'
import { useEffect,useState } from 'react'
import { Table,Button, message } from 'antd'
import moment from 'moment'
import MovieForm from './MovieForm'
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';

function MovieList() {
    const[movies,setMovies] = useState(null)
    const[isModalOpen,setisModalOpen] = useState(false)
    const[isModalDelete,setisModalDelete] = useState(false)
    const[formType,setformType] = useState("add")
    const[selectMovie,setselectMovie] = useState(null)
    async function getmovies(){
        const allmovies = await getallmovies()
        console.log("allmovies ",allmovies.data)
        setMovies(allmovies.data)
    }

    useEffect(()=>{
        getmovies()
    },[])

    const tableHeading = [
        {
            title:'Poster',
            dataIndex:'posterPath',
            render:(text,data)=>{
                return <img width='120' height='auto' src={data.posterPath}/>
            }
        },
        {
            title:'Title',
            dataIndex:'title'
        },
        {
            title:'Description',
            dataIndex:'description'
        },
        {
            title:'Language',
            dataIndex:'language'
        },
        {
            title:'Genre',
            dataIndex:'genre'
        },
        {
            title:'Release Date',
            dataIndex:'releaseDate',
            render:(text,data)=>{
                return moment(data.releaseDate).format('DD-MM-YYYY')
            }
        },
        {
            title:'Duration',
            dataIndex:'duration',
            render:(text)=>{
                return `${text} min`
            }
        },
        {
            title:'Ratings',
            dataIndex:'rating'
        },
        {
            title:'Action',
            render:(text,data)=>{
                return (<div className='d-flex'>
                    <Button style={{marginRight:'5px'}} onClick={()=>
                        {
                            setisModalOpen(true),
                            setformType("edit"),
                            setselectMovie(data)
                        }
                        }><EditOutlined /></Button>
                    <Button onClick={()=>{setisModalDelete(true),setselectMovie(data)}}><DeleteOutlined/></Button>
                    </div>
            )}
        },
    ]
  return (
    <div>
        <div className='d-flex justify-content-end' style={{paddingBottom:'10px'}}>
            <Button type="primary" onClick={()=>{setisModalOpen(true),setformType('add')}}>Add Movies</Button>
            {
                (isModalOpen || isModalDelete) && <MovieForm isModalOpen={isModalOpen} setisModalOpen={setisModalOpen} formType={formType} setformType={setformType} selectMovie={selectMovie} setselectMovie={setselectMovie} isModalDelete={isModalDelete} setisModalDelete={setisModalDelete}/>
            }
            
        </div>
      <Table dataSource={movies} columns={tableHeading}/>
    </div>
  )
}

export default MovieList
