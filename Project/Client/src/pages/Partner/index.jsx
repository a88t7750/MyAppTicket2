import { Tabs } from 'antd'
import React from 'react'
import ThreatreListPartner from './TheatreListPartner'


function Partner() {
  const tablist = [
    {
      key:'1',
      label:'Theatre List',
      children:<ThreatreListPartner/>
    },
  ]
  return (
    <div style={{padding:'5px 15px'}}>
      <Tabs items={tablist}/>
    </div>
  )
}

export default Partner
