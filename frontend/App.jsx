import { useState } from 'react'
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ToastContainer, toast } from 'react-toastify'
import {
  FaArrowRight,
  FaBell,
  FaCheckCircle,
  FaFileDownload,
  FaIdCard,
  FaPhoneAlt,
  FaShieldAlt,
  FaUsers,
} from 'react-icons/fa'
import 'react-toastify/dist/ReactToastify.css'
import './App.css'

const registrationOptions = [
  {
    id: 'individual-nida',
    label: 'Individual with NIDA',
    badge: 'A - NIDA',
    description: 'Fastest path with instant TIN issuance in under 5 seconds.',
  },
  {
    id: 'individual-manual',
    label: 'Individual without NIDA',
    badge: 'C - Manual',
    description: 'Manual verification within 24 hours.',
  },
  {
    id: 'business',
    label: 'Business / Company',
    badge: 'B - Company',
    description: 'Register with BRELA verification.',
  },
  {
    id: 'non-resident',
    label: 'Non-Resident',
    badge: 'D - Resident',
    description: 'For foreign taxpayers and overseas investors.',
  },
]

const stats = [
  { label: 'Taxpayers served', value: '1.2M+' },
  { label: 'Average TIN issuance', value: '< 5 sec' },
  { label: 'SLA for manual reviews', value: '24 hrs' },
]

const profileHighlights = [
  { icon: FaShieldAlt, title: 'Secure verification', description: 'OTP and identity checks protect every application.' },
  { icon: FaUsers, title: 'Fast TIN issuance', description: 'Qualified applicants receive a TIN without delay.' },
  { icon: FaFileDownload, title: 'Digital certificate', description: 'Download the TIN certificate and registration summary.' },
]

const buildInitialForm = () => ({
  'individual-nida': {
    nidaNumber: '',
    phone: '',
    otp: '',
    fullName: '',
    email: '',
    residentialAddress: '',
    password: '',
    confirmPassword: '',
    compliance: false,
    digitalSignature: '',
  },
  'individual-manual': {
    fullName: '',
    dob: '',
    gender: 'Male',
    phone: '',
    email: '',
    residentialAddress: '',
    occupation: '',
    nationality: 'Tanzanian',
    verificationMethod: 'Video Call',
    compliance: false,
    digitalSignature: '',
  },
  business: {
    brelaNumber: '',
    businessType: 'Sole Proprietorship',
    businessAddress: '',
    businessPhone: '',
    businessEmail: '',
    sector: 'Services',
    businessStarted: '',
    annualTurnover: 'Below TSh 10M',
    employees: '1',
    compliance: false,
    digitalSignature: '',
  },
  'non-resident': {
    fullName: '',
    nationality: '',
    passportNumber: '',
    passportExpiry: '',
    phone: '',
    email: '',
    residentialAddress: '',
    purpose: 'Business',
    compliance: false,
    digitalSignature: '',
  },
})

const stepTitles = {
  'individual-nida': ['NIDA verification', 'Personal details', 'Document upload', 'Review & submit'],
  'individual-manual': ['Profile details', 'Address & occupation', 'Document upload', 'Review & submit'],
  business: ['BRELA verification', 'Business information', 'Document upload', 'Review & submit'],
  'non-resident': ['Identity details', 'Address & purpose', 'Document upload', 'Review & submit'],
}

