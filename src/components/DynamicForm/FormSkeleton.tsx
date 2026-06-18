export default function FormSkeleton() {
  return (
    <div className="form-card">
      <div className="form-skeleton">
        <div className="form-skeleton__field">
          <div className="form-skeleton__label" />
          <div className="form-skeleton__input" />
        </div>
        <div className="form-skeleton__field">
          <div className="form-skeleton__label" />
          <div className="form-skeleton__input" />
        </div>
        <div className="form-skeleton__field">
          <div className="form-skeleton__label" style={{ width: '50%' }} />
          <div className="form-skeleton__input" style={{ height: '96px' }} />
        </div>
        <div className="form-skeleton__button" />
      </div>
    </div>
  );
}
