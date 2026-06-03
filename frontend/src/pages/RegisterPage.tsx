import React from 'react'
import { Link } from 'react-router-dom'
import HeroImage from '../components/HeroImage'
import RegisterForm from '../components/RegisterForm'
import Logo from '../components/Logo'

const RegisterPage: React.FC = () => {
  return (
    <div
      style={{
        display: 'flex',
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
        position: 'relative',
        backgroundColor: '#ffffff',
      }}
    >
      {/* Left Panel — Hero Image (1440px × 885px) */}
      <div
        style={{
          position: 'absolute',
          width: '1440px',
          height: '885px',
          left: 0,
          top: 0,
          overflow: 'hidden',
        }}
        role="img"
        aria-label="Two professionals meeting on a building balcony"
      >
        <HeroImage alt="Two professionals meeting on a building balcony" />
      </div>

      {/* Right Panel — White Card with Registration Form (596px × 885px) */}
      <div
        style={{
          position: 'absolute',
          width: '596px',
          height: '885px',
          right: 0,
          top: 0,
          backgroundColor: '#ffffff',
          borderTopLeftRadius: '56px',
          borderBottomLeftRadius: '56px',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 1,
          overflowY: 'auto',
        }}
      >
        {/* Logo row — positioned at top with fixed spacing */}
        <div
          style={{
            flexShrink: 0,
            padding: '103px 0 0 142px',
            height: '180px',
          }}
        >
          <Logo />
        </div>

        {/* Main content — fills remaining height, centres the stack vertically */}
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '20px',
            paddingBottom: '80px',
          }}
        >
          {/* Register heading + subtitle */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '5px',
              letterSpacing: '0.208px',
            }}
          >
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontWeight: 600,
                fontSize: '33px',
                color: '#5B21B6',
                lineHeight: '41.6px',
                margin: 0,
                letterSpacing: '0.208px',
              }}
            >
              Register
            </p>
            <p
              style={{
                fontFamily: 'Inter, sans-serif',
                fontSize: '14px',
                color: '#747474',
                lineHeight: '17.64px',
                margin: 0,
              }}
            >
              Create your account to get started
            </p>
          </div>

          {/* Registration Form */}
          <div style={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
            <RegisterForm />
          </div>

          {/* Login Link */}
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontSize: '14px',
              color: '#747474',
              margin: '16px 0 0 0',
              textAlign: 'center',
            }}
          >
            Already have an account?{' '}
            <Link
              to="/login"
              style={{
                color: '#5B21B6',
                textDecoration: 'none',
                fontWeight: 600,
              }}
            >
              Login here
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage
