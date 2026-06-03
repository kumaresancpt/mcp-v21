import React, { useState } from 'react'
import Logo from '../components/Logo'
import RoleSelector from '../components/RoleSelector'
import LoginForm from '../components/LoginForm'
import SignUpLink from '../components/SignUpLink'

type Role = 'Admin' | 'Receptionist' | 'Security Guard'

// Figma assets
const backgroundImg = 'https://www.figma.com/api/mcp/asset/482ad880-e697-4225-89ee-fa804225ed19'

const LoginPage: React.FC = () => {
  const [selectedRole, setSelectedRole] = useState<Role>('Admin')
  const [showPassword, setShowPassword] = useState(false)
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [keepLoggedIn, setKeepLoggedIn] = useState(false)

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
      {/* Left Panel — Background Photo from Figma node 40:5198 */}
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
        aria-label="Two professionals shaking hands at a gated building"
      >
        <img
          src={backgroundImg}
          alt=""
          style={{
            position: 'absolute',
            width: '98.33%',
            height: '100%',
            left: '-24.21%',
            top: '0.03%',
            objectFit: 'cover',
            objectPosition: 'center',
          }}
        />
      </div>

      {/* Right Panel — White Card */}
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
        }}
      >
        {/* Logo — positioned at top */}
        <div style={{ 
          flexShrink: 0, 
          padding: '103px 0 0 142px',
          height: '180px',
        }}>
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
            paddingBottom: '80px',
            gap: '0',
            overflowY: 'auto',
          }}
        >
          {/* "Login" heading + "Welcome to Visitor" subtitle */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '5px',
              marginBottom: '32px',
              textAlign: 'center',
            }}
          >
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 600,
                fontSize: '33px',
                color: '#5B21B6',
                lineHeight: '41.6px',
                margin: 0,
                letterSpacing: '0.208px',
              }}
            >
              Login
            </p>
            <p
              style={{
                fontFamily: "'Inter', sans-serif",
                fontWeight: 400,
                fontSize: '20px',
                color: '#474A5F',
                margin: 0,
                letterSpacing: '0.208px',
              }}
            >
              Welcome to Visitor
            </p>
          </div>

          {/* Role selector pill */}
          <RoleSelector selectedRole={selectedRole} onRoleChange={setSelectedRole} />

          {/* Login form fields */}
          <LoginForm selectedRole={selectedRole} />

          {/* Sign-up link */}
          <SignUpLink />
        </div>

        {/* Copyright footer — pinned to bottom of flex column */}
        <div style={{ flexShrink: 0, textAlign: 'center', padding: '0 40px 41px' }}>
          <p
            style={{
              fontFamily: 'Inter, sans-serif',
              fontWeight: 400,
              fontSize: '14px',
              color: '#292D32',
              margin: 0,
              whiteSpace: 'nowrap',
            }}
          >
            Copyright 2026 Changepond. All Rights Reserved.
          </p>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
