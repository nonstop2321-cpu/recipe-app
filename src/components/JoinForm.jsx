import { useEffect, useState } from "react";
import SuccessMessage from "./SuccessMessage";

function JoinForm() {
  const [positions, setPositions] = useState([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    position_id: null,
    photo: null,
  });

  useEffect(() => {
    const getPositions = async () => {
      try {
        const response = await fetch(
          "https://frontend-test-assignment-api.abz.agency/api/v1/positions"
        );
        const data = await response.json();

        if (data.success) {
          setPositions(data.positions);

          if (data.positions.length > 0) {
            setFormData((prev) => ({
              ...prev,
              position_id: data.positions[0].id,
            }));
          }
        }
      } catch (error) {
        console.error("Error loading positions:", error);
      }
    };

    getPositions();
  }, []);

  const handleChange = (e) => {
    const { name, value, files, type } = e.target;

    if (type === "file") {
      setFormData((prev) => ({
        ...prev,
        photo: files[0] || null,
      }));
      return;
    }

    setFormData((prev) => ({
      ...prev,
      [name]: name === "position_id" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError("");

    try {
      setLoading(true);

      const tokenResponse = await fetch(
        "https://frontend-test-assignment-api.abz.agency/api/v1/token"
      );
      const tokenData = await tokenResponse.json();
      const token = tokenData.token;

      const body = new FormData();
      body.append("name", formData.name);
      body.append("email", formData.email);
      body.append("phone", formData.phone);
      body.append("position_id", formData.position_id);
      body.append("photo", formData.photo);

      const response = await fetch(
        "https://frontend-test-assignment-api.abz.agency/api/v1/users",
        {
          method: "POST",
          headers: {
            Token: token,
          },
          body,
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        console.log("Submit error full:", data);
        console.log("Fails:", data.fails);
        setSubmitError(data.message || "Registration failed");
        return;
      }

      setFormData({
        name: "",
        email: "",
        phone: "",
        position_id: positions.length ? positions[0].id : null,
        photo: null,
      });

      setIsSuccess(true);
    } catch (error) {
      console.error("Error submitting form:", error);
      setSubmitError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <section id="signup" className="section">
        <div className="container">
          <SuccessMessage />
        </div>
      </section>
    );
  }

  return (
    <section id="signup" className="section">
      <div className="container">
        <h2 className="section-title">Working with POST request</h2>

        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            className="form-field"
            type="text"
            name="name"
            placeholder="Your name"
            value={formData.name}
            onChange={handleChange}
            required
            minLength={2}
          />

          <input
            className="form-field"
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            onChange={handleChange}
            required
          />

          <input
            className="form-field"
            type="tel"
            name="phone"
            placeholder="Phone"
            value={formData.phone}
            onChange={handleChange}
            pattern="^\+380\d{9}$"
            required
          />

          <p className="form-subtext">+38 (XXX) XXX - XX - XX</p>

          <div className="radio-group">
            <p className="radio-group__title">Select your position</p>

            {positions.map((position) => (
              <label className="radio-option" key={position.id}>
                <input
                  type="radio"
                  name="position_id"
                  value={position.id}
                  checked={formData.position_id === position.id}
                  onChange={handleChange}
                />
                {position.name}
              </label>
            ))}
          </div>

          <div className="file-row">
            <label className="file-row__button">
              Upload
              <input
                type="file"
                name="photo"
                accept=".jpg,.jpeg"
                onChange={handleChange}
                required
              />
            </label>

            <div className="file-row__text">
              {formData.photo ? formData.photo.name : "Upload your photo"}
            </div>
          </div>

          <div className="form-submit">
            <button className="main-button" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Sign up"}
            </button>
          </div>

          {submitError && (
            <p
              style={{
                color: "red",
                textAlign: "center",
                marginTop: "16px",
              }}
            >
              {submitError}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}

export default JoinForm;