import MotionProvider from '@/components/MotionProvider';
import './globals.css';
import { Toaster } from 'react-hot-toast';
export const metadata={title:{default:'Know Khushi Better',template:'%s | Know Khushi Better'},description:'Share an honest perspective to help Khushi see her strengths, blind spots, and possibilities.',robots:{index:true,follow:true}};
export default function RootLayout({children}){return <html lang="en"><body><MotionProvider>{children}<Toaster position="top-center" toastOptions={{style:{background:'#292827',color:'#fff',borderRadius:'14px'}}}/></MotionProvider></body></html>}
