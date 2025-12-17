import React, { useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [file1, setFile1] = useState(null); // Stores the Original Signature
  const [file2, setFile2] = useState(null); // Stores the Test Signature
  const [result, setResult] = useState(null); // Stores the AI response
  const [loading, setLoading] = useState(false);

  const handleVerify = async () => {
    if (!file1 || !file2) {
      alert("Please select both signature images first!");
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("original", file1);
    formData.append("test", file2);

    try {
      // Sending the images to our Python Backend
      const response = await axios.post("http://127.0.0.1:8000/verify", formData);
      setResult(response.data);
    } catch (error) {
      console.error("Connection Error:", error);
      alert("Error: Check if your Python backend is still running!");
    }
    setLoading(false);
  };

  return (
    <div className="App">
      <h1>🖋️ AI Signature Verifier</h1>
      <p>Upload the original and the test signature to verify authenticity.</p>

      <div className="upload-container">
        <div className="upload-box">
          <h4>Original Signature</h4>
          <input type="file" onChange={(e) => setFile1(e.target.files[0])} />
        </div>
        
        <div className="upload-box">
          <h4>Test Signature</h4>
          <input type="file" onChange={(e) => setFile2(e.target.files[0])} />
        </div>
      </div>

      <button onClick={handleVerify} disabled={loading}>
        {loading ? "AI is Analyzing..." : "Run DAA Verification"}
      </button>

      {result && (
        <div className="result-card">
          <h2 style={{ color: result.is_authentic ? "green" : "red" }}>
            {result.is_authentic ? "✅ VERIFIED: MATCH" : "❌ FORGERY: NO MATCH"}
          </h2>
          <hr />
          <h3>Similarity: {result.similarity_score}</h3>
          <p>Computational Distance: {result.distance}</p>
        </div>
      )}
    </div>
  );
}

export default App;