const fieldDefinitions = {
  'individual-nida': [
    { key: 'nidaNumber', label: 'NIDA number', type: 'text', placeholder: 'e.g. 19991234567890123456' },
    { key: 'phone', label: 'Mobile phone number', type: 'tel', placeholder: '+255 712 345 678' },
    { key: 'otp', label: 'OTP verification code', type: 'text', placeholder: '6-digit OTP' },
    { key: 'fullName', label: 'Full name', type: 'text', placeholder: 'Full legal name' },
    { key: 'email', label: 'Email address', type: 'email', placeholder: 'name@example.com' },
    { key: 'residentialAddress', label: 'Residential address', type: 'text', placeholder: 'Street, ward, district' },
    { key: 'password', label: 'Create password', type: 'password', placeholder: 'Minimum 8 characters' },
    { key: 'confirmPassword', label: 'Confirm password', type: 'password', placeholder: 'Repeat password' },
    { key: 'compliance', label: 'I confirm all information is true and correct', type: 'checkbox' },
    { key: 'digitalSignature', label: 'Digital signature', type: 'text', placeholder: 'Type your full name' },
  ],
  'individual-manual': [
    { key: 'fullName', label: 'Full name', type: 'text', placeholder: 'Full legal name' },
    { key: 'dob', label: 'Date of birth', type: 'date' },
    { key: 'gender', label: 'Gender', type: 'select', options: ['Male', 'Female', 'Other'] },
    { key: 'phone', label: 'Mobile phone number', type: 'tel', placeholder: '+255 712 345 678' },
    { key: 'email', label: 'Email address', type: 'email', placeholder: 'name@example.com' },
    { key: 'residentialAddress', label: 'Residential address', type: 'text', placeholder: 'Street, ward, district' },
    { key: 'occupation', label: 'Occupation', type: 'text', placeholder: 'e.g. Teacher' },
    { key: 'nationality', label: 'Nationality', type: 'select', options: ['Tanzanian', 'Kenyan', 'Ugandan', 'Burundian', 'Rwandan', 'Other'] },
    { key: 'verificationMethod', label: 'Verification method', type: 'select', options: ['Video Call', 'Manual Officer Review'] },
    { key: 'compliance', label: 'I declare the information is accurate', type: 'checkbox' },
    { key: 'digitalSignature', label: 'Digital signature', type: 'text', placeholder: 'Type your full name' },
  ],
  business: [
    { key: 'brelaNumber', label: 'BRELA registration number', type: 'text', placeholder: 'e.g. 123456789' },
    { key: 'businessType', label: 'Business type', type: 'select', options: ['Sole Proprietorship', 'Partnership', 'Private Company', 'Public Company', 'NGO', 'Charity'] },
    { key: 'businessAddress', label: 'Business address', type: 'text', placeholder: 'Street, region, district' },
    { key: 'businessPhone', label: 'Business phone', type: 'tel', placeholder: '+255 712 345 678' },
    { key: 'businessEmail', label: 'Business email', type: 'email', placeholder: 'info@company.tz' },
    { key: 'sector', label: 'Sector / industry', type: 'select', options: ['Agriculture', 'Manufacturing', 'Services', 'Technology', 'Mining', 'Construction', 'Education', 'Health', 'Finance', 'Transport', 'Hospitality', 'Real Estate', 'Retail', 'Wholesale'] },
    { key: 'businessStarted', label: 'Date business commenced', type: 'date' },
    { key: 'annualTurnover', label: 'Estimated annual turnover', type: 'select', options: ['Below TSh 10M', 'TSh 10M - 50M', 'TSh 50M - 200M', 'Above TSh 200M'] },
    { key: 'employees', label: 'Number of employees', type: 'number', placeholder: '1' },
    { key: 'compliance', label: 'I confirm the company information is true', type: 'checkbox' },
    { key: 'digitalSignature', label: 'Authorized signatory', type: 'text', placeholder: 'Type full name' },
  ],
  'non-resident': [
    { key: 'fullName', label: 'Full name', type: 'text', placeholder: 'Full legal name' },
    { key: 'nationality', label: 'Country of origin', type: 'text', placeholder: 'e.g. USA' },
    { key: 'passportNumber', label: 'Passport number', type: 'text', placeholder: 'Passport number' },
    { key: 'passportExpiry', label: 'Passport expiry date', type: 'date' },
    { key: 'phone', label: 'Phone number', type: 'tel', placeholder: '+1 555 123 4567' },
    { key: 'email', label: 'Email address', type: 'email', placeholder: 'name@example.com' },
    { key: 'residentialAddress', label: 'Residential address', type: 'text', placeholder: 'Country address' },
    { key: 'purpose', label: 'Purpose of registration', type: 'select', options: ['Business', 'Investment', 'Employment', 'Property Ownership', 'Other'] },
    { key: 'compliance', label: 'I declare the information is accurate', type: 'checkbox' },
    { key: 'digitalSignature', label: 'Digital signature', type: 'text', placeholder: 'Type your full name' },
  ],
}

