import React from "react";
import axios from "axios";
// asdasd
function App() {
  const [sending, setSending] = React.useState(false)
  const handleSendEmail = async () => {
    try {
      setSending(true)
      const response = await axios.post("http://localhost:5001/send-email");
      alert(response.data.message);
    } catch (error) {
      console.error(error);
      alert("Failed to send email.");
    }

    setSending(false)
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Send Email Automatically</h2>
      <button onClick={handleSendEmail} disabled={sending}>Send Email</button>
    </div>
  );
}

export default App;
