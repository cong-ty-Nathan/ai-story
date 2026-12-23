import Image from 'next/image'
import React from 'react'

const BookCoverPage = ({ imageUrl }: any) => {
    return (
        <div className="h-full w-full overflow-hidden">
            <Image src={imageUrl} width={500} height={500} alt="Book Cover" className="h-full w-full object-cover" />
        </div>
    )
}

export default BookCoverPage