const generateTin = (type) => {
  const codeMap = {
    'individual-nida': 'A',
    business: 'B',
    'individual-manual': 'C',
    'non-resident': 'D',
  }

  const year = new Date().getFullYear()
  const serial = String(Math.floor(100000 + Math.random() * 900000))
  return `${codeMap[type]}${year}${serial}`
}

const getRequiredFields = (type) => ({
  'individual-nida': ['nidaNumber', 'phone', 'otp', 'fullName', 'email', 'residentialAddress', 'password', 'confirmPassword', 'digitalSignature'],
  'individual-manual': ['fullName', 'dob', 'gender', 'phone', 'email', 'residentialAddress', 'nationality', 'digitalSignature'],
  business: ['brelaNumber', 'businessType', 'businessAddress', 'businessPhone', 'businessEmail', 'sector', 'businessStarted', 'annualTurnover', 'employees', 'digitalSignature'],
  'non-resident': ['fullName', 'nationality', 'passportNumber', 'passportExpiry', 'phone', 'email', 'residentialAddress', 'purpose', 'digitalSignature'],
}[type])

function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  )
}

function AppShell() {
  const navItems = [
    { to: '/', label: 'Home' },
    { to: '/register', label: 'Register' },
    { to: '/login', label: 'Login' },
    { to: '/dashboard', label: 'Dashboard' },
  ]

  return (
    <div className="tra-app-shell">
      <header className="topbar">
        <div className="container topbar-inner">
          <Link to="/" className="brand-wrap">
            <div className="brand-mark">TRA</div>
            <div>
              <p className="topbar-tag">Tanzania Revenue Authority</p>
              <h1>Taxpayer Registration</h1>
            </div>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link to="/login" className="header-login-btn">Login</Link>
        </div>
      </header>

      <main className="container page-body">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/register" element={<RegistrationPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/success" element={<SuccessPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <ToastContainer position="top-right" theme="light" newestOnTop />
    </div>
  )
}

function LandingPage() {
  return (
    <div className="page-stack">
      <section className="hero-section">
        <div className="hero-copy">
          <span className="pill">Secure, simple, compliant</span>
          <h2>Register for a TIN with speed, trust, and confidence.</h2>
          <p>
            The Tanzania Revenue Authority taxpayer registration portal allows individuals,
            businesses, and non-residents to register securely and receive a TIN quickly and efficiently.
          </p>

          <div className="hero-actions">
            <Link to="/register" className="primary-btn hero-primary">
              Start registration <FaArrowRight />
            </Link>
            <Link to="/login" className="secondary-btn">
              Login to portal
            </Link>
          </div>

          <div className="trust-row">
            <span><FaCheckCircle /> Free registration</span>
            <span><FaShieldAlt /> Secure verification</span>
            <span><FaPhoneAlt /> OTP confirmation</span>
          </div>
        </div>

        <div className="hero-panel">
          <div className="panel-head">
            <div>
              <p className="tiny-label">TRA digital service</p>
              <h3>Online TIN Application</h3>
            </div>
            <span className="live-pill">Live</span>
          </div>

          <div className="status-box">
            <p className="tiny-label">Current status</p>
            <strong>TIN issuance in progress</strong>
          </div>

          <div className="mini-grid">
            <div className="mini-card">
              <p>Applicant</p>
              <strong>Individual</strong>
            </div>
            <div className="mini-card">
              <p>Verification</p>
              <strong className="gold-text">OTP</strong>
            </div>
          </div>

          <div className="tin-preview-box">
            <p className="tiny-label">TIN format</p>
            <strong>A2026000001</strong>
          </div>
        </div>
      </section>

      <section className="stats-grid">
        {stats.map((stat) => (
          <div className="stat-card" key={stat.label}>
            <p>{stat.label}</p>
            <strong>{stat.value}</strong>
          </div>
        ))}
      </section>

      <section className="feature-grid">
        {profileHighlights.map(({ icon: Icon, title, description }) => (
          <div className="info-card" key={title}>
            <div className="info-icon"><Icon /></div>
            <h3>{title}</h3>
            <p>{description}</p>
          </div>
        ))}
      </section>

      <section className="option-grid">
        {registrationOptions.map((option) => (
          <div key={option.id} className="flow-card">
            <div className="flow-head">
              <span className="mini-badge">{option.badge}</span>
              <FaUsers />
            </div>
            <h3>{option.label}</h3>
            <p>{option.description}</p>
            <Link to="/register">Apply now <FaArrowRight /></Link>
          </div>
        ))}
      </section>
    </div>
  )
}

function LoginPage() {
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <div className="auth-header center-text">
          <div className="auth-icon"><FaShieldAlt /></div>
          <p className="eyebrow">Portal access</p>
          <h2>Login to your TRA account</h2>
        </div>

        <div className="auth-form">
          <label className="input-block">
            <span>TIN or Email</span>
            <input type="text" placeholder="A2026000001 or name@example.com" />
          </label>

          <label className="input-block">
            <span>Password</span>
            <input type="password" placeholder="Enter password" />
          </label>

          <div className="form-meta-row">
            <label className="remember-me"><input type="checkbox" /> Remember me</label>
            <Link to="/forgot-password">Forgot password?</Link>
          </div>

          <button type="button" className="primary-btn auth-btn">Login</button>
        </div>
      </div>
    </div>
  )
}

