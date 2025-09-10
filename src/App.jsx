import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import { BrowserRouter } from "react-router-dom";
function App() {
  

  return (

    <BrowserRouter>
      <Navbar/>
    <h1>Welcome to React Project</h1>

    <h2>My name is Shashi Raghava</h2>
<Footer/>
    </BrowserRouter>
  );
}

export default App;