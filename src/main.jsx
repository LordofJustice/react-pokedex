import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { POKEMON} from '../data/pokemon.js';
import {TYPES} from "../data/types.js"
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App data={{pokemon : POKEMON, types : TYPES}}/>
  </StrictMode>
)
