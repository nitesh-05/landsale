import { login } from '../actions';
export const metadata = { title: 'Admin login', robots: { index: false } };
export default async function Login({ searchParams }) {
  const sp = await searchParams;
  return (
    <main className="w" style={{ maxWidth: 380 }}>
      <h1>Admin login</h1>
      {sp.error && <p className="err">Wrong username or password.</p>}
      <form action={login} className="box">
        <label>Username</label><input name="user" required autoComplete="username" />
        <label>Password</label><input name="password" type="password" required autoComplete="current-password" />
        <div className="row"><button className="btn" type="submit">Log in</button></div>
      </form>
    </main>
  );
}
