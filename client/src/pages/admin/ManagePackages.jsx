import { useState, useEffect } from "react";
import axios from "axios";

function ManagePackages() {
  const [packages, setPackages] = useState([]);
  const [form, setForm] = useState({
    title: "",
    destination: "",
    description: "",
    price: "",
    duration: "",
    image: "",
    images: [],
  });
  const [editId, setEditId] = useState(null);
  const [imageInput, setImageInput] = useState("");

  useEffect(() => {
    fetchPackages();
  }, []);

  const fetchPackages = async () => {
    try {
      const res = await axios.get("http://localhost:4000/all-packages");
      setPackages(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleAddImage = () => {
    if (imageInput.trim()) {
      setForm({ ...form, images: [...form.images, imageInput.trim()] });
      setImageInput("");
    }
  };

  const handleRemoveImage = (index) => {
    const newImages = form.images.filter((_, i) => i !== index);
    setForm({ ...form, images: newImages });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editId) {
        await axios.put(`http://localhost:4000/edit-package/${editId}`, form);
        alert("Package Updated!");
        setEditId(null);
      } else {
        await axios.post("http://localhost:4000/add-package", form);
        alert("Package Added!");
      }
      setForm({
        title: "",
        destination: "",
        description: "",
        price: "",
        duration: "",
        image: "",
        images: [],
      });
      fetchPackages();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = (pkg) => {
    setEditId(pkg._id);
    setForm({
      title: pkg.title,
      destination: pkg.destination,
      description: pkg.description,
      price: pkg.price,
      duration: pkg.duration,
      image: pkg.image,
      images: pkg.images || [],
    });
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure?")) {
      try {
        await axios.delete(`http://localhost:4000/delete-package/${id}`);
        alert("Package Deleted!");
        fetchPackages();
      } catch (err) {
        console.log(err);
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-8">
      <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
        Manage Packages
      </h2>

      <div className="bg-white p-6 rounded-xl shadow-md max-w-2xl mx-auto mb-10">
        <h3 className="text-xl font-bold text-gray-800 mb-4">
          {editId ? "Edit Package" : "Add New Package"}
        </h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            name="title"
            placeholder="Package Title"
            value={form.title}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />
          <input
            type="text"
            name="destination"
            placeholder="Destination"
            value={form.destination}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />
          <textarea
            name="description"
            placeholder="Description"
            value={form.description}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            rows="3"
            required
          />
          <input
            type="number"
            name="price"
            placeholder="Price (Rs.)"
            value={form.price}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />
          <input
            type="text"
            name="duration"
            placeholder="Duration (e.g. 3 Days / 2 Nights)"
            value={form.duration}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
            required
          />
          <input
            type="text"
            name="image"
            placeholder="Main Image URL"
            value={form.image}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
          />

          {/* Multiple Images */}
          <div className="border p-3 rounded-lg">
            <p className="text-gray-700 font-semibold mb-2">
              Additional Images
            </p>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                placeholder="Paste image URL here"
                value={imageInput}
                onChange={(e) => setImageInput(e.target.value)}
                className="flex-1 border p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-400"
              />
              <button
                type="button"
                onClick={handleAddImage}
                className="bg-orange-500 text-white px-4 py-2 rounded-lg hover:bg-orange-600 font-semibold"
              >
                Add
              </button>
            </div>
            {form.images.length > 0 && (
              <div className="space-y-2">
                {form.images.map((img, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 bg-gray-50 p-2 rounded-lg"
                  >
                    <img
                      src={img}
                      alt={`img-${index}`}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                    <p className="text-gray-500 text-sm flex-1 truncate">
                      {img}
                    </p>
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(index)}
                      className="bg-red-500 text-white px-2 py-1 rounded-lg text-sm hover:bg-red-600"
                    >
                      Remove
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-orange-500 text-white py-3 rounded-lg hover:bg-orange-600 font-semibold"
          >
            {editId ? "Update Package" : "Add Package"}
          </button>
          {editId && (
            <button
              type="button"
              onClick={() => {
                setEditId(null);
                setForm({
                  title: "",
                  destination: "",
                  description: "",
                  price: "",
                  duration: "",
                  image: "",
                  images: [],
                });
              }}
              className="w-full bg-gray-400 text-white py-3 rounded-lg hover:bg-gray-500 font-semibold"
            >
              Cancel
            </button>
          )}
        </form>
      </div>

      <div className="max-w-4xl mx-auto space-y-4">
        {packages.map((pkg) => (
          <div
            key={pkg._id}
            className="bg-white p-5 rounded-xl shadow-md flex justify-between items-center"
          >
            <div className="flex gap-4 items-center">
              <img
                src={pkg.image || "https://via.placeholder.com/100"}
                alt={pkg.title}
                className="w-16 h-16 object-cover rounded-lg"
              />
              <div>
                <h3 className="text-lg font-bold text-gray-800">{pkg.title}</h3>
                <p className="text-orange-500">{pkg.destination}</p>
                <p className="text-green-600 font-semibold">Rs.{pkg.price}</p>
                {pkg.images && pkg.images.length > 0 && (
                  <p className="text-gray-400 text-sm">
                    {pkg.images.length} additional images
                  </p>
                )}
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => handleEdit(pkg)}
                className="bg-yellow-400 text-white px-4 py-2 rounded-lg hover:bg-yellow-500 font-semibold"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(pkg._id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 font-semibold"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ManagePackages;