import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'developer',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const onChange = (event) => {
    setFormData((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError('');
    setLoading(true);

    try {
      const user = await register(formData);
      navigate(user.role === 'admin' ? '/admin' : '/developer');
    } catch (submitError) {
      setError(submitError.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="auth-shell min-h-screen py-8">
      <div className="container mx-auto h-full p-4 md:p-10">
        <div className="flex h-full flex-wrap items-center justify-center text-neutral-800">
          <div className="w-full lg:w-11/12">
            <div className="block rounded-lg bg-white shadow-lg">
              <div className="lg:flex lg:flex-wrap">
                <div className="px-4 md:px-0 lg:w-6/12">
                  <div className="md:mx-6 md:p-12">
                    <div className="text-center">
                      <h4 className="mb-3 mt-1 pb-1 text-xl font-semibold">Software House Project Tracker</h4>
                      <p className="mb-8 text-sm text-neutral-500">
                        Create your account to start managing projects and tasks.
                      </p>
                    </div>

                    <form onSubmit={onSubmit}>
                      <p className="mb-4">Register your account</p>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={onChange}
                        placeholder="Full Name"
                        className="input-shell mb-4 w-full bg-white px-3 py-2 text-sm outline-none"
                        required
                      />
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={onChange}
                        placeholder="Email"
                        className="input-shell mb-4 w-full bg-white px-3 py-2 text-sm outline-none"
                        required
                      />
                      <input
                        type="password"
                        name="password"
                        value={formData.password}
                        onChange={onChange}
                        placeholder="Password"
                        className="input-shell mb-4 w-full bg-white px-3 py-2 text-sm outline-none"
                        required
                        minLength={6}
                      />
                      <select
                        name="role"
                        value={formData.role}
                        onChange={onChange}
                        className="input-shell mb-4 w-full bg-white px-3 py-2 text-sm outline-none"
                      >
                        <option value="developer">Developer</option>
                        <option value="admin">Admin</option>
                      </select>

                      {error ? <p className="mb-3 text-sm text-red-600">{error}</p> : null}

                      <div className="mb-12 pb-1 pt-1 text-center">
                        <button
                          type="submit"
                          disabled={loading}
                          className="brand-btn mb-3 inline-block w-full rounded px-6 pb-2 pt-2.5 text-xs font-semibold uppercase leading-normal disabled:opacity-70"
                        >
                          {loading ? 'Creating account...' : 'Register'}
                        </button>
                        <span className="text-neutral-500">Admin and Developer roles supported</span>
                      </div>

                      <div className="flex items-center justify-between pb-6">
                        <p className="mb-0 mr-2">Already registered?</p>
                        <Link
                          to="/login"
                          className="ghost-btn inline-block rounded border-red-300 px-6 pb-1.5 pt-2 text-xs font-semibold uppercase leading-normal text-red-700"
                        >
                          Login
                        </Link>
                      </div>
                    </form>
                  </div>
                </div>

                <div className="auth-side flex items-center rounded-b-lg lg:w-6/12 lg:rounded-r-lg lg:rounded-bl-none">
                  <div className="px-4 py-6 text-white md:mx-6 md:p-12">
                    <h4 className="mb-6 text-xl font-semibold">Built for Software Teams</h4>
                    <p className="text-sm">
                      The Software House Project Tracker helps admins create and manage projects, assign developers,
                      monitor progress, and keep delivery timelines under control.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Register;
