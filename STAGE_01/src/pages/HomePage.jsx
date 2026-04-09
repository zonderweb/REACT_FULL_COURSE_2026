import { Button } from '../components/Button'
import './HomePage.css'
import { UserList } from '../components/UserList'
import pexels from '../assets/pexels-1.jpg'

export function HomePage() {

  const imgStyle = {
    width: '100%',
    height: 'auto'
  }

  return (
    <>
      <div className='home-page'>
        <h2>Welcome to HomePage.jsx</h2>
        <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Fugiat placeat cum ducimus corrupti repellat dolor dolorem itaque mollitia inventore quasi. Saepe eaque sapiente praesentium at tempore dolor ex cupiditate illum.</p>
        <Button />
        <UserList />
        <img style={imgStyle} src={pexels} alt="image pexels" />
        <img style={imgStyle} src="public/code.jpg" alt="code" />
      </div>
    </>
  )
}
