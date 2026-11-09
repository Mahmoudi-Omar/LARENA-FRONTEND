import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../../services/AuthService';
import loginImage from '../../assets/images/login.png';
import { SVGICON } from '../constant/theme';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  async function onSubmit(event) {
    event.preventDefault();
    setError('');
    setMessage('');
    setBusy(true);
    try {
      await register(email.trim(), password);
      setMessage('Your account has been created. Redirecting to sign in…');
      setTimeout(() => navigate('/login'), 900);
    } catch (requestError) {
      const responseMessage = requestError?.response?.data?.message || 'Could not complete registration. Please try again.';
      setError(Array.isArray(responseMessage) ? responseMessage.join(' ') : responseMessage);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="auth-wrapper"><div className="row">
      <div className="col-xl-6 col-lg-6 order-lg-1"><div className="auth-info text-center">
        <div className="mb-5 mx-auto col-xxl-6"><div className="brand-logo mb-3">{SVGICON.logoFavIcon2}{' '}{SVGICON.LogoTextIcon2}</div>
          <p className="info-text">Create your L’Arena account and get started.</p></div>
        <div className="auth-media"><img className="w-100 img-fluid" src={loginImage} alt="Account registration" /></div>
      </div></div>
      <div className="col-xl-6 col-lg-6 mx-auto align-self-center"><div className="auth-form">
        <div className="text-center mb-4"><h3 className="mb-0">Create an account</h3>
          <p className="mb-0">Register with your email address.</p></div>
        <form onSubmit={onSubmit}>
          {error && <div className="text-danger border p-2 my-2" role="alert">{error}</div>}
          {message && <div className="text-success p-2 my-2" role="status">{message}</div>}
          <div className="mb-3"><label className="form-label" htmlFor="register-email">Email</label>
            <input id="register-email" type="email" required autoComplete="email" className="form-control form-control-lg" placeholder="hello@example.com" value={email} onChange={(event) => setEmail(event.target.value)} /></div>
          <div className="mb-3"><label className="form-label" htmlFor="register-password">Password</label>
            <input id="register-password" type="password" required minLength={8} autoComplete="new-password" className="form-control form-control-lg" placeholder="At least 8 characters" value={password} onChange={(event) => setPassword(event.target.value)} /></div>
          <button type="submit" disabled={busy} className="btn btn-primary btn-lg w-100 mb-3">{busy ? 'Creating account…' : 'Register'}</button>
          <p className="text-center mt-3">Already registered? <Link className="btn-link text-primary ms-1" to="/login">Sign in</Link></p>
        </form>
      </div></div>
    </div></div>
  );
}