function ForgotPasswordPage() {
  return (
    <div className="auth-shell">
      <div className="auth-card">
        <p className="eyebrow">Password reset</p>
        <h2>Reset your TRA password</h2>
        <p className="muted-copy">
          Enter your registered mobile number or email to receive a reset code.
        </p>

        <div className="auth-form">
          <label className="input-block">
            <span>TIN, Email, or Phone Number</span>
            <input type="text" placeholder="A2026000001 / name@example.com / +255..." />
          </label>

          <button type="button" className="secondary-btn auth-btn secondary-dark">Send reset code</button>
        </div>
      </div>
    </div>
  )
}

function DashboardPage() {
  const metricCards = [
    { label: 'TIN status', value: 'Issued', tone: 'gold-tile' },
    { label: 'Return due', value: '30th next month', tone: 'soft-tile' },
    { label: 'Documents', value: '4 uploaded', tone: 'green-tile' },
  ]

  return (
    <div className="dashboard-stack">
      <section className="dashboard-topbar">
        <div>
          <p className="eyebrow">Dashboard</p>
          <h2>Welcome, James Mallya</h2>
        </div>
        <button type="button" className="secondary-btn">Logout</button>
      </section>

      <section className="stats-grid">
        {metricCards.map((card) => (
          <div key={card.label} className={`stat-card ${card.tone}`}>
            <p>{card.label}</p>
            <strong>{card.value}</strong>
          </div>
        ))}
      </section>

      <section className="dashboard-grid">
        <div className="panel-card">
          <div className="panel-head">
            <h3>Registration summary</h3>
            <span className="mini-badge approval-badge">Approved</span>
          </div>

          <div className="summary-list">
            <div><span>TIN</span><strong>A2026000001</strong></div>
            <div><span>Registered as</span><strong>Individual</strong></div>
            <div><span>Verification status</span><strong className="success-text">OTP verified</strong></div>
          </div>
        </div>

        <div className="panel-card dark-panel">
          <div className="panel-head dark-head">
            <FaBell />
            <h3>Notifications</h3>
          </div>

          <ul className="notification-list">
            <li>Your first return is due on 30th of next month.</li>
            <li>TIN certificate has been sent to your email.</li>
            <li>Optional VAT registration is available.</li>
          </ul>
        </div>
      </section>
    </div>
  )
}

