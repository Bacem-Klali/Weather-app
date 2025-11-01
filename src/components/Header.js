import React from 'react'
export default function Header() {
  const daate = new Date();
  const today = daate.toLocaleDateString();
  return (
    <div>
      <h1>My Weather-up</h1>
      <h3>{today}</h3>
    </div>
  )
}
