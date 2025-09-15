import Card from './Card.jsx'
import Button from './Button.jsx'
import Student from './Student.jsx'
import UserGreeting from './UserGreeting.jsx';
function App() {
  return(
    <>
    
    <Card />
    <Card />
    <Button/>
    <Student name="Amar khadka" age={24} isStudent={true} />
   <Student name="Ram" age={23} isStudent={false} />
   <Student name="shyam" age={20} isStudent={false}/>
   <Student/>
   <UserGreeting isLoggedIn={false} username="AK cooding"/>
    </>
    
  );
}

export default App;
