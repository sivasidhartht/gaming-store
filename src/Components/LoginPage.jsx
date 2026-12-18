import { useState } from 'react';
import './AccountPage';

export default function LoginPage() {
  const [message, setMessage] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    setMessage('Login is a demo. Account access is not connected yet.');
  }

  return (
    <section className="account-card">
      <h2>Gaming Store Login</h2>
      <p>Enter your account details.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="email">Email</label>
        <input id="email" type="email" placeholder="Enter email" required />

        <label htmlFor="password">Password</label>
        <input id="password" type="password" placeholder="Enter password" required />

        <button type="submit">Login</button>
      </form>

      {message && <p role="status">{message}</p>}

      <a href="#account">Preview account page</a>
    </section>
  );
}