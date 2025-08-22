import {Container,Content,Row} from './styles'
import Input from './component/input'
import Button from './component/button'
import { useState } from 'react'
const App = () => {
  // Usestates
  const [inputValue, setInputValue] = useState("");
  const[number1,setNumber1]= useState('0');
  const [operation, setOperation] = useState('');
  // Função para adicionar números ou operadores ao input
  const addNumber = (num) =>{
    setInputValue(prev => `${prev==='0'? '' : prev}${num}`);
  }
const clearinput=()=>{
    setInputValue('0');
    setNumber1('0');
    setOperation('');


  }
    const somar = () => {
    if(number1==='0') {
      setNumber1(inputValue);
      setInputValue('');
      setOperation('+');
    }else{
      const sum = Number(number1) + Number(inputValue);
      setInputValue(String(sum));

    }
  }
  
  const subtrair= () => {
    if(number1==='0') {
      setNumber1(inputValue);
      setInputValue('');
      setOperation('-');
    }else{
      const sum = Number(number1) - Number(inputValue);
      setInputValue(String(sum));

    }
  }
   const multiplicar = () => {
    if(number1==='0') {
      setNumber1(inputValue);
      setInputValue('');
      setOperation('*');
    }else{
      const sum = Number(number1) * Number(inputValue);
      setInputValue(String(sum));

    }
  }
  const dividir = () => {
    if(number1==='0') {
      setNumber1(inputValue);
      setInputValue('');
      setOperation('/');
    }else{
      const sum = Number(number1) / Number(inputValue);
      setInputValue(String(sum));

    }
  }

  const operacao = () => {
    if(number1!=='0' && inputValue !== '0' && operation !== '') {
      switch (operation) {
        case '+':
          somar();  
          break;
        case '-':
          subtrair();
          break;
        case '*':
          multiplicar();
          break;
        case '/':
          dividir();
          break;
        default:
          // No operation or unsupported operation
          break;
      }
    }
  }
  return (
    <Container>
      <Content>
       <Input value={inputValue}></Input>
       <Row>
        <Button label='9' onClick={() => addNumber(9)}></Button>
        <Button label='8' onClick={() => addNumber(8)}></Button>
        <Button label='7' onClick={() => addNumber(7)}></Button>
        <Button label='+' onClick={somar}></Button>
       </Row>
        <Row>
        <Button label='6' onClick={() => addNumber(6)}></Button>
        <Button label='5' onClick={() => addNumber(5)}></Button>
        <Button label='4' onClick={() => addNumber(4)}></Button>
        <Button label='-' onClick={subtrair}></Button>
       </Row>
       <Row>
        <Button label='3' onClick={() => addNumber(3)}></Button>
        <Button label='2' onClick={() => addNumber(2)}  ></Button>
        <Button label='1' onClick={() => addNumber(1)}></Button>
        <Button label='/' onClick={dividir}></Button>
       </Row>
        <Row>
        <Button label='0' onClick={() => addNumber(0)}></Button>
        <Button label='=' onClick={operacao}></Button>
        <Button label='C' onClick={clearinput}></Button>
        <Button label='*' onClick={multiplicar}></Button>
       </Row>
      </Content>
      
    </Container>
  );
}

export default App;
