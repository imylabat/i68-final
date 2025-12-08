// Acknowledgment: The assistance of generative AI tools were utilized when needed to assist in writing and refining portions of the following code.

// frontend/src/pages/Reports.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend
} from 'recharts';
import Navbar from '../components/NavBar';


export default function Reports() {
  const [data, setData] = useState(null);
  const [title, setTitle] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchChart() {
      try {
        const token = localStorage.getItem('token');
        const res = await axios.get('http://localhost:3000/api/chart/reports', {
          headers: { Authorization: `Bearer ${token}` },
        });
        setTitle(res.data.title || 'Adoption readiness');
        setData(res.data.data || []);
      } catch (err) {
        console.error('Error fetching reports chart', err);
        setData([]);
      } finally {
        setLoading(false);
      }
    }
    fetchChart();
  }, []);

  return (
    <div>
      <Navbar />
      <main style={{ padding: '1.5rem' }}>
        <h1>Reports</h1>

        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            <section aria-labelledby="reports-chart" style={{ height: 360 }}>
              <h2 id="reports-chart">{title}</h2>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" interval={0} angle={-45} textAnchor="end" height={70} />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="value" name="Bi-Annual Investment (Billions)" />
                </BarChart>
              </ResponsiveContainer>
            </section>

            <section style={{ marginTop: '1rem' }}>
              <p>
                The source of the bar chart above is from the article "7 ways AI is transforming healthcare." 
                This article talks about how AI can interpret brain scans. 
                Additionally, AI can spot more bone fractures than humans can. 
                Assessing ambulance needs with AI and Detecting early signs of more than 1,000 diseases are also use cases of AI. 
                Finally, Clinical chatbots to guide healthcare decisions. 
                The bar chart above focuses on the annual private investment into AI over the years. 
              </p>
              <p>
                <strong>Source:</strong>{' '}
                <a
                  href="https://www.weforum.org/stories/2025/08/ai-transforming-global-health/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  7 ways AI is transforming healthcare
                </a>
              </p>
            </section>
          </>
        )}
      </main>
    </div>
  );
}
