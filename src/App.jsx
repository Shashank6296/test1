import React from "react";

export default function OnePageWebsite() {
  return (
    <div className="font-sans">
      {/* Navbar */}
      <nav className="fixed w-full bg-white shadow-md p-4 flex justify-between">
        <h1 className="text-xl font-bold">MySite</h1>
        <div className="space-x-4">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="h-screen flex items-center justify-center bg-blue-500 text-white">
        <div className="text-center">
          <h1 className="text-4xl font-bold mb-4">Welcome to My Website</h1>
          <p className="mb-6">Build your modern React website easily 🚀</p>
          <button className="bg-white text-blue-500 px-6 py-2 rounded-lg">Get Started</button>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center max-w-xl">
          <h2 className="text-3xl font-bold mb-4">About Us</h2>
          <p>
            We create modern web applications using React and Tailwind CSS.
          </p>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-6">Our Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 shadow-lg rounded-xl">Web Development</div>
            <div className="p-6 shadow-lg rounded-xl">UI/UX Design</div>
            <div className="p-6 shadow-lg rounded-xl">SEO Optimization</div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="h-screen flex items-center justify-center bg-gray-200">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Contact Us</h2>
          <p>Email: example@email.com</p>
        </div>
      </section>
    </div>
  );
}
