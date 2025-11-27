import React from 'react'
import OrganizationTree from './components/OrganizationTree'

export default function App() {
  return (
    <div className='p-5'>
      <div className='text-center mb-3'>
        <h2>Organization & Job Management</h2>
      </div>
      <OrganizationTree />
    </div>
  )
}
