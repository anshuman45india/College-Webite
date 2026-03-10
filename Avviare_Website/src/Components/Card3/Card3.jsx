  import React from 'react'

  const Card3 = (props) => {
    return (
  <div className="rounded-2xl p-6 bg-white hover:bg-blue-300 
                  min-h-[380px] 
                  min-w-[320px] sm:min-w-[300px] md:min-w-[300px]
                  shadow-lg flex-shrink-1">

        
        <div className="flex justify-center mb-4">
          <img
            className="w-24 h-24 object-contain"
            src={props.images3}
            alt={props.name}
          />
        </div>

        <h1 className="text-center text-blue-900 font-bold text-lg">
          {props.name}
        </h1>

        <h2 className="text-center py-2 text-green-600 font-medium">
          {props.title}
        </h2>

        <p className="text-center px-4 text-gray-700 break-words font-bold">
          {props.dec}
        </p>

      </div>
    )
  }

  export default Card3
