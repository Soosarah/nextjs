"use client"
import { useParams } from 'next/navigation'
import React, { use } from 'react'

export default function page() {
    const {id}=useParams()
  return (
    <div>{id}</div>
  )
}
