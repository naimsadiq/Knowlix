import React, { useState } from "react";
import { HiMail, HiPhone, HiLocationMarker } from "react-icons/hi";
import { toast } from "react-toastify";

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
    toast.success("Thank you! Your message has been sent.");
  };

  return (
    <section
      id="contact"
      className="bg-gray-50 flex flex-col items-center pt-16"
    >
      <div className="flex flex-col items-center md:px-0 px-3">
        <h1 className="text-4xl font-bold mb-4 text-gray-800">Contact Us</h1>
        <p className="text-gray-600 mb-10 text-center max-w-xl">
          Have questions about our courses or want to collaborate with our
          providers? Fill out the form below or reach us directly through email
          or phone.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:space-x-12 w-full max-w-6xl">
        <div className="bg-white shadow-lg rounded-lg p-8 mb-8 md:mb-0 w-full md:w-1/2 space-y-6">
          <h2 className="text-2xl font-semibold text-gray-700">Get in Touch</h2>
          <div className="flex items-center space-x-4">
            <HiMail className="text-green-500 w-6 h-6" />
            <span className="text-gray-700">info@knowlix.com</span>
          </div>
          <div className="flex items-center space-x-4">
            <HiPhone className="text-green-500 w-6 h-6" />
            <span className="text-gray-700">+880 1326 098250</span>
          </div>
          <div className="flex items-center space-x-4">
            <HiLocationMarker className="text-green-500 w-6 h-6" />
            <span className="text-gray-700">Rajshahi, Bangladesh</span>
          </div>
          <p className="text-gray-500 text-sm">
            We are happy to answer your questions and help you find the right
            course.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white shadow-lg rounded-lg p-8 w-full md:w-1/2 space-y-6"
        >
          <div>
            <label className="block text-gray-700 font-medium mb-2">Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-green-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-green-400 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-2">
              Message
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              required
              rows="5"
              className="w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-green-400 focus:outline-none"
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-full  text-white font-semibold py-3 rounded-md bg-linear-to-r from-blue-600 to-purple-600  hover:from-blue-700 hover:to-purple-700 transition-all duration-300 transform hover:-translate-y-1 shadow-lg hover:shadow-xl"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
};

export default ContactPage;
