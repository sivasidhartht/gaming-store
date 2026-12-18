export default function AccountPage() {
  return (
    <section className="account-card">
      <h2>My Account</h2>
      <p>Account profile preview</p>

      <div className="account-info">
        <h3>Profile</h3>
        <p>Your profile details will appear here.</p>
      </div>

      <div className="account-info">
        <h3>My Orders</h3>
        <p>No orders yet.</p>
      </div>

      <a href="#login">Go to login</a>
    </section>
  );
}