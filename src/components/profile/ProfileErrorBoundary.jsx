import { Component } from "react";
import { Link } from "react-router-dom";

export default class ProfileErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    console.error("Profile page error:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#050816] text-slate-200 flex items-center justify-center px-6 pt-24 pb-16">
          <div className="max-w-md w-full rounded-3xl border border-amber-500/20 bg-[#0A0F1F]/90 backdrop-blur-xl p-8 text-center space-y-5 shadow-2xl">
            <div className="text-4xl">⚠️</div>
            <h2 className="text-xl font-bold text-white">Profile couldn&apos;t load</h2>
            <p className="text-sm text-slate-400">
              Something went wrong while rendering your profile. You can retry or return to the dashboard.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
              <button
                type="button"
                onClick={() => this.setState({ hasError: false, error: null })}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-bold"
              >
                Try Again
              </button>
              <Link
                to="/Dashboard"
                className="px-5 py-2.5 rounded-xl border border-slate-700 text-slate-300 text-sm font-semibold hover:border-amber-500/40"
              >
                Go to Dashboard
              </Link>
            </div>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}
