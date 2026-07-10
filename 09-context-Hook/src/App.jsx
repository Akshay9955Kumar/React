// import  { createContext , useState } from 'react'
// import ChildA from './assets/components/childA';

// // const UserContext = createContext();
// const ThemeContext = createContext();

// const App = () => {
// // const [user , setUser] = useState ({name: "akshay"});
// const [theme, setTheme] = useState('light');

//   return (
//     <div>

//       <ThemeContext.Provider value={theme}>
//         <ChildA/>
//       </ThemeContext.Provider>



//       {/* <UserContext.Provider value= {user}>
//         <ChildA/>
//       </UserContext.Provider>
//        */}
     
//     </div>
//   )
// }

// export default App
// //export {UserContext}
// export {ThemeContext}

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

const locations = [
  { value: 'new-york', label: 'New York' },
  { value: 'california', label: 'California' },
  { value: 'texas', label: 'Texas' },
  { value: 'florida', label: 'Florida' },
  { value: 'illinois', label: 'Illinois' },
  { value: 'pennsylvania', label: 'Pennsylvania' },
  { value: 'ohio', label: 'Ohio' },
  { value: 'georgia', label: 'Georgia' }
];

function FormExample() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    reset}
   = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      location: ''
    
    }
  });

  const [dateOfBirth, setDateOfBirth] = useState(null);

  const onSubmit = (data) => {
    const formData = {
      ...data,
      dateOfBirth: dateOfBirth
    };
    console.log('Form Data:', formData);
    alert(JSON.stringify(formData, null, 2));
  };

  return (



    <div style={{ maxWidth: '500px', margin: '50px auto', padding: '20px', backgroundColor: '#f5f5f5', borderRadius: '8px' }}>
      <h2 style={{ textAlign: 'center', marginBottom: '30px' }}>Registration Form</h2>

      <form onSubmit={handleSubmit(onSubmit)}>

        {/* First Name Field */}
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="firstName" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            First Name <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            id="firstName"
            type="text"
            placeholder="Enter first name (min 3 characters)"
            {...register('firstName', {
              required: 'First name is required',
              minLength: {
                value: 3,
                message: 'First name must be at least 3 characters'
              },
              maxLength: {
                value: 50,
                message: 'First name cannot exceed 50 characters'
              }
            })}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '14px',
              border: errors.firstName ? '2px solid #ff6b6b' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.firstName && (
            <span style={{ color: '#ff6b6b', fontSize: '13px', marginTop: '5px', display: 'block' }}>
              ✗ {errors.firstName.message}
            </span>
          )}
        </div>

        {/* Last Name Field */}
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="lastName" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Last Name <span style={{ color: 'red' }}>*</span>
          </label>
          <input
            id="lastName"
            type="text"
            placeholder="Enter last name (min 3 characters)"
            {...register('lastName', {
              required: 'Last name is required',
              minLength: {
                value: 3,
                message: 'Last name must be at least 3 characters'
              },
              maxLength: {
                value: 50,
                message: 'Last name cannot exceed 50 characters'
              }
            })}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '14px',
              border: errors.lastName ? '2px solid #ff6b6b' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {errors.lastName && (
            <span style={{ color: '#ff6b6b', fontSize: '13px', marginTop: '5px', display: 'block' }}>
              ✗ {errors.lastName.message}
            </span>
          )}
        </div>

        {/* Date of Birth Field with Calendar */}
        <div style={{ marginBottom: '20px' }}>
          <label htmlFor="dateOfBirth" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            Date of Birth <span style={{ color: 'red' }}>*</span>
          </label>
          <DatePicker
            selected={dateOfBirth}
            onChange={(date) => setDateOfBirth(date)}
            dateFormat="MM/dd/yyyy"
            showYearDropdown
            showMonthDropdown
            dropdownMode="select"
            scrollableYearDropdown
            yearDropdownItemNumber={100}
            maxDate={new Date()}
            placeholderText="MM/DD/YYYY (Click to open calendar)"
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '14px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box'
            }}
          />
          {!dateOfBirth && (
            <span style={{ color: '#999', fontSize: '13px', marginTop: '5px', display: 'block' }}>
              Select your date of birth from the calendar
            </span>
          )}
        </div>

        {/* City or State Field */}
        <div style={{ marginBottom: '30px' }}>
          <label htmlFor="location" style={{ display: 'block', marginBottom: '5px', fontWeight: 'bold' }}>
            City or State <span style={{ color: 'red' }}>*</span>
          </label>
          <select
            id="location"
            {...register('location', {
              required: 'Please select a city or state'
            })}
            style={{
              width: '100%',
              padding: '10px',
              fontSize: '14px',
              border: errors.location ? '2px solid #ff6b6b' : '1px solid #ddd',
              borderRadius: '4px',
              boxSizing: 'border-box',
              backgroundColor: 'white'
            }}
          >
            <option value="">-- Select City/State --</option>
            {locations.map((loc) => (
              <option key={loc.value} value={loc.value}>
                {loc.label}
              </option>
            ))}
          </select>
          {errors.location && (
            <span style={{ color: '#ff6b6b', fontSize: '13px', marginTop: '5px', display: 'block' }}>
              ✗ {errors.location.message}
            </span>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '16px',
            fontWeight: 'bold',
            transition: 'background-color 0.3s'
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#0056b3'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#007bff'}
        >
          Submit Form
        </button>
      </form>
    </div>
  );
}

export default FormExample;