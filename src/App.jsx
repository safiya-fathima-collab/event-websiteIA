import react from 'react'
import './App.css'


function Header(){
  return(
    <header>
      <h1>Eco Club Inaugration</h1>
      <nav>
        <a href="#Home">Home</a>
        <a href="#About">About</a>
        <a href="#Schedule">Schedule</a>
        <a href="#Contact">Contact</a>
      </nav>
    </header>
  )
}
function DetailsSection(){
  return(
  <section id="details">
    <h2>Event Details</h2>
    <p>Timing: 09:00 AM - 2:00 PM </p><br>
    </br>
    <p>All ECO CLUB members are welcome to celebrate the inaugral function</p><br>
    </br>
    <p>To participate for events please register through our poster</p><br>
    </br>
    <p>Theme: Protecting our mother nature </p>
    <p>All are requested to wear green or brown dresses to represent nature </p>
    <p>Highlight: A small plant will be given to everyone as a participation gift </p>
  </section>
  )
}

function ScheduleSection(){
  return(
  <section id="schedule">
    <h2>Time Schedule</h2>
    <div>
      <h3>Opening Ceremony</h3>
      <p>09:00 AM- 10:00 AM</p>
    </div>
       <div>
      <h3>Inaugral Ceremony</h3>
      <p>11:00 AM- 12:30 PM</p>
    </div>
       <div>
      <h3>Mime and other activities</h3>
      <p>12:30 PM - 2:00PM</p>
    </div>
  </section>
  )
}


function Footer(){
  return(
  <footer>
    <p>Organized by : Safiya Fathima</p>
    <p>email: safiya12@gmail.com</p>
  </footer>
  )
}


function App(){
  return(
  <div>
    <Header />
    <main>
      <DetailsSection />
      <ScheduleSection />
    </main>
    <Footer />
  </div>
  )
}



export default App;
