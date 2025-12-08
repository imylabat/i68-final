// Acknowledgment: The assistance of generative AI tools were utilized when needed to assist in writing and refining portions of the following code.

// src/pages/Dashboard.jsx
import React from "react";
import Navbar from "../components/NavBar";

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <Navbar />

      <main className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold mb-4" aria-label="Dashboard Page">
          Dashboard
        </h1>

        {/* 200-word summary */}
        <section className="mb-8">
          <h2 className="text-xl font-semibold mb-2">Topic Summary</h2>
          <p className="leading-relaxed">
            
          </p>
            We are in a time and era where the latest technological innovations are being executed in many different industries around the world. 
            One of the most major and significant industries we are witnessing these latest technological innovations being implemented in is the health care industry. 
            The topic of this website focuses on the top 10 health care innovations. 
            The first latest health care innovation is Next-generation sequencing: Applications of genetic sequencing to identify at-risk populations or target therapies to patients who are likely to respond
            The second latest health care innovation is 3D-printed devices: Lower-cost and highly customized medical technology products that can be tailored to suit the physiological needs of individual patients
            The third latest health care innovation is Immunotherapy.
            The fourth latest health care innovation is AI (also known as Artificial Intelligence).
            The fifth latest health care innovation is Point-of-care diagnostics.
            The sixth latest health care innovation is VR (also known as Virtual reality). 
            The seventh latest health care innovation is Leveraging social media to improve patient experience. 
            The eighth latest health care innovation is Biosensors and trackers.
            The ninth latest health care innovation is Convenient care. 
            The tenth and final latest health care innovation is Telehealth.
          <p className="mt-2">
            <strong>Source: </strong>
            <a
              href="https://www.deloitte.com/us/en/Industries/life-sciences-health-care/articles/top-10-health-care-innovations.html"
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline"
            >
              Deloitte: Top 10 health care innovations
            </a>
          </p>
        </section>

        {/* Technical explanation paragraph */}
        <section>
          <h2 className="text-xl font-semibold mb-2">
            Technical Implementation
          </h2>
          <p className="leading-relaxed">
            This is a Single Page Application, also known as SPA. I utilized React 
            to program the frontend and Node.js/Express to program the backend. JWT (also known as JSON Web Token)
            authentication makes sure that secure access to protected routes, and 
            MongoDB (database) is used as the primary database to store data coming from the chart. The 
            frontend communicates with the backend over RESTful HTTP calls, 
            and NGINX serves the production build on port 80 while the 
            backend runs on port 3000. Accessibility features 
            and ARIA-friendly components were incorporated.
          </p>
        </section>
      </main>
    </div>
  );
}
