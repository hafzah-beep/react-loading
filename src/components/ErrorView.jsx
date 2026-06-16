// src/components/ErrorView.jsx

function ErrorView({ message, onRetry }) {
  return (
    <div className="error-box">
      <h3>Terjadi Kesalahan</h3>
      <p>{message}</p>

      <button onClick={onRetry}>
        Coba Lagi
      </button>
    </div>
  );
}

export default ErrorView;