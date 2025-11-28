import React, { useState, useEffect } from 'react';

const API_URL = 'https://jsonplaceholder.typicode.com/users?_limit=4';

const StudentDataFetcher = () => {
  const [state, setState] = useState({ students: [], isLoading: true, error: null });

  useEffect(() => {
    const fetchStudentData = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        
        const data = await res.json();
        setState({
          students: data.map(u => ({ id: u.id, name: u.name, email: u.email })),
          isLoading: false,
          error: null,
        });
      } catch (err) {
        setState(prev => ({ ...prev, isLoading: false, error: err.message }));
      }
    };
    fetchStudentData();
  }, []);

  const { students, isLoading, error } = state;

  // Use a ternary operator to handle all three states in one return block
  return (
    <div className="student-container">
      {isLoading ? (
        <div className="loading-state">⏳ **Loading student data...**</div>
      ) : error ? (
        <div className="error-state">🚨 **Error fetching data:** {error}</div>
      ) : (
        <>
          <h3>Student Details (Compressed)</h3>
          <table className="student-table">
            <thead>
              <tr><th>ID</th><th>Name</th><th>Email</th></tr>
            </thead>
            <tbody>
              {students.map((s) => (
                <tr key={s.id}>
                  <td>{s.id}</td>
                  <td>**{s.name}**</td>
                  <td>{s.email}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  );
};

export default StudentDataFetcher;
