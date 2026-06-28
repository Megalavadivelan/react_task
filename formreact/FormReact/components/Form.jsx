import "../style/Form.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useForm } from "react-hook-form";

function Form() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const submitUser = async (data) => {
    console.log(data);

    await axios.post(
      "http://localhost:2121/form/create",
      data
    );

    console.log("User created successfully");
    reset();
  };

  return (
    <>
      <div className="navbar">
        <button
          className="view-btn"
          onClick={() => navigate("/users")}
        >
          View All Users
        </button>
      </div>

      <div className="container">
        <h1>Student Registration Form</h1>

        <form onSubmit={handleSubmit(submitUser)}>

          {/* Name */}
          <div className="form-group">
            <label>Name</label>

            <input
              type="text"
              placeholder="Enter your name"
              className={errors.name ? "input-error" : ""}
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 3,
                  message: "Name must be at least 3 characters",
                },
                pattern: {
                  value: /^[A-Za-z ]+$/,
                  message: "Only alphabets are allowed",
                },
              })}
            />

            {errors.name && (
              <p className="error">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div className="form-group">
            <label>Email</label>

            <input
              type="email"
              placeholder="Enter your email"
              className={errors.email ? "input-error" : ""}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              })}
            />

            {errors.email && (
              <p className="error">{errors.email.message}</p>
            )}
          </div>

          {/* Age */}
          <div className="form-group">
            <label>Age</label>

            <input
              type="number"
              placeholder="Enter your age"
              className={errors.age ? "input-error" : ""}
              {...register("age", {
                required: "Age is required",
                min: {
                  value: 18,
                  message: "Minimum age is 18",
                },
                max: {
                  value: 60,
                  message: "Maximum age is 60",
                },
              })}
            />

            {errors.age && (
              <p className="error">{errors.age.message}</p>
            )}
          </div>

          {/* Phone */}
          <div className="form-group">
            <label>Phone Number</label>

            <input
              type="text"
              placeholder="Enter your phone number"
              className={errors.phone ? "input-error" : ""}
              {...register("phone", {
                required: "Phone number is required",
                pattern: {
                  value: /^[6-9]\d{9}$/,
                  message: "Enter a valid 10-digit phone number",
                },
              })}
            />

            {errors.phone && (
              <p className="error">{errors.phone.message}</p>
            )}
          </div>

          {/* Grade */}
          <div className="form-group">
            <label>Grade</label>

            <input
              type="text"
              placeholder="Enter your grade"
              className={errors.grade ? "input-error" : ""}
              {...register("grade", {
                required: "Grade is required",
              })}
            />

            {errors.grade && (
              <p className="error">{errors.grade.message}</p>
            )}
          </div>

          <button type="submit" className="submit-btn">
            Submit
          </button>

        </form>
      </div>
    </>
  );
}

export default Form;