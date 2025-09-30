import React from 'react'

const Flightpagefeature = () => {
  return (
    <div className="pb-16" style={{ fontFamily: '"Lato", sans-serif' }}>
    {/* Code block starts */}
    <section className="max-w-8xl mx-auto container bg-white pt-16">
      <div>
        <div tabIndex={0} aria-label="group of cards" className="focus:outline-none mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 px-4">
          <div tabIndex={0} aria-label="card 1" className="focus:outline-none flex flex-row items-start p-4 rounded-lg">
            <div className="w-20 h-20 relative mr-4">
              <div className="absolute text-white bottom-0 left-0 bg-red-400 rounded  w-10 h-10 flex items-center justify-center">
                <img src="https://tuk-cdn.s3.amazonaws.com/can-uploader/icon_and_text-SVG1.svg" alt="drawer" />
              </div>
            </div>
            <div className="w-full">
              
              <p tabIndex={0} className="focus:outline-none text-base text-gray-600 leading-normal pt-2">Convert your PDF to Word or Word to PDF in just a few clicks. Our tool is designed to be user-friendly and efficient, saving you time and effort.</p>
            </div>
          </div>
          <div tabIndex={0} aria-label="card 2" className="focus:outline-none flex flex-row items-start p-4 rounded-lg">
            <div className="w-20 h-20 relative mr-4">
              <div className="absolute text-white bottom-0 left-0 bg-red-400 rounded  w-10 h-10 flex items-center justify-center">
                <img src="https://tuk-cdn.s3.amazonaws.com/can-uploader/icon_and_text-SVG2.svg" alt="check" />
              </div>
            </div>
            <div className="w-full">
              
              <p tabIndex={0} className="focus:outline-none text-base text-gray-600 leading-normal pt-2">Our converter ensures that your documents retain their formatting, layout, and quality, providing you with professional results every time.</p>
            </div>
          </div>
          <div tabIndex={0} aria-label="card 3" className="focus:outline-none flex flex-row items-start p-4 rounded-lg">
            <div className="w-20 h-20 relative mr-4">
              <div className="absolute text-white bottom-0 left-0 bg-red-400 rounded w-10 h-10 flex items-center justify-center">
                <img src="https://tuk-cdn.s3.amazonaws.com/can-uploader/icon_and_text-SVG3.svg" alt="html tag" />
              </div>
            </div>
            <div className="w-full">
              
              <p tabIndex={0} className="focus:outline-none text-base text-gray-600 leading-normal pt-2">Your files are handled with the utmost security, ensuring that your data remains private and safe throughout the conversion process.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
  )
}

export default Flightpagefeature
