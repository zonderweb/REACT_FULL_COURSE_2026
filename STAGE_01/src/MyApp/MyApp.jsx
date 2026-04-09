import './MyApp.css';

export function MyApp() {

  const corpIT = ['IBM', 'AMD', 'Intel', 'Nvidia']

  return (
    <ul style={{ color: 'cyan', fontSize: 22, listStyle: 'none' }}>
      {
        corpIT.map(item =>
          <li key={item}>{item}</li>
        )
      }
    </ul>
  );
}
