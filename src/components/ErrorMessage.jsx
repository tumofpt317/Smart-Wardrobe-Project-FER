export default function ErrorMessage({ message, onRetry }) {
  return (
    <div className="state-box error">
      <b>Không thể mở tủ đồ của bạn.</b>
      <p>{message}</p>
      {onRetry && (
        <button className="btn btn-dark" onClick={onRetry}>
          Thử lại
        </button>
      )}
    </div>
  );
}
