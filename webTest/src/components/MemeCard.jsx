import React from 'react'

export default function MemeCard({ meme }) {
  return (
    <div className="bg-white border rounded-lg overflow-hidden shadow-sm">
      <div className="w-full h-64 flex items-center justify-center bg-gray-100">
        <img
          src={meme.url}
          alt={meme.name}
          className="object-cover w-full h-full"
          loading="lazy"
        />
      </div>
      <div className="p-3">
        <div className="text-sm font-medium text-gray-800 line-clamp-2">{meme.name}</div>
      </div>
    </div>
  )
}
