
import fixtures from './data/fixtures.json';
export default function App(){
 return (
  <div style={{padding:20,fontFamily:'Arial'}}>
   <h1>FIFA World Cup 2026 Fixture By Niaz</h1>
   {fixtures.map((m,i)=><div key={i}>{m.team1} vs {m.team2} - {m.date}</div>)}
  </div>
 )
}
