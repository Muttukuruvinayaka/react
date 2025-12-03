import React,{useState} from 'react'

const useForm=(initialValues, validate)=> {
  //  Store all input values
  const [values, setValues] = useState(initialValues);

  //  Store validation errors
  const [errors, setErrors] = useState({});

  //  Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues({
      ...values,
      [name]: value, // dynamically update field
    });

    // optional: live validation
    if (validate) {
      const validationErrors = validate({ ...values, [name]: value });
      setErrors(validationErrors);
    }
  };

  // Handle form submit
  const handleSubmit = (callback) => (e) => {
    e.preventDefault();
    const validationErrors = validate ? validate(values) : {};
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      callback(); //  Only submit if no errors
    }
  };

  // return all helpers
  return { values, errors, handleChange, handleSubmit, setValues };
}

const FormValidate = () => {
     // Validation logic
  const validate = (values) => {
    let errors = {};
    if (!values.name.trim()) {
      errors.name = "Name is required";
    }
    if (!values.email) {
      errors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(values.email)) {
      errors.email = "Email is invalid";
    }
    return errors;
  };

    //  Initialize useForm
  const { values, errors, handleChange, handleSubmit } = useForm(
    { name: "", email: "" },
    validate
  );

  const onSubmit = () => {
    alert(" Form submitted successfully!");
    console.log("Form Data:", values);
  };
  return (
    <div>
        <form onSubmit={handleSubmit(onSubmit)} style={{ maxWidth: "400px", margin: "auto" }}>
      <h2> Registration Form</h2>

      <div>
        <label>Name:</label>
        <input
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
        />
        {errors.name && <p style={{ color: "red" }}>{errors.name}</p>}
      </div>

      <div>
        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={values.email}
          onChange={handleChange}
        />
        {errors.email && <p style={{ color: "red" }}>{errors.email}</p>}
      </div>

      <button type="submit">Submit</button>
    </form>
    </div>
  )
}

export default FormValidate
