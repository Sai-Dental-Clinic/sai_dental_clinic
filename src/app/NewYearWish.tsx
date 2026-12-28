"use client"
import { useEffect, useRef, useState } from "react"
import { Smile, Heart, Sparkles, ArrowRight } from 'lucide-react'
import s from "./NewYearWish.module.css"

const wishes = [
  ["Joy", "May 2027 give you so many reasons to grin that your cheeks get tired!"],
  ["Confidence", "May this be the year you smile first in every photo."],
  ["Friendship", "May a smile you share with a stranger turn into a friendship this year."],
]

export default function NewYearWish({ onDone }: { onDone: () => void }) {
  const modal = useRef<HTMLDialogElement>(null)
  const [pick, choose] = useState(-1)
  useEffect(() => {
    const dialog = modal.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])
  return <dialog ref={modal} onClose={event => {
    if (!event.currentTarget.open) onDone()
  }} className={s.card} aria-label="New Year wishes">
    <button className={s.close} onClick={() => modal.current?.close()} aria-label="Close New Year wish">×</button>
    <div className={s.sky}>
      <div className={s.brand}>
        Sai Dental Clinic
      </div>
      <svg className={s.year} aria-hidden="true" viewBox="0 0 460 194">
        <defs>
          <linearGradient id="enamel" x2=".4" y2="1">
            <stop stopColor="white"/><stop offset=".68" stopColor="#fff"/><stop offset="1" stopColor="#bde6ff"/>
          </linearGradient>
          <linearGradient id="ink" x2="0" y2="1">
            <stop stopColor="#438bff"/><stop offset="1" stopColor="#1744be"/>
          </linearGradient>
          <path id="two" d="M0 80C5 44 65 49 62 83C60 105 16 112 0 143H64"/>
          <path id="shine" d="M0-12Q1-1 10 0Q1 1 0 12Q-1 1-10 0Q-1-1 0-12"/>
        </defs>
        <g fill="none" stroke="url(#ink)" strokeWidth="21" strokeLinecap="round" strokeLinejoin="round">
          <use href="#two" x="54"/><use href="#two" x="264"/>
          <path d="M359 59H418L375 144"/>
        </g>
        <g className={s.tooth} key={pick}>
          <path d="M190 53C151 35 128 65 143 100C151 117 150 153 166 154C184 156 174 119 191 119S199 157 216 154C231 152 230 118 239 99C253 61 227 37 190 53Z" fill="url(#enamel)" stroke="#2771de" strokeWidth="4"/>
          <path d="M152 78Q151 60 168 60" fill="none" stroke="#d6ecff" strokeWidth="6" strokeLinecap="round"/>
          <g fill="#ffadad"><ellipse cx="161" cy="98" rx="8" ry="5"/><ellipse cx="221" cy="98" rx="8" ry="5"/></g>
          <g fill="#123775"><circle cx="170" cy="87" r="5"/>
            {pick < 0 ? <circle cx="212" cy="87" r="5"/> : <path d="M205 89q7-9 14 0" stroke="#123775" strokeWidth="4" strokeLinecap="round" fill="none"/>}
            <path d="M178 95Q191 99 204 95C202 117 180 117 178 95Z"/>
          </g>
          <path d="M183 107Q191 100 199 107Q192 115 183 107" fill="#ff8997"/>
          <g transform="rotate(-13 180 49)">
            <path d="M155 50L179 8L202 50Z" fill="#ffbb33"/>
            <path d="M163 36L191 30L196 39L157 47Z" fill="#fff5cf"/>
            <path d="M155 50H202" stroke="#ff9830" strokeWidth="7" strokeLinecap="round"/>
            <circle cx="179" cy="9" r="7" fill="#367bff"/>
          </g>
        </g>
        <g className={s.stars} fill="#ffb32c">
          <use href="#shine" x="36" y="48"/><use href="#shine" x="252" y="33"/>
          <use href="#shine" x="416" y="129"/><use href="#shine" x="289" y="94" fill="white" transform="translate(12 15) scale(.9)"/>
          <use href="#shine" x="121" y="117" fill="#4baeff"/>
          <use href="#shine" x="345" y="155" fill="#57baff"/>
        </g>
        <g strokeWidth="5" strokeLinecap="round" fill="none">
          <path stroke="#57baff" d="M96 23l6 9M450 86l-7 8M24 119l-7-5M343 29l8-10"/>
          <path stroke="#ff9879" d="M59 28l7 3M391 27l-1-10M23 86l6-7M437 46l7-5"/>
          <path stroke="#4285fa" d="M156 167Q214 196 279 166"/>
        </g>
      </svg>
    </div>
    <div className={s.body}>
      <h2>Happy New Year!</h2>
      <div lang="ta" className={s.tamil}>இனிய புத்தாண்டு வாழ்த்துகள்!</div>
      <p aria-live="polite" key={pick + 10}>{wishes[pick]?.[1] ?? "From all of us at Sai Dental Clinic, here’s to a year full of healthy, happy smiles."}</p>
      <div className={s.prompt}>Pick your wish for 2027</div>
      <div className={s.options}>{wishes.map(([label], i) =>
        <button key={label} aria-pressed={pick === i} onClick={() => choose(i)}>
          {i === 0 ? <Smile/> : i === 1 ? <Sparkles/> : <Heart/>}{label}
        </button>
      )}</div>
      <button className={s.next} onClick={() => modal.current?.close()}>Continue <ArrowRight size={18}/></button>
    </div>
  </dialog>
}
