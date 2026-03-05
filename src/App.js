import './App.css';
import {Header} from './components/Header/Header';
import {Footer} from './components/Footer/Footer';
import {Menu} from './components/Menu/Menu';
import {Text} from './components/Text/Text';
import {Main_Button} from './components/Main_Button/Main_Button';

function App() {
  return (
    <div className="App">
      <Header></Header>
      <Main_Button></Main_Button>
      <div className='menu_text'>
        <Menu></Menu>
        <Text></Text>
      </div>
      <Footer></Footer>
    </div>
  );
}

export default App;
