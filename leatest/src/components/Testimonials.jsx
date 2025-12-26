// import { testimonials } from "../assets/assets"

// const Testimonials =() => {
//     return (
//         <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 py-12">
//             <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-12 text-center">
//                 They love us. you will too.
//             </h2>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//                 {testimonials.map((testimonials)=>(

//                 ))}
//             </div>
//         </div>
//     )
// }


import { testimonials } from "../assets/assets";

const Testimonials = () => {
  return (
    <div className="max-w-7xl px-4 mx-auto sm:px-6 lg:px-8 py-16">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
          What our users say
        </h2>
        <p className="mt-4 max-w-2xl mx-auto text-gray-600">
          Trusted by thousands of creators and developers worldwide
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial) => (
          <div
            key={testimonial.id}
            className="flex flex-col justify-between rounded-xl bg-white p-6 shadow-lg hover:shadow-xl transition"
          >
            {/* Quote */}
            <div className="flex flex-col space-y-5">
              <svg
                width="24"
                height="18"
                viewBox="0 0 24 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="text-gray-400 fill-current"
              >
                <path d="M24 7.3h-5.1L22.3 4.4L17.1 0.9L10.3 10.3V17.6H17.6V10.3H24V7.3ZM7.3 7.3H2.2L5.6 4.4L0.4 0.9L-6.4 10.3V17.6H0.9V10.3H7.3V7.3Z" />
              </svg>

              <p
                className="text-gray-700 m-0 leading-relaxed"
                style={{ hyphens: "auto" }}
              >
                {testimonial.quote}
              </p>
            </div>

            {/* Author */}
            <div className="mt-6">
              <h4 className="font-semibold text-gray-900">
                {testimonial.author}
              </h4>
              <span className="text-sm text-gray-500">
                {testimonial.handle}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;
