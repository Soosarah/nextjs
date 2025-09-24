import React from 'react'
import img from '../../../img.jpg'
import Image from 'next/image'

export default function page() {
  return (
    <div>
        <p>page</p>
    <Image src={img} alt="image" width={200} height={200} />
    </div>
  )
}
