import Button from './components/Button';
import './App.css';

function App() {
  return (
    <div className="App">
      <h1>React program</h1>
      <Button style={{background:'green',color:'yellow'}} onClick={()=>{alert('this button is clicked')}}>Reusable Component example</Button>
      <Button onClick={()=>{alert('Hii you clicked Compoents button')}}><h1>Hii components</h1></Button>
    </div>
  );
}

export default App;
