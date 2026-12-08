import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Uncaught application error:", error, errorInfo);
  }

  handleReset = () => {
    this.setState({ hasError: false, error: null });
    window.location.href = "/";
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-base-100 p-4">
          <div className="card bg-base-100 border border-base-300 shadow-xl max-w-md w-full">
            <div className="card-body text-center space-y-4">
              <h2 className="card-title justify-center text-error text-2xl">
                Something went wrong
              </h2>
              <p className="text-sm text-base-content/70">
                {this.state.error?.message || "An unexpected error occurred while rendering this page."}
              </p>
              <div className="card-actions justify-center">
                <button onClick={this.handleReset} className="btn btn-primary">
                  Return to Home
                </button>
              </div>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
