import './App.css';
import Banner from './components/banner/Banner';
import Navbar from './components/navbar/Navbar';
import Rawpost from './components/rowposter/Rawpost';
import {original, action , comedy ,horror } from './urls'

function App() {
  return (
    <div className="App">
      <Navbar/>
      <Banner/>
      <Rawpost url={original}  title='Netflix Originals'  />
      <Rawpost url={action}  title='Action' isSmall />
      <Rawpost url={comedy}  title='Comedy' isSmall />
      <Rawpost url={horror}  title='Horror' isSmall />
    </div>
  );
}

export default App;
