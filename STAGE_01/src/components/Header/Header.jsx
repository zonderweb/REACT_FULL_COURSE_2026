import './Header.css'

export function Header() {
  const styleTitle = {
    color: 'cyan',
    letterSpacing: -2,
    fontStyle: 700
  }
  return (
    <>
      <header>
        <h1 style={styleTitle}>Unit 1.6 Components</h1>
      </header>
    </>
  )
}
