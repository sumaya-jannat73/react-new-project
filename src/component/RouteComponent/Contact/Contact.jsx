import React from 'react';

const ContactPage = () => {
  return (
    <div className="bg-gray-50 pt-10">
      {/* Hero Section */}
      <div className="relative bg-cover bg-center h-[400px] flex items-center justify-center"
        style={{ backgroundImage: "url('https://cdn.pixabay.com/photo/2023/05/15/04/44/tacos-7994117_960_720.jpg')" }}>
        <div className="bg-black/50 w-full h-full absolute top-0 left-0"></div>
        <h1 className="text-white text-4xl font-bold z-10">
          Contact Our Gourmet Experience
        </h1>
      </div>

      {/* Contact Form Section */}
      <div className="max-w-4xl mx-auto py-16 px-6">
        <h2 className="text-3xl font-semibold text-center mb-6 text-gray-800">
          Let’s Talk About Fine Flavors 
        </h2>
        <p className="text-center font-bold text-gray-600 mb-10">
          Have questions about our premium dishes, private dining, or event catering?
          Drop us a message and our luxury dining concierge will assist you.
        </p>

        <form className="bg-white shadow-xl rounded-lg p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
            <div>
              <label className="block mb-2 text-gray-700 font-medium">Full Name</label>
              <input type="text" placeholder="Enter your name"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring focus:ring-red-600" />
            </div>
            <div>
              <label className="block mb-2 text-gray-700 font-medium">Email Address</label>
              <input type="email" placeholder="Enter your email"
                className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring focus:ring-red-600" />
            </div>
          </div>
          <div className="mb-6">
            <label className="block mb-2 text-gray-700 font-medium">Subject</label>
            <input type="text" placeholder="Reservation, menu details, event..."
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring focus:ring-red-600" />
          </div>
          <div className="mb-6">
            <label className="block mb-2 text-gray-700 font-medium">Message</label>
            <textarea rows="5" placeholder ="Tell us how we may serve your luxury dining needs"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring focus:ring-red-600"></textarea>
          </div>
          <button type="submit"
            className="bg-red-500 text-white font-medium px-6 py-3 rounded-lg hover:bg-red-700 transition duration-300 w-full">
            Send Message
          </button>
        </form>
      </div>

      
    </div>
  );
};

export default ContactPage;
