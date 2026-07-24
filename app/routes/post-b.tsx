





import { Link } from "react-router";
import usePost from "../hook/use-post";

export default function PostB() {
  const { posts, loading, error } = usePost();

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-4 border-emerald-200 border-t-emerald-600 rounded-full animate-spin" />
          <p className="text-slate-500 text-sm font-medium">Loading Post B...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-sm border border-red-100 p-6 text-center max-w-sm">
          <div className="w-12 h-12 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-3">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h3 className="text-slate-800 font-semibold mb-1">Error</h3>
          <p className="text-red-500 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Top Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-emerald-600 rounded-xl flex items-center justify-center text-white font-bold">B</div>
            <h1 className="text-lg font-bold text-slate-800">Post Explorer</h1>
          </div>

          <div className="flex gap-2">
            <Link to="/" className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-sm font-medium hover:bg-indigo-50 hover:text-indigo-600 transition">
              Post A
            </Link>
            <span className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-sm font-medium">
              Post B
            </span>
            <Link to="/post-c" className="px-4 py-2 rounded-xl bg-slate-100 text-slate-600 text-sm font-medium hover:bg-rose-50 hover:text-rose-600 transition">
              Post C
            </Link>
          </div>

        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 md:px-8 py-6 md:py-10">
        <div className="mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-900">Post B</h2>
          <p className="text-slate-500 text-sm md:text-base mt-1">First 10 posts from JSONPlaceholder</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {posts.slice(0, 10).map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100 hover:shadow-md hover:border-emerald-200 transition group"
            >
              <div className="flex items-start gap-3 mb-3">
                <span className="flex-shrink-0 w-8 h-8 bg-emerald-50 text-emerald-600 rounded-lg flex items-center justify-center text-xs font-bold">
                  {post.id}
                </span>
                <h3 className="font-semibold text-slate-800 text-sm md:text-base leading-tight group-hover:text-emerald-600 transition capitalize">
                  {post.title}
                </h3>
              </div>
              <p className="text-slate-500 text-xs md:text-sm leading-relaxed line-clamp-3">
                {post.body}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
                <span>User {post.userId}</span>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="mt-10 flex flex-col md:flex-row items-center justify-between gap-4 bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-slate-100">
          <p className="text-slate-500 text-sm">Navigate to other pages</p>
          <div className="flex gap-3">
            <Link
              to="/"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition shadow-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Go to Post A
            </Link>
            <Link
              to="/post-c"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-rose-600 text-white text-sm font-medium hover:bg-rose-700 transition shadow-sm"
            >
              Go to Post C
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}