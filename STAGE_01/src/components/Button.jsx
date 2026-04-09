export function Button() {

  const handleClick = () => {
    alert('Pushed')
  }

  return (
    <>
      <button className="counter" onClick={handleClick}>Button</button>
    </>
  )
}
