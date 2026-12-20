
function Header (){
  return <>

  <header>
    <nav>
        <h1>Dreany</h1>
        <ul>
            <li><a href="#">Home</a></li>
            <li><a href="#">About</a></li>
            <li><a href="#">Menu</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
        <button>log in</button>
    </nav>
  </header>

  <section>
    <h1> Creative <br /> Website</h1>
    <p> Lorem, ipsum dolor sit amet consectetur adipisicing elit.
         Odio, sed nobis. Quam dicta provident ipsa nesciunt inventore,
         suscipit at quisquam assumenda placeat cum, id distinctio numquam velit illo sequi? Accusamus?</p>

         <div className="dots">
            <span></span>
            <span></span>
            <span></span>
            <span></span>
            <span className="active"></span>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
          </div>
         <button>Get Started!</button>
  </section>
  
  </>
}
export default Header