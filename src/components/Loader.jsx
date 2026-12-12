export default function Loader({ done }) {
  return (
    <div className={`loader ${done ? 'gone' : ''}`} aria-hidden={done}>
      <div className="loader-wheel"><i /><i /><i /><i /><i /></div>
      <p>Warming up the engine</p>
    </div>
  )
}
