import React, { useState } from "react";
import "./ReportIssue.css";

function ReportIssue() {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [description, setDescription] = useState("");
  const [location, setLocation] = useState("");
  const [image, setImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  // Image select hone par
  const handleImageChange = (e) => {
    const selectedImage = e.target.files[0];

    if (!selectedImage) {
      return;
    }

    // Sirf image allow
    if (!selectedImage.type.startsWith("image/")) {
      setMessage("❌ Please select a valid image.");
      return;
    }

    // 5 MB maximum
    if (selectedImage.size > 5 * 1024 * 1024) {
      setMessage("❌ Image size 5 MB se kam honi chahiye.");
      return;
    }

    setImage(selectedImage);

    // Preview
    const previewUrl = URL.createObjectURL(selectedImage);
    setImagePreview(previewUrl);

    setMessage("");
  };

  // Form Submit
  const handleSubmit = async (e) => {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    const formData = new FormData();

    formData.append("title", title);
    formData.append("category", category);
    formData.append("description", description);
    formData.append("location", location);

    // Image optional hai
    if (image) {
      formData.append("image", image);
    }

    try {
      const response = await fetch(
        "http://localhost/CivicConnect/backend/submit_report.php",
        {
          method: "POST",
          body: formData,
        }
      );

      const data = await response.json();

      if (data.success) {
        setMessage("✅ " + data.message);

        // Form reset
        setTitle("");
        setCategory("");
        setDescription("");
        setLocation("");
        setImage(null);
        setImagePreview(null);

        // File input reset
        document.getElementById("image").value = "";
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      console.error("Error:", error);

      setMessage(
        "❌ Server se connection nahi ho pa raha hai."
      );
    }

    setLoading(false);
  };

  return (
    <div className="report-page">
      <div className="report-container">

        <h1>Report an Issue</h1>

        <p className="subtitle">
          Help us improve your community by reporting a local issue.
        </p>

        <form onSubmit={handleSubmit}>

          {/* Issue Title */}
          <div className="form-group">
            <label htmlFor="title">
              Issue Title
            </label>

            <input
              id="title"
              type="text"
              placeholder="Enter issue title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          {/* Category */}
          <div className="form-group">
            <label htmlFor="category">
              Issue Category
            </label>

            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="">
                Select Category
              </option>

              <option value="Road">
                Road
              </option>

              <option value="Garbage">
                Garbage
              </option>

              <option value="Street Light">
                Street Light
              </option>

              <option value="Water">
                Water Supply
              </option>

              <option value="Drainage">
                Drainage
              </option>

              <option value="Other">
                Other
              </option>
            </select>
          </div>

          {/* Description */}
          <div className="form-group">
            <label htmlFor="description">
              Issue Description
            </label>

            <textarea
              id="description"
              placeholder="Describe the issue in detail"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
              rows="5"
              required
            ></textarea>
          </div>

          {/* Location */}
          <div className="form-group">
            <label htmlFor="location">
              Location
            </label>

            <input
              id="location"
              type="text"
              placeholder="Enter issue location"
              value={location}
              onChange={(e) =>
                setLocation(e.target.value)
              }
              required
            />
          </div>

          {/* Image Upload */}
          <div className="form-group">
            <label htmlFor="image">
              Upload Image
              <span className="optional">
                (Optional)
              </span>
            </label>

            <input
              id="image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
            />

            <small className="image-help">
              Upload a photo of the issue. Maximum size: 5 MB.
            </small>
          </div>

          {/* Image Preview */}
          {imagePreview && (
            <div className="image-preview-box">
              <p>Image Preview</p>

              <img
                src={imagePreview}
                alt="Issue Preview"
                className="image-preview"
              />

              <button
                type="button"
                className="remove-image-btn"
                onClick={() => {
                  setImage(null);
                  setImagePreview(null);
                  document.getElementById("image").value = "";
                }}
              >
                Remove Image
              </button>
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            disabled={loading}
          >
            {loading
              ? "Submitting..."
              : "Submit Issue"}
          </button>

        </form>

        {/* Response Message */}
        {message && (
          <div className="response-message">
            {message}
          </div>
        )}

      </div>
    </div>
  );
}

export default ReportIssue;