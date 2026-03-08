import React, { useState } from "react";

function Register({ onNameSubmit, onIncomeSubmit, step, user }) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [income, setIncome] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (step === 1) {
      const fullName = `${firstName.trim()} ${lastName.trim()}`;
      onNameSubmit(fullName);
    } else {
      onIncomeSubmit(income);
    }
  };

  return (
    <div className="register-container" style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '20px',
      fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif'
    }}>
      <div className="register-box" style={{
        background: 'rgba(255, 255, 255, 0.95)',
        padding: '50px 40px',
        borderRadius: '20px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.1)',
        width: '100%',
        maxWidth: '400px',
        textAlign: 'center',
        border: '1px solid rgba(255, 255, 255, 0.2)'
      }}>
        <h2 style={{ margin: '0 0 20px 0', color: '#1e293b', fontSize: '28px', fontWeight: '700' }}>
          {step === 1 ? 'Register' : 'Set Your Income'}
        </h2>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', marginBottom: '30px' }}>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: step >= 1 ? '#2563eb' : '#d1d5db', transform: step >= 1 ? 'scale(1.2)' : 'scale(1)' }}></div>
          <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: step >= 2 ? '#2563eb' : '#d1d5db', transform: step >= 2 ? 'scale(1.2)' : 'scale(1)' }}></div>
        </div>

        <form onSubmit={handleSubmit} style={{ margin: '20px 0' }}>
          {step === 1 ? (
            <>
              <div style={{ marginBottom: '25px' }}>
                <input
                  type="text"
                  placeholder="First Name"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  style={{
                    width: '100%', padding: '15px 0 5px 0', border: 'none',
                    borderBottom: '2px solid #e5e7eb', background: 'transparent',
                    fontSize: '16px', outline: 'none'
                  }}
                  required
                />
              </div>
              <div style={{ marginBottom: '25px' }}>
                <input
                  type="text"
                  placeholder="Last Name"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  style={{
                    width: '100%', padding: '15px 0 5px 0', border: 'none',
                    borderBottom: '2px solid #e5e7eb', background: 'transparent',
                    fontSize: '16px', outline: 'none'
                  }}
                  required
                />
              </div>
            </>
          ) : (
            <>
              <p style={{ color: '#1e293b', fontSize: '20px', margin: '0 0 30px 0', fontWeight: '500' }}>
                Welcome, <strong>{user}</strong>!
              </p>
              <div style={{ marginBottom: '25px' }}>
                <input
                  type="number"
                  placeholder="Monthly Income (₹)"
                  value={income}
                  onChange={(e) => setIncome(e.target.value)}
                  style={{
                    width: '100%', padding: '15px 0 5px 0', border: 'none',
                    borderBottom: '2px solid #e5e7eb', background: 'transparent',
                    fontSize: '16px', outline: 'none'
                  }}
                  required
                />
              </div>
            </>
          )}
          <button
            type="submit"
            style={{
              width: '100%', padding: '15px', background: 'linear-gradient(135deg, #2563eb, #1d4ed8)',
              color: 'white', border: 'none', borderRadius: '12px', fontSize: '16px',
              fontWeight: '600', cursor: 'pointer', marginTop: '10px'
            }}
          >
            {step === 1 ? 'Continue' : 'Start Tracking'}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
