import './globals.css';
import Link from 'next/link';

const nav = [
  ['Dashboard','/dashboard'],['Vedení','/vedeni'],['Inspektorát','/inspektorat'],
  ['Dopravní družstvo','/dopravni-druzstvo'],['Pořádková jednotka','/poradkova-jednotka'],
  ['Operační důstojníci','/operacni-dustojnici'],['Zápisy','/zapisy'],['Statistiky','/statistiky'],['Admin','/admin']
];

export default function RootLayout({children}:{children:React.ReactNode}){
 return <html lang="cs"><body><div className="layout"><aside className="sidebar"><div className="brand">MP Orlice</div><nav className="nav">{nav.map(([n,h])=><Link key={h} href={h}>{n}</Link>)}</nav></aside><main className="main">{children}</main></div></body></html>
}