function RegistrationPage() {
  const navigate = useNavigate()
  const [selectedType, setSelectedType] = useState('individual-nida')
  const [currentStep, setCurrentStep] = useState(0)
  const [form, setForm] = useState(buildInitialForm())
  const [errors, setErrors] = useState({})

  const steps = stepTitles[selectedType]
  const progress = ((currentStep + 1) / steps.length) * 100
  const visibleFields = fieldDefinitions[selectedType].slice(currentStep * 3, (currentStep + 1) * 3)

  const handleFieldChange = (fieldKey, value) => {
    setForm((current) => ({
      ...current,
      [selectedType]: {
        ...current[selectedType],
        [fieldKey]: value,
      },
    }))

    if (errors[fieldKey]) {
      setErrors((current) => ({ ...current, [fieldKey]: '' }))
    }
  }

  const validateFields = () => {
    const nextErrors = {}
    const currentFields = fieldDefinitions[selectedType].slice(currentStep * 3, (currentStep + 1) * 3)

    currentFields.forEach(({ key, type }) => {
      const value = form[selectedType][key]

      if (type === 'checkbox') {
        if (!value) nextErrors[key] = 'You must confirm before continuing.'
        return
      }

      if (key === 'password' && value && value.length < 8) {
        nextErrors[key] = 'Password must be at least 8 characters.'
      }

      if (key === 'confirmPassword' && value !== form[selectedType].password) {
        nextErrors[key] = 'Passwords do not match.'
      }

      if ((key === 'nidaNumber' && (!value || !/^\d{20}$/.test(value)))) {
        nextErrors[key] = 'NIDA number must be 20 digits.'
      }

      if ((key === 'phone' || key === 'businessPhone') && value && !/^\+255\d{9}$/.test(value.replace(/\s+/g, ''))) {
        nextErrors[key] = 'Use a valid +255 Tanzanian mobile number.'
      }

      if ((key === 'email' || key === 'businessEmail') && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        nextErrors[key] = 'Enter a valid email address.'
      }

      const requiredSet = getRequiredFields(selectedType)
      if (requiredSet.includes(key) && (!value || (typeof value === 'string' && value.trim() === ''))) {
        nextErrors[key] = 'This field is required.'
      }
    })

    return nextErrors
  }

  const handleNext = () => {
    const nextErrors = validateFields()
    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      toast.error('Please complete missing or invalid details before continuing.')
      return
    }

    if (currentStep < steps.length - 1) {
      setCurrentStep((step) => step + 1)
      return
    }

    const tin = generateTin(selectedType)
    const applicantName = form[selectedType].fullName || form[selectedType].businessType || 'Taxpayer'
    toast.success('Registration completed successfully.')
    navigate('/success', { state: { tin, type: selectedType, applicantName } })
  }

  const typeLabel =
    selectedType === 'individual-nida'
      ? 'Individual with NIDA'
      : selectedType === 'individual-manual'
        ? 'Individual without NIDA'
        : selectedType === 'business'
          ? 'Business / Company'
          : 'Non-Resident'

  const renderInput = (field) => {
    const value = form[selectedType][field.key]
    const error = errors[field.key]

    if (field.type === 'checkbox') {
      return (
        <label className="checkbox-field" key={field.key}>
          <input type="checkbox" checked={!!value} onChange={(e) => handleFieldChange(field.key, e.target.checked)} />
          <span>{field.label}</span>
        </label>
      )
    }

    if (field.type === 'select') {
      return (
        <label className="input-block" key={field.key}>
          <span>{field.label}</span>
          <select value={value} onChange={(e) => handleFieldChange(field.key, e.target.value)} className={error ? 'invalid' : ''}>
            {field.options.map((option) => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
          {error && <small>{error}</small>}
        </label>
      )
    }

    return (
      <label className="input-block" key={field.key}>
        <span>{field.label}</span>
        <input
          type={field.type}
          value={value}
          placeholder={field.placeholder || ''}
          onChange={(e) => handleFieldChange(field.key, e.target.value)}
          className={error ? 'invalid' : ''}
        />
        {error && <small>{error}</small>}
      </label>
    )
  }

  return (
    <div className="register-layout">
      <section className="register-card">
        <div className="register-head">
          <div>
            <p className="eyebrow">Application</p>
            <h2>Taxpayer registration</h2>
          </div>

          <div className="progress-wrap">
            <div className="progress-label">
              <span>{steps[currentStep]}</span>
              <strong>{currentStep + 1}/{steps.length}</strong>
            </div>
            <div className="progress-bar">
              <span style={{ width: `${progress}%` }} />
            </div>
          </div>
        </div>

        <div className="type-selector-grid">
          {registrationOptions.map((option) => (
            <button
              type="button"
              key={option.id}
              className={selectedType === option.id ? 'type-pill active' : 'type-pill'}
              onClick={() => {
                setSelectedType(option.id)
                setCurrentStep(0)
                setErrors({})
              }}
            >
              <span className="mini-badge">{option.badge}</span>
              <strong>{option.label}</strong>
            </button>
          ))}
        </div>

        <div className="step-form-grid">
          {visibleFields.map(renderInput)}
        </div>

        <div className="register-actions">
          <button type="button" className="secondary-btn" onClick={() => setCurrentStep((step) => Math.max(0, step - 1))} disabled={currentStep === 0}>
            Back
          </button>
          <button type="button" className="primary-btn" onClick={handleNext}>
            {currentStep === steps.length - 1 ? 'Submit application' : 'Next step'}
          </button>
        </div>
      </section>

      <aside className="summary-panel">
        <div className="summary-box">
          <p className="eyebrow">Application summary</p>
          <h3>{form[selectedType].fullName || form[selectedType].businessAddress || 'Taxpayer'}</h3>
          <ul>
            <li><span>Type</span><strong>{typeLabel}</strong></li>
            <li><span>Contact</span><strong>{form[selectedType].phone || form[selectedType].businessPhone || '+255 712 345 678'}</strong></li>
            <li><span>Fee</span><strong>Free</strong></li>
            <li><span>Status</span><strong className="gold-text">Ready for verification</strong></li>
          </ul>
          <div className="summary-tin-box">
            <span>Sample TIN</span>
            <strong>{generateTin(selectedType)}</strong>
          </div>
        </div>
      </aside>
    </div>
  )
}

function SuccessPage() {
  const location = useLocation()
  const { tin, applicantName, type } = location.state || {
    tin: 'A2026000001',
    applicantName: 'Taxpayer',
    type: 'individual-nida',
  }

  const label =
    type === 'individual-nida'
      ? 'Individual with NIDA'
      : type === 'individual-manual'
        ? 'Individual without NIDA'
        : type === 'business'
          ? 'Business / Company'
          : 'Non-Resident'

  return (
    <div className="success-shell">
      <section className="success-card">
        <div className="success-badge">TIN issued</div>
        <h2>Your TIN has been generated</h2>
        <div className="success-tin">{tin}</div>
        <p>
          Your registration has been successfully verified. The TIN has been issued and sent to your registered phone number and email address.
        </p>

        <div className="success-grid">
          <div>
            <span>Taxpayer</span>
            <strong>{applicantName}</strong>
          </div>
          <div>
            <span>Type</span>
            <strong>{label}</strong>
          </div>
          <div>
            <span>Fee</span>
            <strong>TSh 0.00</strong>
          </div>
        </div>

        <div className="success-actions">
          <button type="button" className="primary-btn">Download TIN certificate</button>
          <Link to="/dashboard" className="secondary-btn">Go to dashboard</Link>
        </div>
      </section>
    </div>
  )
}

export default App
