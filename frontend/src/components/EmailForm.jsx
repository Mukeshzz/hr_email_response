import React, { useState } from "react";
import axios from "axios";

const EmailForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    position: "",
    status: "Selected",
  });

  const [preview, setPreview] = useState("");
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const generatePreview = () => {
    const { name, position, status } = form;

    if (!name || !position) {
      alert("Please fill name and position first!");
      return;
    }

    const templates = {
      Selected: `Dear ${name},

We are pleased to inform you that you have been selected for the position of ${position}.

Please reply to this email to confirm your acceptance.

Best regards,
HR Team`,
      Rejected: `Dear ${name},

Thank you for applying for the position of ${position}.

We regret to inform you that we have decided to move forward with other candidates.

Best regards,
HR Team`,
    };

    setPreview(templates[status]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      const res = await axios.post("http://localhost:5000/send-email", form);
      setMessage({ type: "success", text: res.data.message });
      setForm({ name: "", email: "", position: "", status: "Selected" });
      setPreview("");
    } catch (err) {
      setMessage({ type: "error", text: "Failed to send email." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-8 w-full max-w-lg">
      <h2 className="text-2xl font-semibold mb-6 text-center">HR Email Response Tool</h2>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Candidate Name"
          value={form.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Candidate Email"
          value={form.email}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <input
          type="text"
          name="position"
          placeholder="Position Applied For"
          value={form.position}
          onChange={handleChange}
          className="w-full p-2 border rounded"
          required
        />

        <div className="flex items-center gap-4">
          <label className="font-medium">Status:</label>
          <label>
            <input
              type="radio"
              name="status"
              value="Selected"
              checked={form.status === "Selected"}
              onChange={handleChange}
            />{" "}
            Selected
          </label>
          <label>
            <input
              type="radio"
              name="status"
              value="Rejected"
              checked={form.status === "Rejected"}
              onChange={handleChange}
            />{" "}
            Rejected
          </label>
        </div>

        <button
          type="button"
          onClick={generatePreview}
          className="w-full bg-gray-200 hover:bg-gray-300 text-gray-800 py-2 rounded transition"
        >
          Preview Email
        </button>

        {preview && (
          <div className="bg-gray-50 border p-3 rounded text-sm whitespace-pre-line">
            {preview}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded transition"
        >
          {loading ? "Sending..." : "Send Email"}
        </button>
      </form>

      {message && (
        <div
          className={`mt-4 text-center p-2 rounded ${
            message.type === "success"
              ? "bg-green-100 text-green-800"
              : "bg-red-100 text-red-800"
          }`}
        >
          {message.text}
        </div>
      )}
    </div>
  );
};

export default EmailForm;
