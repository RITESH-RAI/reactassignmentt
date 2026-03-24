import React, { Component } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";

class StudentForm extends Component {
  constructor(props) {
    super(props);
    this.state = {
      submittedData: null,
    };
  }

  // Validation function
  validate = (values) => {
    const errors = {};
    if (!values.name) {
      errors.name = "Name is Required";
    }

    if (!values.email) {
      errors.email = "Email is Required";
    } else if (!/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(values.email)) {
      errors.email = "Invalid email address";
    }

    if (!values.qualification) {
      errors.qualification = "Qualification is Required";
    }

    return errors;
  };

  handleSubmit = (values, { setSubmitting, resetForm }) => {
    // Simulate API call or processing
    setTimeout(() => {
      this.setState({ submittedData: values });
      setSubmitting(false);
      resetForm();
    }, 400);
  };

  render() {
    const { submittedData } = this.state;

    return (
      <div className="form-container">
        <h2>Register</h2>
        <Formik
          initialValues={{ name: "", email: "", qualification: "" }}
          validate={this.validate}
          onSubmit={this.handleSubmit}
        >
          {({ isSubmitting }) => (
            <Form className="student-form">
              <div className="form-group">
                <label htmlFor="name">Name</label>
                <Field
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Enter your full name"
                />
                <ErrorMessage name="name" component="div" className="error" />
              </div>

              <div className="form-group">
                <label htmlFor="email">Email</label>
                <Field
                  type="email"
                  name="email"
                  id="email"
                  placeholder="Enter your email"
                />
                <ErrorMessage name="email" component="div" className="error" />
              </div>

              <div className="form-group">
                <label htmlFor="qualification">Qualification</label>
                <Field as="select" name="qualification" id="qualification">
                  <option value="" disabled>
                    Select your qualification
                  </option>
                  <option value="High School">High School</option>
                  <option value="B.Tech">B.Tech</option>
                  <option value="B.Sc">B.Sc</option>
                  <option value="M.Tech">M.Tech</option>
                  <option value="Other">Other</option>
                </Field>
                <ErrorMessage
                  name="qualification"
                  component="div"
                  className="error"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="submit-btn"
              >
                {isSubmitting ? "Submitting..." : "Submit"}
              </button>
            </Form>
          )}
        </Formik>

        {submittedData && (
          <div className="submitted-data">
            <h3>Student Details:</h3>
            <p>
              <strong>Name:</strong> {submittedData.name}
            </p>
            <p>
              <strong>Email:</strong> {submittedData.email}
            </p>
            <p>
              <strong>Qualification:</strong> {submittedData.qualification}
            </p>
          </div>
        )}
      </div>
    );
  }
}

export default StudentForm;
