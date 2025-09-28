import DetailsCard
from "./components/Details"


const App = () => {
  let name = "React"
  // JSX(JavaScript XML)
  return (
  <>
  <DetailsCard>
    <ul>
      <li>Item 1</li>
      <li>Item 2</li>
      <li>Item 3</li>
    </ul>
  <DetailsCard />

  <DetailsCard name={"React"} />
</DetailsCard>
    



  <h1
  style={{color:"blue", backgroundColor:"lightgray"}}
  >
    Hello React!</h1>
  <h2 className="test">This is my web</h2>
  <h2>{name}</h2>
  <h3>Let's start React!</h3>
  <DetailsCard />
  <DetailsCard />

  </>
  
  //parent element must have one single child element
  //<>
  //<h1>Hello React!</h1>
  //<h2>This is my web</h2>
  //<h3>Let's start React!</h3>
  //</>
)

}

export default App