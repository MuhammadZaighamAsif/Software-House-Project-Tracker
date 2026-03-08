import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const onSubmit = async (event) => {
        event.preventDefault();
        setError('');
        setLoading(true);

        try {
            const user = await login(email, password);
            navigate(user.role === 'admin' ? '/admin' : '/developer');
        } catch (submitError) {
            setError(submitError.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <section className="min-h-screen bg-neutral-200 py-8 dark:bg-neutral-700">
            <div className="container mx-auto h-full p-4 md:p-10">
                <div className="flex h-full flex-wrap items-center justify-center text-neutral-800 dark:text-neutral-200">
                    <div className="w-full lg:w-11/12">
                        <div className="block rounded-lg bg-white shadow-lg dark:bg-neutral-800">
                            <div className="lg:flex lg:flex-wrap">
                                <div className="px-4 md:px-0 lg:w-6/12">
                                    <div className="md:mx-6 md:p-12">
                                        <div className="text-center">
                                            <h4 className="mb-3 mt-1 pb-1 text-xl font-semibold">Software House Project Tracker</h4>
                                            <p className="mb-8 text-sm text-neutral-500">
                                                Sign in to manage projects, assignments, and progress.
                                            </p>
                                        </div>

                                        <form onSubmit={onSubmit}>
                                            <p className="mb-4">Login to your account</p>
                                            <input
                                                type="email"
                                                value={email}
                                                onChange={(event) => setEmail(event.target.value)}
                                                placeholder="Email"
                                                className="mb-4 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-red-400"
                                                required
                                            />
                                            <input
                                                type="password"
                                                value={password}
                                                onChange={(event) => setPassword(event.target.value)}
                                                placeholder="Password"
                                                className="mb-4 w-full rounded border border-neutral-300 bg-white px-3 py-2 text-sm outline-none focus:border-red-400"
                                                required
                                            />

                                            {error ? <p className="mb-3 text-sm text-red-600">{error}</p> : null}

                                            <div className="mb-12 pb-1 pt-1 text-center">
                                                <button
                                                    className="mb-3 inline-block w-full rounded px-6 pb-2 pt-2.5 text-xs font-medium uppercase leading-normal text-white shadow-[0_4px_9px_-4px_rgba(0,0,0,0.2)] transition duration-150 ease-in-out hover:shadow-[0_8px_9px_-4px_rgba(0,0,0,0.1),0_4px_18px_0_rgba(0,0,0,0.2)] focus:shadow-[0_8px_9px_-4px_rgba(0,0,0,0.1),0_4px_18px_0_rgba(0,0,0,0.2)] focus:outline-none focus:ring-0 active:shadow-[0_8px_9px_-4px_rgba(0,0,0,0.1),0_4px_18px_0_rgba(0,0,0,0.2)] disabled:opacity-70"
                                                    type="submit"
                                                    disabled={loading}
                                                    style={{ background: 'linear-gradient(to right, #ee7724, #d8363a, #dd3675, #b44593)' }}
                                                >
                                                    {loading ? 'Logging in...' : 'Login'}
                                                </button>
                                                <span className="text-neutral-500">Secure role-based access enabled</span>
                                            </div>

                                            <div className="flex items-center justify-between pb-6">
                                                <p className="mb-0 mr-2">Need a new account?</p>
                                                <Link
                                                    to="/register"
                                                    className="inline-block rounded border-2 border-red-500 px-6 pb-1.5 pt-2 text-xs font-medium uppercase leading-normal text-red-500 transition duration-150 ease-in-out hover:border-red-600 hover:bg-neutral-500 hover:bg-opacity-10 hover:text-red-600 focus:border-red-600 focus:text-red-600 focus:outline-none focus:ring-0 active:border-red-700 active:text-red-700 dark:hover:bg-neutral-100 dark:hover:bg-opacity-10"
                                                >
                                                    Register
                                                </Link>
                                            </div>
                                        </form>
                                    </div>
                                </div>

                                <div
                                    className="flex items-center rounded-b-lg lg:w-6/12 lg:rounded-r-lg lg:rounded-bl-none"
                                    style={{ background: 'linear-gradient(to right, #ee7724, #d8363a, #dd3675, #b44593)' }}
                                >
                                    <div className="px-4 py-6 text-white md:mx-6 md:p-12">
                                        <h4 className="mb-6 text-xl font-semibold">Track Projects. Assign Tasks. Deliver On Time.</h4>
                                        <p className="text-sm">
                                            This platform helps admins and developers collaborate in one place with project creation,
                                            task assignment, workload visibility, and progress monitoring for every sprint.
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
}