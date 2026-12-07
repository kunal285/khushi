'use client';
import {MotionConfig} from 'framer-motion';
import {useEffect,useRef} from 'react';
export default function MotionProvider({children}){const cursor=useRef(null);useEffect(()=>{if(!matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches)return;const move=e=>{if(cursor.current){cursor.current.style.transform=`translate(${e.clientX-14}px,${e.clientY-14}px)`;cursor.current.style.opacity='1';}};window.addEventListener('pointermove',move);return()=>window.removeEventListener('pointermove',move);},[]);return <MotionConfig reducedMotion="user">{children}<span ref={cursor} aria-hidden="true" className="cursor-halo"/></MotionConfig>}
