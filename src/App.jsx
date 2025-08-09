import Header from './Components/Header';
import Entry from './Components/Entry';
import data from './data';

export default function App() {
  const entryElements = data.map(entry => {
    return(
      <Entry
        {...entry}
        key={entry.id}
      
      />
    )
  })


  return (
    <>
      <Header />
      <main>
        {entryElements}
      </main>
      
    </>
  );
}