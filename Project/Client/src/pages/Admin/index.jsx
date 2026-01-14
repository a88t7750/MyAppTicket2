import { Tabs } from 'antd'
import React from 'react'
import MovieList from './MovieList'
import ThreatreList from './ThreatreList'


function Admin() {
  const tablist = [
    {
      key:'1',
      label:'Movie List',
      children:<MovieList/>
    },
    {
      key:'2',
      label:'Theatre List',
      children:<ThreatreList/>
    }
  ]
  return (
    <div style={{padding:'5px 15px'}}>
      <Tabs items={tablist}/>
    </div>
  )
}

export default Admin
