const DeveloperFormSection = ({ form, loading, onInput, onSubmit }) => {
  return (
    <div className="soft-panel p-4 sm:p-5">
      <h2 className="mb-3 text-lg font-bold text-slate-900">Add Developer</h2>

      <form onSubmit={onSubmit} className="space-y-3">
        <input
          name="name"
          value={form.name}
          onChange={onInput}
          placeholder="Developer Name"
          className="input-shell w-full px-3 py-2 text-sm outline-none"
          required
        />
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={onInput}
          placeholder="Developer Email"
          className="input-shell w-full px-3 py-2 text-sm outline-none"
          required
        />
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={onInput}
          placeholder="Temporary Password"
          className="input-shell w-full px-3 py-2 text-sm outline-none"
          minLength={6}
          required
        />
        <button
          type="submit"
          disabled={loading}
          className="brand-btn rounded px-4 py-2 text-sm font-semibold disabled:opacity-60"
        >
          {loading ? 'Adding...' : 'Add Developer'}
        </button>
      </form>
    </div>
  );
};

export default DeveloperFormSection;
