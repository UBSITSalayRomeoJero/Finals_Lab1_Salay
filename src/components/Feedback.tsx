import { useState, type FormEvent } from "react";

const Feedback: React.FC = () => {
  const [formData, setFormData] = useState({
    studentName: "",
    course: "",
    rating: "",
    comments: ""
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (
      !formData.studentName ||
      !formData.course ||
      !formData.rating ||
      !formData.comments
    ) {
      alert("All fields are required!");
      return;
    }

    try {
      const res = await fetch("http://localhost:5000/feedback", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          rating: Number(formData.rating)
        })
      });

      const data = await res.json();
      alert(data.message);

      setFormData({
        studentName: "",
        course: "",
        rating: "",
        comments: ""
      });

    } catch (err) {
      alert("Error submitting feedback");
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        name="studentName"
        placeholder="Student Name"
        value={formData.studentName}
        onChange={handleChange}
      />

      <select name="course" value={formData.course} onChange={handleChange}>
        <option value="">Select Course</option>
        <option value="Math">Math</option>
        <option value="Programming">Programming</option>
        <option value="Database">Database</option>
      </select>

      <div>
        {[1, 2, 3, 4, 5].map((num) => (
          <label key={num}>
            <input
              type="radio"
              name="rating"
              value={num}
              checked={formData.rating === String(num)}
              onChange={handleChange}
            />
            {num}
          </label>
        ))}
      </div>

      <textarea
        name="comments"
        placeholder="Comments"
        value={formData.comments}
        onChange={handleChange}
      />

      <button type="submit">Submit Feedback</button>
    </form>
  );
};

export default Feedback;