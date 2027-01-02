
import { useState } from "react";
import { X, Send } from "lucide-react";

function CreatePost({ clients, onSave, onClose }) {
  const [formData, setFormData] = useState({
    title: "",
    clientId: "",
    platform: "Instagram",
    date: "",
    caption: "",
    status: "Idea",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.clientId) {
      alert("Please select a client.");
      return;
    }

    const selectedClient = clients.find(
      (client) => client.id === Number(formData.clientId)
    );

    const newPost = {
      id: Date.now(),
      ...formData,
      clientId: Number(formData.clientId),
      client: selectedClient.name,
    };

    onSave(newPost);
    onClose();
  };

  return (
    <div className="modal-overlay">
      <div className="create-post-modal">
        <div className="modal-header">
          <div>
            <h2>Create New Post</h2>
            <p>Plan your next social media post.</p>
          </div>

          <button className="close-modal" onClick={onClose} type="button">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <label>Post Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter post title"
            required
          />

          <label>Client</label>
          <select
            name="clientId"
            value={formData.clientId}
            onChange={handleChange}
            required
          >
            <option value="">Select client</option>
            {clients.map((client) => (
              <option key={client.id} value={client.id}>
                {client.name}
              </option>
            ))}
          </select>

          <label>Platform</label>
          <select
            name="platform"
            value={formData.platform}
            onChange={handleChange}
          >
            <option>Instagram</option>
            <option>Facebook</option>
            <option>LinkedIn</option>
            <option>TikTok</option>
            <option>X</option>
          </select>

          <label>Publishing Date</label>
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            required
          />

          <label>Caption</label>
          <textarea
            name="caption"
            value={formData.caption}
            onChange={handleChange}
            placeholder="Write your post caption..."
            rows="4"
            required
          />

          <label>Post Status</label>
          <select
            name="status"
            value={formData.status}
            onChange={handleChange}
          >
            <option>Idea</option>
            <option>Draft</option>
            <option>Approved</option>
            <option>Posted</option>
          </select>

          <div className="modal-actions">
            <button type="button" className="cancel-button" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="create-button">
              <Send size={16} />
              Save Post
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreatePost;
